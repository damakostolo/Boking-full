import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db/prisma.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { httpError } from "../utils/httpError.js";
import { makeId } from "../utils/ids.js";
import { mapBooking, mapHotel, mapReview, mapRoom, mapUser } from "../utils/mappers.js";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireAdmin);

const hotelSchema = z.object({
  name: z.string().min(2),
  city: z.string().min(1).default("Paris"),
  country: z.string().min(1).default("France"),
  address: z.string().optional().default(""),
  pricePerNight: z.coerce.number().nonnegative(),
  rating: z.coerce.number().min(0).max(5).default(0),
  reviewCount: z.coerce.number().int().nonnegative().default(0),
  distanceToCenterKm: z.coerce.number().nonnegative().default(0),
  tags: z.array(z.string()).optional().default([]),
  amenities: z.array(z.string()).optional().default([]),
  description: z.string().optional().default(""),
  images: z.array(z.string()).optional().default([]),
  scoreItems: z.array(z.any()).optional().default([]),
  facilities: z.array(z.any()).optional().default([]),
  importantInfo: z.array(z.any()).optional().default([]),
  nearby: z.array(z.any()).optional().default([]),
  faqs: z.array(z.any()).optional().default([])
});

const roomSchema = z.object({
  image: z.string().optional().nullable(),
  name: z.string().min(1),
  beds: z.string().min(1),
  price: z.coerce.number().positive(),
  maxGuests: z.coerce.number().int().positive().default(2),
  freeCancellation: z.boolean().default(true),
  displayOrder: z.coerce.number().int().nonnegative().optional()
});

adminRouter.get("/users", async (_req, res, next) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      include: { favorites: true }
    });
    res.json({ items: users.map(mapUser) });
  } catch (error) {
    next(error);
  }
});

adminRouter.get("/bookings", async (_req, res, next) => {
  try {
    const bookings = await prisma.booking.findMany({ orderBy: { createdAt: "desc" } });
    res.json({ items: bookings.map(mapBooking) });
  } catch (error) {
    next(error);
  }
});

adminRouter.get("/reviews", async (_req, res, next) => {
  try {
    const reviews = await prisma.review.findMany({ orderBy: { createdAt: "desc" } });
    res.json({ items: reviews.map(mapReview) });
  } catch (error) {
    next(error);
  }
});

adminRouter.get("/hotels", async (_req, res, next) => {
  try {
    const hotels = await prisma.hotel.findMany({
      where: { isDeleted: false },
      include: {
        rooms: { where: { isDeleted: false }, orderBy: [{ displayOrder: "asc" }, { price: "asc" }] }
      },
      orderBy: { createdAt: "desc" }
    });
    res.json({ items: hotels.map((hotel) => mapHotel(hotel)) });
  } catch (error) {
    next(error);
  }
});

adminRouter.post("/hotels", validateBody(hotelSchema), async (req, res, next) => {
  try {
    const h = req.body;
    const hotel = await prisma.hotel.create({
      data: {
        id: makeId("hot"),
        name: h.name,
        city: h.city,
        country: h.country,
        address: h.address,
        pricePerNight: h.pricePerNight,
        rating: h.rating,
        reviewCount: h.reviewCount,
        distanceToCenterKm: h.distanceToCenterKm,
        tags: h.tags,
        amenities: h.amenities,
        description: h.description,
        images: h.images,
        scoreItems: h.scoreItems,
        facilities: h.facilities,
        importantInfo: h.importantInfo,
        nearby: h.nearby,
        faqs: h.faqs
      }
    });

    res.status(201).json(mapHotel(hotel));
  } catch (error) {
    next(error);
  }
});

adminRouter.patch("/hotels/:hotelId", validateBody(hotelSchema.partial()), async (req, res, next) => {
  try {
    const current = await prisma.hotel.findFirst({
      where: { id: req.params.hotelId, isDeleted: false },
      select: { id: true }
    });

    if (!current) {
      throw httpError(404, "Hotel not found.", "HOTEL_NOT_FOUND");
    }

    const hotel = await prisma.hotel.update({
      where: { id: req.params.hotelId },
      data: req.body
    });

    res.json(mapHotel(hotel));
  } catch (error) {
    next(error);
  }
});

adminRouter.delete("/hotels/:hotelId", async (req, res, next) => {
  try {
    const result = await prisma.hotel.updateMany({
      where: { id: req.params.hotelId, isDeleted: false },
      data: { isDeleted: true }
    });

    if (!result.count) {
      throw httpError(404, "Hotel not found.", "HOTEL_NOT_FOUND");
    }

    res.json({ message: "Hotel deleted" });
  } catch (error) {
    next(error);
  }
});

adminRouter.post("/hotels/:hotelId/rooms", validateBody(roomSchema), async (req, res, next) => {
  try {
    const hotel = await prisma.hotel.findFirst({
      where: { id: req.params.hotelId, isDeleted: false },
      select: { id: true }
    });

    if (!hotel) {
      throw httpError(404, "Hotel not found.", "HOTEL_NOT_FOUND");
    }

    const displayOrder =
      req.body.displayOrder ??
      (await prisma.room.count({ where: { hotelId: req.params.hotelId, isDeleted: false } }));

    const room = await prisma.room.create({
      data: {
        id: makeId("room"),
        hotelId: req.params.hotelId,
        image: req.body.image || null,
        name: req.body.name,
        beds: req.body.beds,
        price: req.body.price,
        maxGuests: req.body.maxGuests,
        freeCancellation: req.body.freeCancellation,
        displayOrder
      }
    });

    res.status(201).json(mapRoom(room));
  } catch (error) {
    next(error);
  }
});
