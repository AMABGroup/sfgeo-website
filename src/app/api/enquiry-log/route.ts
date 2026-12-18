import { NextResponse } from "next/server";
import { getEnquiryLogStore, LOG_DAYS, readEntries, tokenAccepted } from "@/lib/enquiryLog";
import { clientIp, rateLimited } from "@/lib/rateLimit";

// Read by enquiry_watch.py on the office Mac once each weekday morning (see
// src/lib/enquiryLog.ts). Answers only "Authorization: Bearer <token>", the token
// whose fingerprint tokenAccepted holds. Anything else gets the same 404 as a page
// that does not exist, so the route does not advertise itself.

export const dynamic = "force-dynamic";

const PRIVATE = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };

export async function GET(request: Request) {
  if (rateLimited(`enquiry-log:${clientIp(request)}`, 20, 10 * 60_000) || !tokenAccepted(request.headers.get("authorization"))) {
    return new NextResponse(null, { status: 404, headers: PRIVATE });
  }
  const store = await getEnquiryLogStore();
  if (!store) return NextResponse.json({ error: "Enquiry log store unavailable" }, { status: 503, headers: PRIVATE });
  try {
    const entries = await readEntries(store);
    return NextResponse.json({ days: LOG_DAYS, entries }, { headers: PRIVATE });
  } catch (err) {
    console.error(`Enquiry log read failed: ${err instanceof Error ? `${err.name}: ${err.message}` : "unknown error"}`);
    return NextResponse.json({ error: "Enquiry log read failed" }, { status: 503, headers: PRIVATE });
  }
}
