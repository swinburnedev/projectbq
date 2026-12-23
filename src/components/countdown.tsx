"use client";

import { useSyncExternalStore } from "react";
import { Badge } from "@/components/ui/badge";
import { type Day, daysBetween } from "@/lib/format";

const subscribe = () => () => {};

function today(): Day {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}` as Day;
}

/** Counted in the browser, because the page itself is only built once a week. */
export function Countdown({ date, highlight }: { date: Day; highlight?: boolean }) {
  const now = useSyncExternalStore(subscribe, today, () => null);
  if (!now) return null;

  const days = daysBetween(now, date);
  if (days < 0) return <span className="text-[15px] text-muted-foreground">Result to follow</span>;
  const text = days === 0 ? "Today" : `${days} ${days === 1 ? "day" : "days"} to go`;
  return highlight ? <Badge>{text}</Badge> : <span className="text-[15px] text-muted-foreground">{text}</span>;
}
