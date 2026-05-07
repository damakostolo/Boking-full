import dotenv from "dotenv";

dotenv.config();

function toNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export const config = {
  env: process.env.NODE_ENV || "development",
  port: toNumber(process.env.PORT, 5124),
  databaseUrl:
    process.env.DATABASE_URL ||
    "postgres://postgres:postgres@localhost:5432/hotel_for_you",
  jwt: {
    issuer: process.env.JWT_ISSUER || "HotelForYou.Api",
    audience: process.env.JWT_AUDIENCE || "HotelForYou.Frontend",
    secret:
      process.env.JWT_SECRET ||
      "dev-only-secret-change-me-to-a-long-random-value",
    accessTokenMinutes: toNumber(process.env.ACCESS_TOKEN_MINUTES, 60),
    refreshTokenDays: toNumber(process.env.REFRESH_TOKEN_DAYS, 7)
  },
  corsOrigins: String(
    process.env.CORS_ORIGIN || "http://localhost:5173,http://127.0.0.1:5173"
  )
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)
};
