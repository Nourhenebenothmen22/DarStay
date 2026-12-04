import { NextResponse } from "next/server";
import { matchStay, parsePartySize } from "@/lib/plan-stay";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const region = searchParams.get("region") ?? "all";
  const party = parsePartySize(searchParams.get("party") ?? "2");
  const month = searchParams.get("month") ?? "June";
  const slug = matchStay(region, party, month);
  const destination = slug ? `/stays/${slug}` : "/#collection";
  return NextResponse.redirect(new URL(destination, request.url));
}
