import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { httpError } from "../utils/httpError.js";
import { makeId } from "../utils/ids.js";
import { mapBooking } from "../utils/mappers.js";

export const bookingsRouter = Router();

const createBookingSchema = z.object({
  hotelId: z.string().min(1),
  roomId: z.string().min(1),
  checkIn: z.string().min(8),
  checkOut: z.string().min(8),
  guests: z.coerce.number().int().positive(),
  currency: z.string().optional().default("EUR"),
  travelerFirstName: z.string().optional(),
  travelerLastName: z.string().optional(),
  travelerName: z.string().optional(),
  contactEmail: z.string().optional(),
  contactPhone: z.string().optional(),
  country: z.string().optional(),
  notes: z.string().optional()
});

function parseDateOrThrow(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw httpError(422, "Invalid date.", "INVALID_DATES");
  }
  return date;
}

async function assertRoomAvailable(tx, roomId, checkIn, checkOut, guests) {
  const room = await tx.room.findFirst({
    where: { id: roomId, isDeleted: false, hotel: { isDeleted: false } },
    include: { hotel: true }
  });

  if (!room) {
    throw httpError(404, "Selected room was not found.", "ROOM_NOT_FOUND");
  }

  if (room.maxGuests < guests) {
    throw httpError(409, "Selected room cannot fit this number of guests.", "ROOM_UNAVAILABLE");
  }

  const overlap = await tx.booking.findFirst({
    where: {
      roomId,
      status: "confirmed",
      checkIn: { lt: checkOut },
      checkOut: { gt: checkIn }
    },
    select: { id: true }
  });

  if (overlap) {
    throw httpError(409, "Selected room is no longer available.", "ROOM_UNAVAILABLE");
  }

  return room;
}

bookingsRouter.get("/me", requireAuth, async (req, res, next) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: {
        userId: req.user.id,
        ...(req.query.status ? { status: String(req.query.status) } : {})
      },
      orderBy: { createdAt: "desc" }
    });

    res.json({ items: bookings.map(mapBooking) });
  } catch (error) {
    next(error);
  }
});

bookingsRouter.post("/", requireAuth, validateBody(createBookingSchema), async (req, res, next) => {
  try {
    const body = req.body;
    const checkIn = parseDateOrThrow(body.checkIn);
    const checkOut = parseDateOrThrow(body.checkOut);

    if (checkOut <= checkIn) {
      throw httpError(422, "Check-out date must be after check-in date.", "INVALID_DATES");
    }

    const booking = await prisma.$transaction(async (tx) => {
      const room = await assertRoomAvailable(
        tx,
        body.roomId,
        checkIn,
        checkOut,
        body.guests
      );

      if (room.hotelId !== body.hotelId) {
        throw httpError(422, "Room does not belong to selected hotel.", "VALIDATION_ERROR");
      }

      const nights = Math.ceil((checkOut - checkIn) / 86400000);
      const totalPrice = Number(room.price) * nights;
      const travelerName =
        body.travelerName ||
        [body.travelerFirstName, body.travelerLastName].filter(Boolean).join(" ").trim() ||
        req.user.fullName;

      return tx.booking.create({
        data: {
          id: makeId("bok"),
          userId: req.user.id,
          hotelId: body.hotelId,
          roomId: body.roomId,
          checkIn,
          checkOut,
          guests: body.guests,
          status: "confirmed",
          totalPrice,
          currency: body.currency || req.user.preferredCurrency || "EUR",
          travelerName,
          contactEmail: body.contactEmail || req.user.email,
          contactPhone: body.contactPhone || req.user.phone,
          country: body.country || req.user.country,
          notes: body.notes || ""
        }
      });
    });

    res.status(201).json(mapBooking(booking));
  } catch (error) {
    next(error);
  }
});

async function cancelHandler(req, res, next) {
  try {
    const result = await prisma.booking.updateMany({
      where: { id: req.params.bookingId, userId: req.user.id },
      data: { status: "canceled" }
    });

    if (!result.count) {
      throw httpError(404, "Booking not found.", "BOOKING_NOT_FOUND");
    }

    res.json({ message: "Booking canceled", status: "canceled" });
  } catch (error) {
    next(error);
  }
}

bookingsRouter.patch("/:bookingId/cancel", requireAuth, cancelHandler);
bookingsRouter.post("/:bookingId/cancel", requireAuth, cancelHandler);
