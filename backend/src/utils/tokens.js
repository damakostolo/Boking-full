import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { makeId } from "./ids.js";

export function signAccessToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
      fullName: user.fullName || user.full_name
    },
    config.jwt.secret,
    {
      issuer: config.jwt.issuer,
      audience: config.jwt.audience,
      expiresIn: `${config.jwt.accessTokenMinutes}m`
    }
  );
}

export function verifyAccessToken(token) {
  return jwt.verify(token, config.jwt.secret, {
    issuer: config.jwt.issuer,
    audience: config.jwt.audience
  });
}

export function createRefreshToken() {
  return crypto.randomBytes(48).toString("base64url");
}

export function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function persistRefreshToken(client, userId, refreshToken) {
  const expiresAt = new Date();
  expiresAt.setUTCDate(expiresAt.getUTCDate() + config.jwt.refreshTokenDays);

  await client.refreshToken.create({
    data: {
      id: makeId("rt"),
      userId,
      tokenHash: hashToken(refreshToken),
      expiresAt
    }
  });
}

export async function issueTokenPair(client, user) {
  const accessToken = signAccessToken(user);
  const refreshToken = createRefreshToken();
  await persistRefreshToken(client, user.id, refreshToken);
  return { accessToken, refreshToken, expiresIn: config.jwt.accessTokenMinutes * 60 };
}
