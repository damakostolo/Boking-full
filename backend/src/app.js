import cors from "cors";
import express from "express";
import morgan from "morgan";
import { config } from "./config.js";
import { adminRouter } from "./routes/admin.js";
import { authRouter } from "./routes/auth.js";
import { bookingsRouter } from "./routes/bookings.js";
import { hotelsRouter } from "./routes/hotels.js";
import { reviewsRouter } from "./routes/reviews.js";
import { usersRouter } from "./routes/users.js";
import { errorHandler, notFound } from "./middleware/error.js";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || config.corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }

        callback(new Error("CORS origin is not allowed."));
      },
      credentials: true
    })
  );
  app.use(express.json({ limit: "1mb" }));

  if (config.env !== "test") {
    app.use(morgan("dev"));
  }

  app.get("/ping", (_req, res) => {
    res.send("pong");
  });

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", database: "postgres" });
  });

  app.use("/api/auth", authRouter);
  app.use("/api/users", usersRouter);
  app.use("/api/hotels", hotelsRouter);
  app.use("/api/bookings", bookingsRouter);
  app.use("/api/reviews", reviewsRouter);
  app.use("/api/admin", adminRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
