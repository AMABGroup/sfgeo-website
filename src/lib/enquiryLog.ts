// The site's own record of every enquiry /api/contact handled: the Netlify Blobs
// store "enquiry-log", kept for LOG_DAYS. Server only.
//
// Why it exists: an enquiry of 25 Nov 2026 reached the Inbox, got the automatic
// acknowledgement and then sat unanswered for three weeks, and nothing noticed. A
// script on the office Mac reads this log each weekday morning through
// /api/enquiry-log and flags any enquiry that has not reached the business ledger by
// the day the reply falls due. Mail cannot be read by a script without the mail
// app's screen, so the check reads the site instead.
//
// Key layout: "<submitted epoch ms, 13 digits>-<8 hex>", one JSON EnquiryLogEntry
// each, so keys sort by time and the purge reads age off the key alone.

import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { blobStore, memoryPlanStore, type PlanStore } from "./planStore";

export const LOG_DAYS = 45;
const DAY_MS = 86_400_000;
const FIELD_MAX = 300;
// Below this a token is refused as if unset: a short one could be guessed.
const MIN_TOKEN = 32;

export type EnquiryLogEntry = {
  id: string;
  /** ISO UTC; the same value as "Submitted at" in the enquiry email. */
  submittedAt: string;
  name: string;
  email: string;
  phone: string;
  siteAddress: string;
  projectType: string;
  placement: string;
  /** Sent with the [CHECK] subject: a field failed a check, or a plan did not attach. */
  check: boolean;
  /** False when the enquiry email itself failed: the visitor was shown an error and the lead may only be here. */
  emailed: boolean;
};

const clip = (s: string) => s.slice(0, FIELD_MAX);

export function newEntry(fields: Omit<EnquiryLogEntry, "id">): EnquiryLogEntry {
  const ms = Date.parse(fields.submittedAt);
  return {
    ...fields,
    id: `${String(ms).padStart(13, "0")}-${randomBytes(4).toString("hex")}`,
    name: clip(fields.name),
    email: clip(fields.email),
    phone: clip(fields.phone),
    siteAddress: clip(fields.siteAddress),
    projectType: clip(fields.projectType),
    placement: clip(fields.placement),
  };
}

const keyTime = (key: string) => Number(key.split("-")[0]);

let injected: PlanStore | null = null;
export function setEnquiryLogStoreForTesting(store: PlanStore | null) {
  injected = store;
}

/**
 * The log store, or null when Netlify Blobs is not available here. Never throws.
 * PLAN_STORE_MEMORY=1 (this machine only, never on Netlify) gives a process-local Map.
 */
export async function getEnquiryLogStore(): Promise<PlanStore | null> {
  if (injected) return injected;
  if (process.env.PLAN_STORE_MEMORY === "1") {
    const g = globalThis as typeof globalThis & { __sfgeoEnquiryLog?: PlanStore };
    return (g.__sfgeoEnquiryLog ??= memoryPlanStore(true));
  }
  try {
    return await blobStore("enquiry-log");
  } catch (err) {
    console.error(`Enquiry log unavailable: ${err instanceof Error ? `${err.name}: ${err.message}` : "unknown error"}`);
    return null;
  }
}

/** Writes one entry, then deletes entries past LOG_DAYS. A failed purge never fails the write. */
export async function writeEntry(store: PlanStore, entry: EnquiryLogEntry, now = Date.now()): Promise<void> {
  await store.set(entry.id, JSON.stringify(entry));
  try {
    const { keys } = await store.list("");
    const cutoff = now - LOG_DAYS * DAY_MS;
    await Promise.all(keys.filter((k) => !(keyTime(k) >= cutoff)).map((k) => store.delete(k)));
  } catch (err) {
    console.warn(`Enquiry log purge failed: ${err instanceof Error ? err.name : "unknown error"}`);
  }
}

/** Every entry inside LOG_DAYS, oldest first. An unreadable entry is skipped, never fatal. */
export async function readEntries(store: PlanStore, now = Date.now()): Promise<EnquiryLogEntry[]> {
  const { keys } = await store.list("");
  const cutoff = now - LOG_DAYS * DAY_MS;
  const wanted = keys.filter((k) => keyTime(k) >= cutoff).sort();
  const raw = await Promise.all(wanted.map((k) => store.get(k)));
  const out: EnquiryLogEntry[] = [];
  for (const bytes of raw) {
    if (!bytes) continue;
    try {
      const e = JSON.parse(new TextDecoder().decode(bytes)) as EnquiryLogEntry;
      if (typeof e?.submittedAt === "string" && typeof e.id === "string") out.push(e);
    } catch {
      // A torn or foreign value: leave it out rather than fail the whole read.
    }
  }
  return out;
}

const digest = (s: string) => createHash("sha256").update(s).digest();

// SHA-256 of the office Mac's token (SFGEO_ENQUIRY_LOG_TOKEN in ~/.hermes/.env). The
// token itself is kept only on that Mac; the site holds its fingerprint, which can
// check a token but cannot be turned back into one (the token is 48 random URL-safe
// characters), so it can sit in this public repository. A new token means a new
// fingerprint here: sha256 of the token, as hex.
const TOKEN_SHA256 = "5273e1f168fb361f9fde362abe4f7a3341ab71f1a33cd6e93fb94709b0d042b2";

/**
 * True only for "Bearer <token>" where the token is at least MIN_TOKEN characters and
 * matches ENQUIRY_LOG_TOKEN when that is set in Netlify, or else TOKEN_SHA256.
 */
export function tokenAccepted(authorization: string | null): boolean {
  if (!authorization?.startsWith("Bearer ")) return false;
  const sent = authorization.slice(7).trim();
  if (sent.length < MIN_TOKEN) return false;
  const override = process.env.ENQUIRY_LOG_TOKEN ?? "";
  const expected = override.length >= MIN_TOKEN ? digest(override) : Buffer.from(TOKEN_SHA256, "hex");
  // Equal-length digests, so the comparison takes the same time whatever was sent.
  return timingSafeEqual(digest(sent), expected);
}
