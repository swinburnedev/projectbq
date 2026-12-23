import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { ComponentType } from "react";
import type { WeekMeta } from "@/content/types";
import type { Day } from "./format";

/** Weeks with a written summary, oldest first. Files are named after their Monday. */
export const writtenWeeks = readdirSync(join(process.cwd(), "src/content/weeks"))
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => file.replace(/\.mdx$/, "") as Day)
  .sort();

export async function getWeekNote(monday: Day) {
  if (!writtenWeeks.includes(monday)) return undefined;
  const note: { default: ComponentType; meta?: WeekMeta } = await import(
    `@/content/weeks/${monday}.mdx`
  );
  return { Body: note.default, focus: note.meta?.focus };
}
