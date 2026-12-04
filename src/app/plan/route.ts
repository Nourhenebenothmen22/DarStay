import { NextResponse } from "next/server";
import { matchStay, parsePartySize } from "@/lib/plan-stay";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const where = searchParams.get("where") ?? searchParams.get("region") ?? "all";
  const guests = parsePartySize(searchParams.get("guests") ?? searchParams.get("party") ?? "2");
  const month = searchParams.get("month") ?? searchParams.get("from") ?? "June";

  const slug = matchStay(where, guests, month);
  const destination = slug ? `/stays/${slug}` : "/#collection";

  const url = new URL(destination, request.url);
  if (where && where !== "all") url.searchParams.set("where", where);
  if (guests > 0) url.searchParams.set("guests", String(guests));
  if (searchParams.get("from")) url.searchParams.set("from", searchParams.get("from")!);
  if (searchParams.get("to")) url.searchParams.set("to", searchParams.get("to")!);
  if (!searchParams.get("from") && month) url.searchParams.set("month", month);

  return NextResponse.redirect(url);
}
