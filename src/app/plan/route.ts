import { NextResponse } from "next/server";
import { matchStay, parsePartySize } from "@/lib/plan-stay";

function monthFromDate(value: string | null): string | null {
  if (!value) return null;
  const d = new Date(value + "T00:00:00");
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleString("en-GB", { month: "long" });
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const where = searchParams.get("where") ?? searchParams.get("region") ?? "all";
  const guests = parsePartySize(searchParams.get("guests") ?? searchParams.get("party") ?? "2");
  const month = searchParams.get("month") ?? monthFromDate(searchParams.get("from")) ?? "June";

  const slug = matchStay(where, guests, month);
  const destination = slug ? `/stays/${slug}` : "/#collection";

  const url = new URL(destination, request.url);
  if (where && where !== "all") url.searchParams.set("where", where);
  if (guests > 0) url.searchParams.set("guests", String(guests));
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  if (from) url.searchParams.set("from", from);
  if (to) url.searchParams.set("to", to);

  return NextResponse.redirect(url);
}
