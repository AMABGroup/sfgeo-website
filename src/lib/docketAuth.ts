import { createHmac, timingSafeEqual } from "crypto";

const COOKIE_NAME = "sfgeo_docket_auth";

/** Null until DOCKET_PASSCODE is set. DOCKET_AUTH_SECRET is optional; the passcode signs without it. */
function getSecret(): string | null {
  const passcode = process.env.DOCKET_PASSCODE;
  if (!passcode) return null;
  return process.env.DOCKET_AUTH_SECRET || passcode;
}

export function getCookieName(): string {
  return COOKIE_NAME;
}

export function signToken(): string {
  const secret = getSecret();
  if (!secret) throw new Error("DOCKET_PASSCODE is not set");
  return createHmac("sha256", secret).update(process.env.DOCKET_PASSCODE || "").digest("hex");
}

export function verifyToken(token: string | undefined): boolean {
  if (!token || !getSecret()) return false;
  const expected = signToken();
  if (token.length !== expected.length) return false;
  try {
    return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
}

export function verifyPasscode(input: string): boolean {
  const expected = process.env.DOCKET_PASSCODE || "";
  if (!expected || !input) return false;
  if (input.length !== expected.length) return false;
  try {
    return timingSafeEqual(Buffer.from(input), Buffer.from(expected));
  } catch {
    return false;
  }
}
