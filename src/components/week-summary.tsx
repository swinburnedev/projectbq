import Link from "next/link";
import { DistanceChart } from "@/components/distance-chart";
import { Stat } from "@/components/stat";
import { Button } from "@/components/ui/button";
import { addDays, type Day, formatDay, formatHours, formatKm } from "@/lib/format";
import { weeks, weekTotals } from "@/lib/progress";
import { getWeekNote } from "@/lib/week-notes";

function WeekLink({ week, children }: { week?: Day; children: React.ReactNode }) {
  if (!week) {
    return (
      <Button variant="outline" disabled>
        {children}
      </Button>
    );
  }
  return (
    <Button variant="outline" asChild>
      <Link href={`/weeks/${week}`}>{children}</Link>
    </Button>
  );
}

export async function WeekSummary({ monday, heading: Heading = "h2" }: { monday: Day; heading?: "h1" | "h2" }) {
  const week = weekTotals(monday);
  const before = weekTotals(addDays(monday, -7));
  const note = await getWeekNote(monday);
  const i = weeks.indexOf(monday);
  const change = week.km - before.km;
  const last = weeks[weeks.length - 1];
  const chartEnd = [addDays(monday, 7 * 3), last].sort()[0] as Day;

  return (
    <section className="band" id="week">
      <div className="wrap">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <Heading>
            Week of {formatDay(monday)} to {formatDay(addDays(monday, 6))}
          </Heading>
          <div className="flex gap-2.5">
            <WeekLink week={weeks[i - 1]}>Earlier week</WeekLink>
            <WeekLink week={weeks[i + 1]}>Later week</WeekLink>
          </div>
        </div>
        <div className="grid items-start gap-x-14 gap-y-8 md:grid-cols-[1fr_1.15fr]">
          <div>
            <div className="mb-5 flex flex-wrap gap-x-8 gap-y-4">
              <Stat
                value={formatKm(week.km)}
                label={
                  before.runs.length
                    ? `km run, ${formatKm(Math.abs(change))} ${change < 0 ? "down" : "up"} on the week before`
                    : "km run"
                }
              />
              <Stat value={week.runs.length} label={week.runs.length === 1 ? "run" : "runs"} />
              <Stat value={formatKm(week.longest)} label="km longest run" />
              <Stat value={formatHours(week.seconds)} label="hours on feet" />
            </div>
            {note ? <note.Body /> : <p>No written summary for this week.</p>}
            {note?.focus && <p className="mt-3.5 text-[15px] text-muted-foreground">Next: {note.focus}</p>}
          </div>
          <DistanceChart until={chartEnd} selected={monday} />
        </div>
      </div>
    </section>
  );
}
