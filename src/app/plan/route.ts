import { NextResponse } from "next/server";
import { parsePartySize } from "@/lib/plan-stay";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = new URL("/stays", request.url);
  const where = searchParams.get("where") ?? searchParams.get("region");
  const guests = searchParams.get("guests") ?? searchParams.get("party");
  const from = searchParams.get("from");
  const to = searchParams.get("to");

  if (where && where !== "all") url.searchParams.set("where", where);
  if (guests) url.searchParams.set("guests", String(parsePartySize(guests)));
  if (from) url.searchParams.set("from", from);
  if (to) url.searchParams.set("to", to);

  return NextResponse.redirect(url, 308);
}
