import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

const COOKIE_NAME = "coursehub_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;

export type AccountRole = "admin" | "user";

export type SessionPayload = {
  sub: string;
  role: AccountRole;
  exp: number;
};

export type CurrentAccount = {
  id: string;
  name: string;
  email: string;
  role: AccountRole;
};

function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "AUTH_SECRET is missing or too short. Set it to a random string of at least 32 characters before deploying.",
      );
    }
    return value || "coursehub-development-secret";
  }
  return value;
}

function sign(value: string) {
  return crypto.createHmac("sha256", secret()).update(value).digest("base64url");
}

export function createSessionToken(userId: string, role: AccountRole) {
  const payload: SessionPayload = {
    sub: userId,
    role,
    exp: Date.now() + MAX_AGE * 1000,
  };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${sign(body)}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;

  const expected = sign(body);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString()) as SessionPayload;
    if (!payload.sub || !payload.exp || payload.exp < Date.now()) return null;
    if (payload.role !== "admin" && payload.role !== "user") return null;
    return payload;
  } catch {
    return null;
  }
}

/** Returns whichever account is signed in (admin or learner), or null. */
export async function getCurrentAccount(): Promise<CurrentAccount | null> {
  const store = await cookies();
  const payload = verifySessionToken(store.get(COOKIE_NAME)?.value);
  if (!payload) return null;

  if (payload.role === "admin") {
    const admin = await prisma.adminUser.findUnique({
      where: { id: payload.sub },
      select: { id: true, email: true, name: true },
    });
    return admin ? { ...admin, role: "admin" } : null;
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
    select: { id: true, email: true, name: true },
  });
  return user ? { ...user, role: "user" } : null;
}

export async function getCurrentAdmin() {
  const account = await getCurrentAccount();
  if (!account || account.role !== "admin") return null;
  return { id: account.id, email: account.email, name: account.name };
}

export async function getCurrentUser() {
  const account = await getCurrentAccount();
  if (!account || account.role !== "user") return null;
  return { id: account.id, email: account.email, name: account.name };
}

export async function requireAdmin() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/login?next=%2Fadmin");
  return admin;
}

export async function requireUser(nextPath = "/account") {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  return user;
}

/** Only allow same-site relative paths, never `//evil.com`. */
export function safeNextPath(value: string | null | undefined): string | null {
  if (!value) return null;
  const path = value.trim();
  if (path.length < 2 || path.length > 300) return null;
  if (!path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\")) return null;
  return path;
}

function secureCookies() {
  if (process.env.NODE_ENV !== "production") return false;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) return true;
  return siteUrl.startsWith("https://");
}

export async function setSessionCookie(token: string) {
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: secureCookies(),
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: secureCookies(),
    path: "/",
    maxAge: 0,
  });
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase().slice(0, 254);
}

type LoginAttempt = { count: number; resetAt: number };

const attempts = (globalThis as unknown as { __coursehubLoginAttempts?: Map<string, LoginAttempt> })
  .__coursehubLoginAttempts ?? new Map<string, LoginAttempt>();
(globalThis as unknown as { __coursehubLoginAttempts?: Map<string, LoginAttempt> }).__coursehubLoginAttempts =
  attempts;

function pruneAttempts(now: number) {
  if (attempts.size < 500) return;
  for (const [key, value] of attempts) {
    if (value.resetAt <= now) attempts.delete(key);
  }
}

export function assertLoginAllowed(key: string, max = RATE_LIMIT_MAX_ATTEMPTS) {
  const normalized = normalizeEmail(key);
  if (!normalized) return;
  const now = Date.now();
  pruneAttempts(now);
  const entry = attempts.get(normalized);
  if (!entry || entry.resetAt <= now) return;
  if (entry.count >= max) {
    const minutes = Math.max(1, Math.ceil((entry.resetAt - now) / 60000));
    throw new Error(`Too many attempts. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`);
  }
}

export function recordFailedLogin(key: string) {
  const normalized = normalizeEmail(key);
  if (!normalized) return;
  const now = Date.now();
  const entry = attempts.get(normalized);
  if (!entry || entry.resetAt <= now) {
    attempts.set(normalized, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return;
  }
  entry.count += 1;
}

export function clearFailedLogins(key: string) {
  const normalized = normalizeEmail(key);
  if (!normalized) return;
  attempts.delete(normalized);
}
