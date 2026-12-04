import { stays } from "@/content/stays";
import type { Stay } from "@/types/stay";

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

export type Month = (typeof MONTHS)[number];

const monthIndex = (month: string): number =>
  MONTHS.findIndex((m) => m.toLowerCase() === month.toLowerCase());

export function parseSeasonRange(season: string): { start: number; end: number } | null {
  const parts = season.split(" to ").map((p) => p.trim());
  if (parts.length !== 2) return null;
  const start = monthIndex(parts[0]);
  const end = monthIndex(parts[1]);
  if (start < 0 || end < 0) return null;
  return { start, end };
}

export function seasonIncludesMonth(season: string, month: string): boolean {
  const range = parseSeasonRange(season);
  const target = monthIndex(month);
  if (!range || target < 0) return true;
  const { start, end } = range;
  return start <= end ? target >= start && target <= end : target >= start || target <= end;
}

export function isMonthInSeason(monthIndexValue: number, season: string): boolean {
  const range = parseSeasonRange(season);
  if (!range) return false;
  const { start, end } = range;
  return start <= end
    ? monthIndexValue >= start && monthIndexValue <= end
    : monthIndexValue >= start || monthIndexValue <= end;
}

function monthsInRange(from: string | undefined, to: string | undefined): string[] {
  if (!from) return [];
  const start = new Date(from + "T00:00:00");
  const end = new Date((to || from) + "T00:00:00");
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return [];
  const out: string[] = [];
  const cursor = new Date(start.getFullYear(), start.getMonth(), 1);
  const last = new Date(end.getFullYear(), end.getMonth(), 1);
  for (let i = 0; i < 12 && cursor <= last; i++) {
    out.push(MONTHS[cursor.getMonth()]);
    cursor.setMonth(cursor.getMonth() + 1);
  }
  return out;
}

export function seasonOverlapsDates(season: string, from?: string, to?: string): boolean {
  const months = monthsInRange(from, to);
  if (months.length === 0) return false;
  return months.some((m) => seasonIncludesMonth(season, m));
}

export type StayMatch = { stay: Stay; reason: string; fits: boolean };

export type SearchParams = { where?: string; guests?: number; from?: string; to?: string };

export function rankStays(params: SearchParams): { matches: StayMatch[]; others: StayMatch[] } {
  const where = params.where && params.where !== "all" ? params.where : undefined;
  const guests = params.guests && params.guests > 0 ? params.guests : undefined;
  const hasDates = Boolean(params.from);

  const scored = stays.map((stay) => {
    const regionMatch = !where || stay.region === where;
    const sleepsFit = !guests || stay.sleeps >= guests;
    const surplus = guests ? Math.max(0, stay.sleeps - guests) : 0;
    const seasonMatch = hasDates ? seasonOverlapsDates(stay.season, params.from, params.to) : false;
    const fits = regionMatch && sleepsFit;

    const reasons: string[] = [];
    if (guests) reasons.push(`Sleeps ${stay.sleeps} for your party of ${guests}`);
    if (where && regionMatch) reasons.push(stay.region);
    if (hasDates && seasonMatch) reasons.push("In season for your dates");
    if (reasons.length === 0) reasons.push(`${stay.region} · Sleeps ${stay.sleeps}`);

    return { stay, reason: reasons.join(" · "), fits, regionMatch, sleepsFit, surplus, seasonMatch };
  });

  const ranked = [...scored].sort((a, b) => {
    const aRegion = a.regionMatch ? 0 : 1;
    const bRegion = b.regionMatch ? 0 : 1;
    if (aRegion !== bRegion) return aRegion - bRegion;
    const aFit = a.sleepsFit ? 0 : 1;
    const bFit = b.sleepsFit ? 0 : 1;
    if (aFit !== bFit) return aFit - bFit;
    if (a.surplus !== b.surplus) return a.surplus - b.surplus;
    const aSeason = a.seasonMatch ? 0 : 1;
    const bSeason = b.seasonMatch ? 0 : 1;
    if (aSeason !== bSeason) return aSeason - bSeason;
    return 0;
  });

  const matches = ranked.filter((r) => r.fits).map(({ stay, reason, fits }) => ({ stay, reason, fits }));
  const others = ranked.filter((r) => !r.fits).map(({ stay, reason, fits }) => ({ stay, reason, fits }));
  return { matches, others };
}

export function getRegions(): string[] {
  return [...new Set(stays.map((stay) => stay.region))];
}

export function getMaxSleeps(): number {
  return Math.max(...stays.map((s) => s.sleeps));
}

export function getPartySizeOptions(): { value: string; label: string; size: number }[] {
  const maxSleeps = getMaxSleeps();
  const options: { value: string; label: string; size: number }[] = [];
  for (let n = 2; n <= maxSleeps; n += 2) {
    const start = n - 1;
    const isLast = n >= maxSleeps;
    options.push(
      isLast
        ? { value: `${start}+`, label: `${start}+ guests`, size: start }
        : { value: `${start}-${n}`, label: `${start}\u2013${n} guests`, size: n },
    );
  }
  return options;
}

export function parsePartySize(value: string | null | undefined): number {
  if (!value) return 2;
  const plus = value.match(/^(\d+)\+$/);
  if (plus) return Number(plus[1]);
  const range = value.match(/^(\d+)-(\d+)$/);
  if (range) return Number(range[2]);
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 2;
}

function monthsFromSeason(season: string): Month[] {
  const parts = season.split(" to ").map((p) => p.trim());
  if (parts.length !== 2) return [];
  const start = monthIndex(parts[0]);
  const end = monthIndex(parts[1]);
  if (start < 0 || end < 0) return [];
  const out: Month[] = [];
  let i = start;
  for (let guard = 0; guard < 12; guard++) {
    out.push(MONTHS[i]);
    if (i === end) break;
    i = (i + 1) % 12;
  }
  return out;
}

export function getMonths(): Month[] {
  const seen = new Set<Month>();
  for (const stay of stays) {
    for (const month of monthsFromSeason(stay.season)) seen.add(month);
  }
  return MONTHS.filter((month) => seen.has(month));
}

export function matchStay(region: string, partySize: number, month: string): string | null {
  const candidates = region && region !== "all"
    ? stays.filter((stay) => stay.region === region)
    : [...stays];

  if (candidates.length === 0) return null;

  const ranked = [...candidates].sort((a, b) => {
    const aFits = a.sleeps >= partySize ? 0 : 1;
    const bFits = b.sleeps >= partySize ? 0 : 1;
    if (aFits !== bFits) return aFits - bFits;
    const aSurplus = Math.max(0, a.sleeps - partySize);
    const bSurplus = Math.max(0, b.sleeps - partySize);
    if (aSurplus !== bSurplus) return aSurplus - bSurplus;
    const aSeason = seasonIncludesMonth(a.season, month) ? 0 : 1;
    const bSeason = seasonIncludesMonth(b.season, month) ? 0 : 1;
    if (aSeason !== bSeason) return aSeason - bSeason;
    return 0;
  });

  return ranked[0]?.slug ?? null;
}
