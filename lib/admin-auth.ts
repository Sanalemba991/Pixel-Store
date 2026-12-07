import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "pixelstore_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

interface AdminSessionPayload {
  username: string;
  exp: number;
}

function getAdminEnv(): {
  username: string;
  password: string;
  secret: string;
} {
  const username = process.env.ADMIN_USERNAME?.trim();
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET?.trim() || password;

  if (!username || !password || !secret) {
    throw new Error(
      "ADMIN_USERNAME and ADMIN_PASSWORD must be configured in environment variables (.env.local)."
    );
  }

  return { username, password, secret };
}

function safeEqualText(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function signPayload(encodedPayload: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

export function verifyAdminCredentials(
  username: string,
  password: string
): boolean {
  const env = getAdminEnv();
  const userMatches = safeEqualText(username.trim(), env.username);
  const passMatches = safeEqualText(password, env.password);
  return userMatches && passMatches;
}

export function createAdminSessionToken(username: string): string {
  const env = getAdminEnv();
  const payload: AdminSessionPayload = {
    username,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = signPayload(encoded, env.secret);
  return `${encoded}.${signature}`;
}

export function verifyAdminSessionToken(
  token: string | undefined
): AdminSessionPayload | null {
  if (!token) return null;

  let env: { username: string; password: string; secret: string };
  try {
    env = getAdminEnv();
  } catch {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, signature] = parts;
  if (!encoded || !signature) return null;

  const expectedSig = signPayload(encoded, env.secret);
  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expectedSig);

  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as AdminSessionPayload;

    if (
      !decoded?.username ||
      !decoded?.exp ||
      decoded.exp < Math.floor(Date.now() / 1000)
    ) {
      return null;
    }

    if (!safeEqualText(decoded.username, env.username)) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export function getSessionCookieOptions(maxAge = SESSION_TTL_SECONDS) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
