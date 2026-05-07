import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { httpError } from "../utils/httpError.js";
import { makeId } from "../utils/ids.js";
import { mapReview } from "../utils/mappers.js";

export const reviewsRouter = Router();

const createReviewSchema = z.object({
  hotelId: z.string().min(1),
  author: z.string().optional(),
  rating: z.coerce.number().int().min(1).max(5),
  text: z.string().min(2).max(1000)
});

async function recalculateHotelRating(tx, hotelId) {
  const aggregate = await tx.review.aggregate({
    where: { hotelId, isDeleted: false },
    _count: { id: true },
    _avg: { rating: true }
  });

  await tx.hotel.update({
    where: { id: hotelId },
    data: {
      reviewCount: aggregate._count.id,
      rating: aggregate._avg.rating ? Number(aggregate._avg.rating.toFixed(1)) : 0
    }
  });
}

reviewsRouter.get("/me", requireAuth, async (req, res, next) => {
  try {
    const reviews = await prisma.review.findMany({
      where: { userId: req.user.id, isDeleted: false },
      orderBy: { createdAt: "desc" }
    });

    res.json({ items: reviews.map(mapReview) });
  } catch (error) {
    next(error);
  }
});

reviewsRouter.post("/", requireAuth, validateBody(createReviewSchema), async (req, res, next) => {
  try {
    const body = req.body;

    const review = await prisma.$transaction(async (tx) => {
      const hotel = await tx.hotel.findFirst({
        where: { id: body.hotelId, isDeleted: false },
        select: { id: true }
      });

      if (!hotel) {
        throw httpError(404, "Hotel not found.", "HOTEL_NOT_FOUND");
      }

      const created = await tx.review.create({
        data: {
          id: makeId("rev"),
          hotelId: body.hotelId,
          userId: req.user.id,
          author: body.author || req.user.fullName,
          rating: body.rating,
          text: body.text.trim()
        }
      });

      await recalculateHotelRating(tx, body.hotelId);
      return created;
    });

    res.status(201).json({ ...mapReview(review), message: "Review published" });
  } catch (error) {
    next(error);
  }
});
