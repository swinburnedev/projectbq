import { describe, expect, it } from "vitest";
import type { Run } from "@/content/types";
import { bestTimes, gapClosed, isMarathon, weekTotals } from "./progress";

describe("gapClosed", () => {
  it("runs from the starting marathon to the standard", () => {
    expect(gapClosed(13000, 13000, 12000)).toBe(0);
    expect(gapClosed(13000, 12750, 12000)).toBe(0.25);
    expect(gapClosed(13000, 12000, 12000)).toBe(1);
  });

  it("stays on the course for slower and faster results", () => {
    expect(gapClosed(13000, 14000, 12000)).toBe(0);
    expect(gapClosed(13000, 11000, 12000)).toBe(1);
  });
});

it("counts a marathon but not a half or an ultra", () => {
  const counts = (km: number) => isMarathon({ name: "A", date: "2020-01-01", km });
  expect([21.1, 42.2, 58.1].map(counts)).toEqual([false, true, false]);
});

it("keeps the fastest result at each distance", () => {
  const best = bestTimes([
    { name: "A", date: "2020-01-01", km: 5, result: "21:00" },
    { name: "B", date: "2021-01-01", km: 5, result: "20:00" },
    { name: "C", date: "2022-01-01", km: 42.2, result: "3:30:00" },
  ]);
  expect(best.map((r) => r.name)).toEqual(["C", "B"]);
});

it("totals Monday to Sunday only", () => {
  const run = (date: Run["date"], km: number): Run => ({ date, km, time: "30:00", type: "Easy", name: "Run" });
  const week = weekTotals("2026-12-14", [
    run("2026-12-13", 1),
    run("2026-12-14", 5),
    run("2026-12-20", 7),
    run("2026-12-21", 1),
  ]);
  expect(week).toMatchObject({ km: 12, longest: 7, seconds: 3600 });
});
