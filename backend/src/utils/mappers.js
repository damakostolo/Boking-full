function toNumber(value) {
  if (value === null || value === undefined) return value;
  return Number(value);
}

function toDateString(value) {
  if (!value) return "";
  if (typeof value === "string") return value.slice(0, 10);
  return value.toISOString().slice(0, 10);
}

function daysAgo(createdAt) {
  if (!createdAt) return 0;
  return Math.max(0, Math.floor((Date.now() - new Date(createdAt).getTime()) / 86400000));
}

function favoriteIds(favorites = []) {
  if (!Array.isArray(favorites)) return [];
  return favorites.map((item) => (typeof item === "string" ? item : item.hotelId)).filter(Boolean);
}

export function mapUser(user) {
  return {
    id: user.id,
    fullName: user.fullName ?? user.full_name,
    email: user.email,
    verified: user.verified,
    phone: user.phone || "",
    country: user.country || "",
    preferredCurrency: user.preferredCurrency ?? user.preferred_currency,
    birthday: toDateString(user.birthday),
    favorites: favoriteIds(user.favorites),
    role: user.role
  };
}

export function mapRoom(room) {
  return {
    id: room.id,
    image: room.image,
    name: room.name,
    beds: room.beds,
    price: toNumber(room.price),
    maxGuests: room.maxGuests ?? room.max_guests,
    freeCancellation: room.freeCancellation ?? room.free_cancellation,
    displayOrder: room.displayOrder ?? room.display_order ?? 0
  };
}

export function mapHotel(hotel, rooms = hotel.rooms || []) {
  return {
    id: hotel.id,
    name: hotel.name,
    city: hotel.city,
    country: hotel.country,
    address: hotel.address,
    pricePerNight: toNumber(hotel.pricePerNight ?? hotel.price_per_night),
    rating: toNumber(hotel.rating),
    reviewCount: hotel.reviewCount ?? hotel.review_count,
    distanceToCenterKm: toNumber(hotel.distanceToCenterKm ?? hotel.distance_to_center_km),
    tags: hotel.tags || [],
    amenities: hotel.amenities || [],
    description: hotel.description,
    images: hotel.images || [],
    scoreItems: hotel.scoreItems ?? hotel.score_items ?? [],
    facilities: hotel.facilities || [],
    importantInfo: hotel.importantInfo ?? hotel.important_info ?? [],
    nearby: hotel.nearby || [],
    faqs: hotel.faqs || [],
    rooms: rooms.map(mapRoom)
  };
}

export function mapBooking(booking) {
  return {
    id: booking.id,
    userId: booking.userId ?? booking.user_id,
    hotelId: booking.hotelId ?? booking.hotel_id,
    roomId: booking.roomId ?? booking.room_id,
    checkIn: toDateString(booking.checkIn ?? booking.check_in),
    checkOut: toDateString(booking.checkOut ?? booking.check_out),
    guests: booking.guests,
    status: booking.status,
    totalPrice: toNumber(booking.totalPrice ?? booking.total_price),
    currency: booking.currency,
    travelerName: booking.travelerName ?? booking.traveler_name ?? "",
    contactEmail: booking.contactEmail ?? booking.contact_email ?? "",
    contactPhone: booking.contactPhone ?? booking.contact_phone ?? "",
    country: booking.country || ""
  };
}

export function mapReview(review) {
  return {
    id: review.id,
    author: review.author,
    hotelId: review.hotelId ?? review.hotel_id,
    rating: review.rating,
    daysAgo: review.daysAgo ?? review.days_ago ?? daysAgo(review.createdAt ?? review.created_at),
    text: review.text
  };
}
