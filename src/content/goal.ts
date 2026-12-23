import type { Day } from "@/lib/format";
import type { MajorCity } from "./types";

export const goal = {
  /** Boston qualifying standard being aimed for. */
  standard: "3:15:00",
  /** How far under the standard runners needed to be for the latest race. */
  margin: "5:17",
  /** The marathon that progress is measured from. */
  startsFrom: "2026-04-12" satisfies Day as Day,
};

/** The six original World Marathon Majors. */
export const majorCities: MajorCity[] = [
  "London",
  "Berlin",
  "Chicago",
  "New York",
  "Tokyo",
  "Boston",
];

/** Time under the standard needed to get in, by race year. */
export const cutoffs = [
  { year: 2024, margin: "5:29" },
  { year: 2025, margin: "6:51" },
  { year: 2026, margin: "4:34" },
  { year: 2027, margin: "5:17" },
];
