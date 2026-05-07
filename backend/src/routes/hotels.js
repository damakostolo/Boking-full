import { Router } from "express";
import { prisma } from "../db/prisma.js";
import { httpError } from "../utils/httpError.js";
import { mapHotel, mapReview } from "../utils/mappers.js";

export const hotelsRouter = Router();

function parseAmenities(value = "") {
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function orderBy(sortBy) {
  switch (sortBy) {
    case "price_asc":
      return [{ pricePerNight: "asc" }];
    case "price_desc":
      return [{ pricePerNight: "desc" }];
    case "distance_asc":
      return [{ distanceToCenterKm: "asc" }];
    case "rating_desc":
    default:
      return [{ rating: "desc" }, { reviewCount: "desc" }];
  }
}

hotelsRouter.get("/", async (req, res, next) => {
  try {
    const where = { isDeleted: false };

    if (req.query.destination) {
      const destination = String(req.query.destination).trim();
      where.OR = [
        { name: { contains: destination, mode: "insensitive" } },
        { city: { contains: destination, mode: "insensitive" } },
        { country: { contains: destination, mode: "insensitive" } },
        { address: { contains: destination, mode: "insensitive" } }
      ];
    }

    if (req.query.city) {
      where.city = { contains: String(req.query.city).trim(), mode: "insensitive" };
    }

    if (req.query.country) {
      where.country = { contains: String(req.query.country).trim(), mode: "insensitive" };
    }

    if (req.query.minPrice || req.query.maxPrice) {
      where.pricePerNight = {};
      if (req.query.minPrice) where.pricePerNight.gte = Number(req.query.minPrice);
      if (req.query.maxPrice) where.pricePerNight.lte = Number(req.query.maxPrice);
    }

    if (req.query.minRating) {
      where.rating = { gte: Number(req.query.minRating) };
    }

    const amenities = parseAmenities(req.query.amenities);
    if (amenities.length) {
      where.amenities = { hasEvery: amenities };
    }

    const checkIn = parseDate(req.query.checkIn);
    const checkOut = parseDate(req.query.checkOut);
    if (checkIn && checkOut) {
      where.rooms = {
        some: {
          isDeleted: false,
          maxGuests: { gte: Number(req.query.guests || 1) },
          bookings: {
            none: {
              status: "confirmed",
              checkIn: { lt: checkOut },
              checkOut: { gt: checkIn }
            }
          }
        }
      };
    }

    const hotels = await prisma.hotel.findMany({
      where,
      include: {
        rooms: { where: { isDeleted: false }, orderBy: [{ displayOrder: "asc" }, { price: "asc" }] }
      },
      orderBy: orderBy(req.query.sortBy)
    });

    const items = hotels.map((hotel) => mapHotel(hotel));

    res.json({
      items,
      total: items.length,
      page: 1,
      pageSize: items.length
    });
  } catch (error) {
    next(error);
  }
});

hotelsRouter.get("/:hotelId", async (req, res, next) => {
  try {
    const hotel = await prisma.hotel.findFirst({
      where: { id: req.params.hotelId, isDeleted: false },
      include: {
        rooms: { where: { isDeleted: false }, orderBy: [{ displayOrder: "asc" }, { price: "asc" }] }
      }
    });

    if (!hotel) {
      throw httpError(404, "Hotel not found.", "HOTEL_NOT_FOUND");
    }

    res.json(mapHotel(hotel));
  } catch (error) {
    next(error);
  }
});

hotelsRouter.get("/:hotelId/reviews", async (req, res, next) => {
  try {
    const hotel = await prisma.hotel.findFirst({
      where: { id: req.params.hotelId, isDeleted: false },
      select: { id: true }
    });

    if (!hotel) {
      throw httpError(404, "Hotel not found.", "HOTEL_NOT_FOUND");
    }

    const limit = Math.min(Number(req.query.limit || 50), 100);
    const offset = Number(req.query.offset || 0);

    const [reviews, total] = await prisma.$transaction([
      prisma.review.findMany({
        where: { hotelId: req.params.hotelId, isDeleted: false },
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset
      }),
      prisma.review.count({ where: { hotelId: req.params.hotelId, isDeleted: false } })
    ]);

    res.json({ items: reviews.map(mapReview), total });
  } catch (error) {
    next(error);
  }
});
