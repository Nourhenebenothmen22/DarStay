import { stays } from "@/content/stays";

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

export type Month = (typeof MONTHS)[number];

const monthIndex = (month: string): number =>
  MONTHS.findIndex((m) => m.toLowerCase() === month.toLowerCase());

export function seasonIncludesMonth(season: string, month: string): boolean {
  const parts = season.split(" to ").map((p) => p.trim());
  if (parts.length !== 2) return true;
  const start = monthIndex(parts[0]);
  const end = monthIndex(parts[1]);
  const target = monthIndex(month);
  if (start < 0 || end < 0 || target < 0) return true;
  return start <= end ? target >= start && target <= end : target >= start || target <= end;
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
