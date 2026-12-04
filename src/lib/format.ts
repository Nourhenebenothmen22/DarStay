const DAY_IN_MS = 86_400_000;

export function parseIsoDate(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null;
  }

  const [year, month, day] = value.split("-").map(Number);
  const time = Date.UTC(year, month - 1, day);
  const date = new Date(time);

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return time;
}

export function pluralize(
  count: number,
  singular: string,
  plural = `${singular}s`,
): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

export type DatePlan = Readonly<{
  nights: number;
  label: string;
}>;

export function summarizeDates(
  checkIn: string,
  checkOut: string,
): DatePlan | null {
  const start = parseIsoDate(checkIn);
  const end = parseIsoDate(checkOut);

  if (start === null || end === null || end <= start) {
    return null;
  }

  const nights = Math.round((end - start) / DAY_IN_MS);
  return { nights, label: pluralize(nights, "night") };
}

const SHORT_DATE = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

export function formatShortDate(value: string): string {
  const time = parseIsoDate(value);

  if (time === null) {
    return value;
  }

  return SHORT_DATE.format(time);
}

const NUMERIC_DATE = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

export function formatNumericDate(value: string): string {
  const time = parseIsoDate(value);

  if (time === null) {
    return value;
  }

  return NUMERIC_DATE.format(time);
}
