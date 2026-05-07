import { prisma } from "../db/prisma.js";
import { httpError } from "../utils/httpError.js";
import { mapUser } from "../utils/mappers.js";
import { verifyAccessToken } from "../utils/tokens.js";

export async function requireAuth(req, _res, next) {
  try {
    const header = req.get("Authorization") || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : "";

    if (!token) {
      throw httpError(401, "Login required.", "UNAUTHORIZED");
    }

    const payload = verifyAccessToken(token);
    const user = await prisma.user.findFirst({
      where: { id: payload.sub, isBlocked: false },
      include: { favorites: true }
    });

    if (!user) {
      throw httpError(401, "Session expired.", "SESSION_EXPIRED");
    }

    req.user = mapUser(user);
    next();
  } catch (error) {
    next(error.status ? error : httpError(401, "Session expired.", "SESSION_EXPIRED"));
  }
}

export function requireAdmin(req, _res, next) {
  if (req.user?.role !== "Admin") {
    next(httpError(403, "Admin role required.", "FORBIDDEN"));
    return;
  }

  next();
}
