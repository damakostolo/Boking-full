import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { httpError } from "../utils/httpError.js";
import { mapHotel, mapUser } from "../utils/mappers.js";

export const usersRouter = Router();

const updateProfileSchema = z.object({
  fullName: z.string().min(1).optional(),
  phone: z.string().optional().nullable(),
  country: z.string().optional().nullable(),
  preferredCurrency: z.string().optional(),
  birthday: z.string().optional().nullable()
});

function parseDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

usersRouter.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { favorites: true }
    });

    if (!user) {
      throw httpError(404, "User not found.", "USER_NOT_FOUND");
    }

    res.json(mapUser(user));
  } catch (error) {
    next(error);
  }
});

usersRouter.patch("/me", requireAuth, validateBody(updateProfileSchema), async (req, res, next) => {
  try {
    const body = req.body;
    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        ...(body.fullName ? { fullName: body.fullName } : {}),
        phone: body.phone || "",
        country: body.country || "",
        ...(body.preferredCurrency ? { preferredCurrency: body.preferredCurrency } : {}),
        birthday: parseDate(body.birthday)
      },
      include: { favorites: true }
    });

    res.json({ message: "Profile updated", profile: mapUser(user) });
  } catch (error) {
    next(error);
  }
});

usersRouter.get("/me/favorites", requireAuth, async (req, res, next) => {
  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId: req.user.id, hotel: { isDeleted: false } },
      include: {
        hotel: {
          include: {
            rooms: {
              where: { isDeleted: false },
              orderBy: [{ displayOrder: "asc" }, { price: "asc" }]
            }
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    res.json({ items: favorites.map((favorite) => mapHotel(favorite.hotel)) });
  } catch (error) {
    next(error);
  }
});

usersRouter.post("/me/favorites/:hotelId", requireAuth, async (req, res, next) => {
  try {
    const hotel = await prisma.hotel.findFirst({
      where: { id: req.params.hotelId, isDeleted: false },
      select: { id: true }
    });

    if (!hotel) {
      throw httpError(404, "Hotel not found.", "HOTEL_NOT_FOUND");
    }

    await prisma.favorite.upsert({
      where: { userId_hotelId: { userId: req.user.id, hotelId: req.params.hotelId } },
      create: { userId: req.user.id, hotelId: req.params.hotelId },
      update: {}
    });

    res.status(201).json({ message: "Added to favorites" });
  } catch (error) {
    next(error);
  }
});

usersRouter.delete("/me/favorites/:hotelId", requireAuth, async (req, res, next) => {
  try {
    const result = await prisma.favorite.deleteMany({
      where: { userId: req.user.id, hotelId: req.params.hotelId }
    });

    if (!result.count) {
      throw httpError(404, "Hotel is not in favorites.", "FAVORITE_NOT_FOUND");
    }

    res.json({ message: "Removed from favorites" });
  } catch (error) {
    next(error);
  }
});
