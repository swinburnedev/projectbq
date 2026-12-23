/** Calendar days are "yyyy-mm-dd" strings, handled in UTC so no time zone can shift them. */
export type Day = `${number}-${number}-${number}`;

const DAY_MS = 86_400_000;

export const toDate = (day: Day) => new Date(`${day}T00:00:00Z`);

export const addDays = (day: Day, days: number) =>
  new Date(toDate(day).getTime() + days * DAY_MS).toISOString().slice(0, 10) as Day;

export const daysBetween = (from: Day, to: Day) =>
  Math.round((toDate(to).getTime() - toDate(from).getTime()) / DAY_MS);

/** The Monday of the week a day falls in. */
export const weekOf = (day: Day) => addDays(day, -((toDate(day).getUTCDay() + 6) % 7));

export const formatDay = (
  day: Day,
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" },
) => toDate(day).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });

export const formatMonth = (day: Day) => formatDay(day, { month: "long", year: "numeric" });

/** "3:34:29" or "38:26" to seconds. */
export function parseTime(time: string): number {
  if (!/^(\d+:[0-5]\d|\d+):[0-5]\d$/.test(time)) throw new Error(`Invalid time: ${time}`);
  return time.split(":").reduce((total, part) => total * 60 + Number(part), 0);
}

/** Seconds to "3:34:29" or "38:26". */
export function formatTime(seconds: number): string {
  const total = Math.round(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

/** Seconds to hours and minutes, "3:15". */
export function formatHours(seconds: number): string {
  const minutes = Math.round(seconds / 60);
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
}

export const formatKm = (km: number) => km.toFixed(1);
