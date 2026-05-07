import bcrypt from "bcryptjs";
import { prisma } from "./prisma.js";
import { seedBookings, seedHotels, seedReviews, seedUsers } from "./seedData/paris.js";

function daysAgoDate(daysAgo) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - daysAgo);
  return date;
}

function parseDate(value) {
  if (!value) return null;
  return new Date(value);
}

async function upsertUser(tx, user) {
  const passwordHash = await bcrypt.hash(user.password, 12);

  await tx.user.upsert({
    where: { id: user.id },
    create: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      passwordHash,
      role: user.role,
      verified: user.verified,
      phone: user.phone,
      country: user.country,
      preferredCurrency: user.preferredCurrency,
      birthday: parseDate(user.birthday),
      isBlocked: false
    },
    update: {
      fullName: user.fullName,
      email: user.email,
      passwordHash,
      role: user.role,
      verified: user.verified,
      phone: user.phone,
      country: user.country,
      preferredCurrency: user.preferredCurrency,
      birthday: parseDate(user.birthday),
      isBlocked: false
    }
  });
}

async function upsertHotel(tx, hotel) {
  await tx.hotel.upsert({
    where: { id: hotel.id },
    create: {
      id: hotel.id,
      name: hotel.name,
      city: hotel.city,
      country: hotel.country,
      address: hotel.address,
      pricePerNight: hotel.pricePerNight,
      rating: hotel.rating,
      reviewCount: hotel.reviewCount,
      distanceToCenterKm: hotel.distanceToCenterKm,
      tags: hotel.tags,
      amenities: hotel.amenities,
      description: hotel.description,
      images: hotel.images,
      scoreItems: hotel.scoreItems,
      facilities: hotel.facilities,
      importantInfo: hotel.importantInfo,
      nearby: hotel.nearby,
      faqs: hotel.faqs,
      isDeleted: false
    },
    update: {
      name: hotel.name,
      city: hotel.city,
      country: hotel.country,
      address: hotel.address,
      pricePerNight: hotel.pricePerNight,
      rating: hotel.rating,
      reviewCount: hotel.reviewCount,
      distanceToCenterKm: hotel.distanceToCenterKm,
      tags: hotel.tags,
      amenities: hotel.amenities,
      description: hotel.description,
      images: hotel.images,
      scoreItems: hotel.scoreItems,
      facilities: hotel.facilities,
      importantInfo: hotel.importantInfo,
      nearby: hotel.nearby,
      faqs: hotel.faqs,
      isDeleted: false
    }
  });

  for (const [index, room] of hotel.rooms.entries()) {
    await tx.room.upsert({
      where: { id: room.id },
      create: {
        id: room.id,
        hotelId: hotel.id,
        image: room.image,
        name: room.name,
        beds: room.beds,
        price: room.price,
        maxGuests: room.maxGuests,
        freeCancellation: room.freeCancellation,
        displayOrder: room.displayOrder ?? index,
        isDeleted: false
      },
      update: {
        hotelId: hotel.id,
        image: room.image,
        name: room.name,
        beds: room.beds,
        price: room.price,
        maxGuests: room.maxGuests,
        freeCancellation: room.freeCancellation,
        displayOrder: room.displayOrder ?? index,
        isDeleted: false
      }
    });
  }
}

async function upsertReview(tx, review) {
  await tx.review.upsert({
    where: { id: review.id },
    create: {
      id: review.id,
      hotelId: review.hotelId,
      userId: review.userId || null,
      author: review.author,
      rating: review.rating,
      text: review.text,
      createdAt: daysAgoDate(review.daysAgo),
      isDeleted: false
    },
    update: {
      hotelId: review.hotelId,
      userId: review.userId || null,
      author: review.author,
      rating: review.rating,
      text: review.text,
      createdAt: daysAgoDate(review.daysAgo),
      isDeleted: false
    }
  });
}

async function upsertBooking(tx, booking) {
  await tx.booking.upsert({
    where: { id: booking.id },
    create: {
      id: booking.id,
      userId: booking.userId,
      hotelId: booking.hotelId,
      roomId: booking.roomId,
      checkIn: parseDate(booking.checkIn),
      checkOut: parseDate(booking.checkOut),
      guests: booking.guests,
      status: booking.status,
      totalPrice: booking.totalPrice,
      currency: booking.currency,
      travelerName: booking.travelerName,
      contactEmail: booking.contactEmail,
      contactPhone: booking.contactPhone,
      country: booking.country
    },
    update: {
      userId: booking.userId,
      hotelId: booking.hotelId,
      roomId: booking.roomId,
      checkIn: parseDate(booking.checkIn),
      checkOut: parseDate(booking.checkOut),
      guests: booking.guests,
      status: booking.status,
      totalPrice: booking.totalPrice,
      currency: booking.currency,
      travelerName: booking.travelerName,
      contactEmail: booking.contactEmail,
      contactPhone: booking.contactPhone,
      country: booking.country
    }
  });
}

try {
  await prisma.$transaction(async (tx) => {
    for (const user of seedUsers) {
      await upsertUser(tx, user);
    }

    for (const hotel of seedHotels) {
      await upsertHotel(tx, hotel);
    }

    for (const review of seedReviews) {
      await upsertReview(tx, review);
    }

    for (const booking of seedBookings) {
      await upsertBooking(tx, booking);
    }

    for (const user of seedUsers) {
      for (const hotelId of user.favorites) {
        await tx.favorite.upsert({
          where: { userId_hotelId: { userId: user.id, hotelId } },
          create: { userId: user.id, hotelId },
          update: {}
        });
      }
    }

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await tx.emailVerificationCode.upsert({
      where: { email: "new.user@hotel4you.app" },
      create: { email: "new.user@hotel4you.app", code: "123456", expiresAt },
      update: { code: "123456", expiresAt }
    });

  });

  console.log("Paris test data was seeded through Prisma.");
} finally {
  await prisma.$disconnect();
}
