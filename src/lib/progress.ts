import { goal, majorCities } from "@/content/goal";
import { races } from "@/content/races";
import { runs } from "@/content/runs";
import type { FinishedRace, MajorCity, Race, Run } from "@/content/types";
import { addDays, type Day, parseTime, weekOf } from "./format";

export const MARATHON_KM = 42.195;

export const standard = parseTime(goal.standard);
export const safeTime = standard - parseTime(goal.margin);

const byDate = (a: { date: Day }, b: { date: Day }) => a.date.localeCompare(b.date);

/** Ultras are left out, because their times say nothing about the marathon standard. */
export const isMarathon = (race: Race) => race.km > 42 && race.km < 43;
export const shortName = (race: Race) => race.name.replace(/( City)? Marathon$/, "");

export const finished = races.filter((r): r is FinishedRace => Boolean(r.result)).sort(byDate);
export const upcoming = races.filter((r) => !r.result).sort(byDate);
export const marathons = finished.filter(isMarathon);

/** Share of the gap between the starting marathon and the standard that a time closes, 0 to 1. */
export function gapClosed(start: number, time: number, target = standard): number {
  if (start <= target) return 1;
  return Math.min(1, Math.max(0, (start - time) / (start - target)));
}

const counted = marathons.filter((r) => r.date >= goal.startsFrom);
const first = counted[0];
const latest = counted.at(-1);
const next = upcoming.find((r) => isMarathon(r) && r.target);

export const progress = {
  /** The marathon the journey is measured from. */
  start: first,
  latest,
  /** Seconds still to find. Zero or less means the standard has been met. */
  gap: latest ? parseTime(latest.result) - standard : undefined,
  km: first && latest ? gapClosed(parseTime(first.result), parseTime(latest.result)) * MARATHON_KM : 0,
  next:
    first && next?.target
      ? {
          race: next,
          target: next.target,
          km: gapClosed(parseTime(first.result), parseTime(next.target)) * MARATHON_KM,
        }
      : undefined,
};

/** Fastest result at each distance, longest distance first. */
export function bestTimes(results: FinishedRace[] = finished): FinishedRace[] {
  const best = new Map<number, FinishedRace>();
  for (const race of results) {
    const current = best.get(race.km);
    if (!current || parseTime(race.result) < parseTime(current.result)) best.set(race.km, race);
  }
  return [...best.values()].sort((a, b) => b.km - a.km);
}

export const majorResults = marathons.filter((r) => r.major);

export const majors = majorCities.map((city: MajorCity) => ({
  city,
  /** Fastest first. */
  results: majorResults
    .filter((r) => r.major === city)
    .sort((a, b) => parseTime(a.result) - parseTime(b.result)),
}));

export type WeekTotals = {
  monday: Day;
  runs: Run[];
  km: number;
  longest: number;
  seconds: number;
};

export function weekTotals(monday: Day, all: Run[] = runs): WeekTotals {
  const end = addDays(monday, 7);
  const inWeek = all.filter((r) => r.date >= monday && r.date < end);
  return {
    monday,
    runs: inWeek,
    km: inWeek.reduce((sum, r) => sum + r.km, 0),
    longest: Math.max(0, ...inWeek.map((r) => r.km)),
    seconds: inWeek.reduce((sum, r) => sum + parseTime(r.time), 0),
  };
}

/** Every Monday from the first logged run to the last, oldest first. */
export const weeks: Day[] = (() => {
  const days = runs.map((r) => r.date).sort();
  const last = days.at(-1);
  const list: Day[] = [];
  if (!last) return list;
  for (let monday = weekOf(days[0]); monday <= last; monday = addDays(monday, 7)) list.push(monday);
  return list;
})();
