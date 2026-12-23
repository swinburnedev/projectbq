import { describe, expect, it } from "vitest";
import { addDays, daysBetween, formatHours, formatTime, parseTime, weekOf } from "./format";

describe("times", () => {
  it("reads and writes both formats", () => {
    expect(parseTime("38:26")).toBe(2306);
    expect(parseTime("3:34:29")).toBe(12869);
    expect(formatTime(2306)).toBe("38:26");
    expect(formatTime(12869)).toBe("3:34:29");
    expect(formatHours(11700)).toBe("3:15");
  });

  it.each(["38", "38:6", "1:75:00", "1:20:99", "fast"])("rejects %s", (time) => {
    expect(() => parseTime(time)).toThrow();
  });
});

describe("days", () => {
  it("finds the Monday of a week, across a year end", () => {
    expect(weekOf("2026-12-21")).toBe("2026-12-21");
    expect(weekOf("2026-12-27")).toBe("2026-12-21");
    expect(weekOf("2027-01-01")).toBe("2026-12-28");
  });

  it("is not shifted by clock changes", () => {
    expect(addDays("2027-03-27", 2)).toBe("2027-03-29");
    expect(daysBetween("2027-03-27", "2027-03-29")).toBe(2);
  });
});
