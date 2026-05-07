import assert from "node:assert/strict";
import test from "node:test";
import { seedBookings, seedHotels, seedReviews, seedUsers } from "../src/db/seedData/paris.js";

test("Paris seed data covers core booking flows", () => {
  assert.equal(seedUsers.some((user) => user.email === "demo@hotel4you.app"), true);
  assert.equal(seedUsers.some((user) => user.role === "Admin"), true);
  assert.equal(seedHotels.every((hotel) => hotel.city === "Paris"), true);
  assert.equal(seedHotels.length >= 4, true);
  assert.equal(seedHotels.every((hotel) => hotel.rooms.length >= 2), true);
  assert.equal(seedReviews.length >= 5, true);
  assert.equal(seedBookings.length >= 2, true);
});

test("Lumiere hotel seed data matches the hotel page contract", () => {
  const hotel = seedHotels.find((item) => item.id === "hot_paris_lumiere");

  assert.ok(hotel);
  assert.equal(hotel.address, "Rue de la Paix, Paris, France");
  assert.equal(hotel.reviewCount, 955);
  assert.deepEqual(hotel.tags, ["Luxury", "Top rated"]);
  assert.deepEqual(hotel.amenities, ["Wi-Fi", "Spa", "Restaurant", "Valet parking"]);
  assert.equal(hotel.images.length, 3);
  assert.deepEqual(hotel.scoreItems, [
    { label: "Facilities", value: 9.8 },
    { label: "Staff", value: 7.9 },
    { label: "Cleanliness", value: 9.2 },
    { label: "Comfort", value: 9.5 },
    { label: "Location", value: 9.2 },
    { label: "Value for money", value: 9.8 }
  ]);
  assert.equal(hotel.facilities.length, 2);
  assert.equal(hotel.rooms[0].id, "room_paris_signature");
  assert.equal(hotel.rooms[0].beds, "King bed 1");
  assert.equal(hotel.rooms[0].price, 296);
  assert.equal(hotel.rooms[0].freeCancellation, false);
  assert.equal(hotel.rooms[1].id, "room_paris_deluxe");
});
