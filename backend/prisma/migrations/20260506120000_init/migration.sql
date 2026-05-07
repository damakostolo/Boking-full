CREATE TABLE IF NOT EXISTS "users" (
  "id" TEXT NOT NULL,
  "full_name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "password_hash" TEXT NOT NULL,
  "role" TEXT NOT NULL DEFAULT 'User',
  "verified" BOOLEAN NOT NULL DEFAULT false,
  "phone" TEXT,
  "country" TEXT,
  "preferred_currency" TEXT NOT NULL DEFAULT 'USD',
  "birthday" DATE,
  "is_blocked" BOOLEAN NOT NULL DEFAULT false,
  "picture_url" TEXT,
  "google_subject_id" TEXT,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "refresh_tokens" (
  "id" TEXT NOT NULL,
  "user_id" TEXT NOT NULL,
  "token_hash" TEXT NOT NULL,
  "expires_at" TIMESTAMPTZ NOT NULL,
  "revoked_at" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "refresh_tokens_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "email_verification_codes" (
  "email" TEXT NOT NULL,
  "code" TEXT NOT NULL,
  "expires_at" TIMESTAMPTZ NOT NULL,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "email_verification_codes_pkey" PRIMARY KEY ("email")
);

CREATE TABLE IF NOT EXISTS "password_reset_codes" (
  "email" TEXT NOT NULL,
  "code" TEXT NOT NULL,
  "expires_at" TIMESTAMPTZ NOT NULL,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "password_reset_codes_pkey" PRIMARY KEY ("email")
);

CREATE TABLE IF NOT EXISTS "hotels" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "city" TEXT NOT NULL,
  "country" TEXT NOT NULL,
  "address" TEXT,
  "price_per_night" DECIMAL(10,2) NOT NULL DEFAULT 0,
  "rating" DECIMAL(3,1) NOT NULL DEFAULT 0,
  "review_count" INTEGER NOT NULL DEFAULT 0,
  "distance_to_center_km" DECIMAL(6,2) NOT NULL DEFAULT 0,
  "tags" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "amenities" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "description" TEXT NOT NULL DEFAULT '',
  "images" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "score_items" JSONB NOT NULL DEFAULT '[]',
  "facilities" JSONB NOT NULL DEFAULT '[]',
  "important_info" JSONB NOT NULL DEFAULT '[]',
  "nearby" JSONB NOT NULL DEFAULT '[]',
  "faqs" JSONB NOT NULL DEFAULT '[]',
  "is_deleted" BOOLEAN NOT NULL DEFAULT false,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "hotels_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "rooms" (
  "id" TEXT NOT NULL,
  "hotel_id" TEXT NOT NULL,
  "image" TEXT,
  "name" TEXT NOT NULL,
  "beds" TEXT NOT NULL,
  "price" DECIMAL(10,2) NOT NULL,
  "max_guests" INTEGER NOT NULL DEFAULT 2,
  "free_cancellation" BOOLEAN NOT NULL DEFAULT true,
  "is_deleted" BOOLEAN NOT NULL DEFAULT false,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "rooms_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "bookings" (
  "id" TEXT NOT NULL,
  "user_id" TEXT NOT NULL,
  "hotel_id" TEXT NOT NULL,
  "room_id" TEXT NOT NULL,
  "check_in" DATE NOT NULL,
  "check_out" DATE NOT NULL,
  "guests" INTEGER NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'confirmed',
  "total_price" DECIMAL(10,2) NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'USD',
  "traveler_name" TEXT,
  "contact_email" TEXT,
  "contact_phone" TEXT,
  "country" TEXT,
  "notes" TEXT,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "bookings_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "booking_dates_valid" CHECK ("check_out" > "check_in"),
  CONSTRAINT "booking_guests_valid" CHECK ("guests" > 0)
);

CREATE TABLE IF NOT EXISTS "favorites" (
  "user_id" TEXT NOT NULL,
  "hotel_id" TEXT NOT NULL,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "favorites_pkey" PRIMARY KEY ("user_id","hotel_id")
);

CREATE TABLE IF NOT EXISTS "reviews" (
  "id" TEXT NOT NULL,
  "hotel_id" TEXT NOT NULL,
  "user_id" TEXT,
  "author" TEXT NOT NULL,
  "rating" INTEGER NOT NULL,
  "text" TEXT NOT NULL,
  "is_deleted" BOOLEAN NOT NULL DEFAULT false,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "reviews_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "reviews_rating_check" CHECK ("rating" BETWEEN 1 AND 5)
);

CREATE UNIQUE INDEX IF NOT EXISTS "users_email_key" ON "users"("email");
CREATE UNIQUE INDEX IF NOT EXISTS "refresh_tokens_token_hash_key" ON "refresh_tokens"("token_hash");
CREATE INDEX IF NOT EXISTS "idx_rooms_hotel_id" ON "rooms"("hotel_id");
CREATE INDEX IF NOT EXISTS "idx_bookings_user_id" ON "bookings"("user_id");
CREATE INDEX IF NOT EXISTS "idx_bookings_room_dates" ON "bookings"("room_id", "check_in", "check_out");
CREATE INDEX IF NOT EXISTS "idx_reviews_hotel_id" ON "reviews"("hotel_id");
CREATE INDEX IF NOT EXISTS "idx_reviews_user_id" ON "reviews"("user_id");
CREATE INDEX IF NOT EXISTS "idx_hotels_search"
  ON "hotels" USING gin (to_tsvector('simple', "name" || ' ' || "city" || ' ' || "country" || ' ' || "description"));

ALTER TABLE "refresh_tokens" ADD CONSTRAINT "refresh_tokens_user_id_fkey"
  FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "rooms" ADD CONSTRAINT "rooms_hotel_id_fkey"
  FOREIGN KEY ("hotel_id") REFERENCES "hotels"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_user_id_fkey"
  FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_hotel_id_fkey"
  FOREIGN KEY ("hotel_id") REFERENCES "hotels"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_room_id_fkey"
  FOREIGN KEY ("room_id") REFERENCES "rooms"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "favorites" ADD CONSTRAINT "favorites_user_id_fkey"
  FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "favorites" ADD CONSTRAINT "favorites_hotel_id_fkey"
  FOREIGN KEY ("hotel_id") REFERENCES "hotels"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_hotel_id_fkey"
  FOREIGN KEY ("hotel_id") REFERENCES "hotels"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_user_id_fkey"
  FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
