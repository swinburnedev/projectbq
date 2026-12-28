import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { type Day, parseTime, toDate, weekOf } from "@/lib/format";
import { isMarathon } from "@/lib/progress";
import { goal } from "./goal";
import { races } from "./races";
import { runs } from "./runs";

const isDay = (day: Day) => !Number.isNaN(toDate(day).getTime()) && toDate(day).toISOString().startsWith(day);

describe("runs", () => {
  it("are newest first", () => {
    const dates = runs.map((r) => r.date);
    expect(dates).toEqual(dates.toSorted().reverse());
  });

  it.each(runs)("$date $name is plausible", (run) => {
    expect(isDay(run.date)).toBe(true);
    const pace = parseTime(run.time) / run.km;
    expect(pace).toBeGreaterThan(150);
    expect(pace).toBeLessThan(600);
  });

  it("carry nothing beyond the published fields", () => {
    const fields = new Set(runs.flatMap((run) => Object.keys(run)));
    expect([...fields].sort()).toEqual(["date", "km", "name", "time", "type"]);
  });
});

it.each(races)("$date $name has valid dates and times", (race) => {
  expect(isDay(race.date)).toBe(true);
  for (const time of [race.result, race.target]) if (time) expect(parseTime(time)).toBeGreaterThan(0);
});

it("measures progress from a finished marathon", () => {
  expect(races.some((r) => r.date === goal.startsFrom && r.result && isMarathon(r))).toBe(true);
});

it("names weekly summaries after a Monday", () => {
  const files = readdirSync(new URL("./weeks", import.meta.url));
  for (const file of files) {
    const day = file.replace(/\.mdx$/, "") as Day;
    expect(isDay(day)).toBe(true);
    expect(weekOf(day)).toBe(day);
  }
});
