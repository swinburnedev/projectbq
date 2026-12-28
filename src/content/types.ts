import type { Day } from "@/lib/format";

/**
 * Everything here is published. Keep it to distance, time, pace and results:
 * no places, start times, heart rate or other health data.
 */
export type Run = {
  date: Day;
  type: "Easy" | "Long" | "Workout" | "Race";
  km: number;
  time: string;
  name: string;
};

export type MajorCity = "London" | "Berlin" | "Chicago" | "New York" | "Tokyo" | "Boston";

export type Race = {
  name: string;
  date: Day;
  km: number;
  major?: MajorCity;
  /** Finish time. A race without one is still to come. */
  result?: string;
  target?: string;
  /** Waiting on a ballot, so there is no confirmed place yet. */
  ballot?: boolean;
  aim?: string;
};

export type FinishedRace = Race & { result: string };

export type WeekMeta = { focus?: string };
