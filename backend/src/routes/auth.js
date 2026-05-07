import bcrypt from "bcryptjs";
import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { httpError } from "../utils/httpError.js";
import { makeId } from "../utils/ids.js";
import { mapUser } from "../utils/mappers.js";
import { hashToken, issueTokenPair } from "../utils/tokens.js";

export const authRouter = Router();

const registerSchema = z.object({
  fullName: z.string().min(1).default("User"),
  email: z.string().email(),
  password: z.string().min(8),
  phone: z.string().optional(),
  country: z.string().optional(),
  preferredCurrency: z.string().optional().default("EUR"),
  birthday: z.string().optional().nullable()
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

const refreshSchema = z.object({
  refreshToken: z.string().min(1)
});

const verifyEmailSchema = z.object({
  email: z.string().email(),
  code: z.string().min(3)
});

const requestResetSchema = z.object({
  email: z.string().email()
});

const confirmResetSchema = z.object({
  email: z.string().email(),
  code: z.string().min(3),
  newPassword: z.string().min(8)
});

function parseDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

async function signUpHandler(req, res, next) {
  try {
    const body = req.body;
    const normalizedEmail = body.email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(body.password, 12);

    const userId = await prisma.$transaction(async (tx) => {
      const exists = await tx.user.findUnique({ where: { email: normalizedEmail } });

      if (exists) {
        throw httpError(409, "Email is already registered.", "EMAIL_ALREADY_EXISTS");
      }

      const user = await tx.user.create({
        data: {
          id: makeId("usr"),
          fullName: body.fullName.trim(),
          email: normalizedEmail,
          passwordHash,
          verified: false,
          phone: body.phone || "",
          country: body.country || "France",
          preferredCurrency: body.preferredCurrency || "EUR",
          birthday: parseDate(body.birthday)
        }
      });

      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
      await tx.emailVerificationCode.upsert({
        where: { email: normalizedEmail },
        create: { email: normalizedEmail, code: "123456", expiresAt },
        update: { code: "123456", expiresAt }
      });

      return user.id;
    });

    res.status(201).json({
      message: "Account created. Verification required.",
      userId,
      requiresVerification: true
    });
  } catch (error) {
    next(error);
  }
}

authRouter.post("/sign-up", validateBody(registerSchema), signUpHandler);
authRouter.post("/register", validateBody(registerSchema), signUpHandler);

authRouter.post("/verify-email", validateBody(verifyEmailSchema), async (req, res, next) => {
  try {
    const { email, code } = req.body;
    const normalizedEmail = email.trim().toLowerCase();

    const storedCode = await prisma.emailVerificationCode.findFirst({
      where: { email: normalizedEmail, expiresAt: { gt: new Date() } }
    });

    if (!storedCode || storedCode.code !== code) {
      throw httpError(400, "Verification code is invalid or expired.", "INVALID_CODE");
    }

    await prisma.$transaction([
      prisma.user.update({
        where: { email: normalizedEmail },
        data: { verified: true }
      }),
      prisma.emailVerificationCode.delete({ where: { email: normalizedEmail } })
    ]);

    res.json({ message: "Email verified", verified: true });
  } catch (error) {
    next(error);
  }
});

async function signInHandler(req, res, next) {
  try {
    const normalizedEmail = req.body.email.trim().toLowerCase();
    const user = await prisma.user.findFirst({
      where: { email: normalizedEmail, isBlocked: false },
      include: { favorites: true }
    });

    if (!user) {
      throw httpError(401, "Incorrect email or password.", "INVALID_CREDENTIALS");
    }

    const passwordValid = await bcrypt.compare(req.body.password, user.passwordHash);
    if (!passwordValid) {
      throw httpError(401, "Incorrect email or password.", "INVALID_CREDENTIALS");
    }

    if (!user.verified) {
      throw httpError(403, "Please verify your email first.", "EMAIL_NOT_VERIFIED");
    }

    const tokens = await prisma.$transaction((tx) => issueTokenPair(tx, user));
    res.json({ ...tokens, user: mapUser(user) });
  } catch (error) {
    next(error);
  }
}

authRouter.post("/sign-in", validateBody(loginSchema), signInHandler);
authRouter.post("/login", validateBody(loginSchema), signInHandler);

async function refreshHandler(req, res, next) {
  try {
    const tokenHash = hashToken(req.body.refreshToken);

    const tokens = await prisma.$transaction(async (tx) => {
      const storedToken = await tx.refreshToken.findFirst({
        where: {
          tokenHash,
          revokedAt: null,
          expiresAt: { gt: new Date() },
          user: { isBlocked: false }
        },
        include: { user: true }
      });

      if (!storedToken) {
        throw httpError(401, "Refresh token is invalid or expired.", "REFRESH_TOKEN_EXPIRED");
      }

      await tx.refreshToken.update({
        where: { id: storedToken.id },
        data: { revokedAt: new Date() }
      });

      return issueTokenPair(tx, storedToken.user);
    });

    res.json(tokens);
  } catch (error) {
    next(error);
  }
}

authRouter.post("/refresh-token", validateBody(refreshSchema), refreshHandler);
authRouter.post("/refresh", validateBody(refreshSchema), refreshHandler);

authRouter.get("/session", requireAuth, (req, res) => {
  res.json({ active: true, user: req.user });
});

authRouter.post("/sign-out", requireAuth, async (req, res, next) => {
  try {
    await prisma.refreshToken.updateMany({
      where: { userId: req.user.id, revokedAt: null },
      data: { revokedAt: new Date() }
    });
    res.json({ message: "Signed out" });
  } catch (error) {
    next(error);
  }
});

authRouter.post(
  "/reset-password/request",
  validateBody(requestResetSchema),
  async (req, res, next) => {
    try {
      const normalizedEmail = req.body.email.trim().toLowerCase();
      const exists = await prisma.user.findFirst({
        where: { email: normalizedEmail, isBlocked: false }
      });

      if (!exists) {
        throw httpError(404, "No account found for provided email.", "EMAIL_NOT_FOUND");
      }

      const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
      await prisma.passwordResetCode.upsert({
        where: { email: normalizedEmail },
        create: { email: normalizedEmail, code: "654321", expiresAt },
        update: { code: "654321", expiresAt }
      });

      res.json({ message: "Reset instructions sent" });
    } catch (error) {
      next(error);
    }
  }
);

authRouter.post(
  "/reset-password/confirm",
  validateBody(confirmResetSchema),
  async (req, res, next) => {
    try {
      const { code, newPassword } = req.body;
      const normalizedEmail = req.body.email.trim().toLowerCase();
      const storedCode = await prisma.passwordResetCode.findFirst({
        where: { email: normalizedEmail, expiresAt: { gt: new Date() } }
      });

      if (!storedCode || storedCode.code !== code) {
        throw httpError(400, "Code is invalid or expired.", "INVALID_RESET_CODE");
      }

      const passwordHash = await bcrypt.hash(newPassword, 12);
      await prisma.$transaction([
        prisma.user.update({
          where: { email: normalizedEmail },
          data: { passwordHash }
        }),
        prisma.passwordResetCode.delete({ where: { email: normalizedEmail } })
      ]);

      res.json({ message: "Password changed successfully" });
    } catch (error) {
      next(error);
    }
  }
);
