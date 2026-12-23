import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { addDays, type Day, formatDay, formatKm } from "@/lib/format";
import { weekTotals } from "@/lib/progress";
import { cn } from "@/lib/utils";

const WEEKS = 12;

/** Kilometres in the 12 weeks up to `until`, with the week being read picked out. */
export function DistanceChart({ until, selected }: { until: Day; selected: Day }) {
  const data = Array.from({ length: WEEKS }, (_, i) => weekTotals(addDays(until, (i - WEEKS + 1) * 7)));
  const peak = Math.max(...data.map((w) => w.km));
  const top = Math.max(20, Math.ceil(peak / 20) * 20);

  return (
    <div>
      <h3>Kilometres a week</h3>
      <p className="text-[15px] text-muted-foreground">
        The 12 weeks to {formatDay(addDays(until, 6))}. The week shown here is the darker bar.
      </p>
      <div className="mt-6 grid grid-cols-[2rem_1fr]" aria-hidden="true">
        <div className="relative h-44 text-sm text-muted-foreground">
          {[top, top / 2, 0].map((tick) => (
            <span key={tick} className="absolute -translate-y-1/2" style={{ top: `${(1 - tick / top) * 100}%` }}>
              {tick}
            </span>
          ))}
        </div>
        <div className="relative h-44">
          {[0, 50, 100].map((at) => (
            <div key={at} className="absolute inset-x-0 border-t" style={{ top: `${at}%` }} />
          ))}
          <div className="absolute inset-0 grid grid-cols-12">
            {data.map((week) => (
              <div key={week.monday} className="group relative flex items-end justify-center">
                <div
                  className={cn("relative w-[min(24px,70%)] rounded-t-sm bg-primary", week.monday !== selected && "opacity-55")}
                  style={{ height: `${(week.km / top) * 100}%` }}
                />
                <span
                  className={cn(
                    "absolute text-sm font-semibold",
                    week.monday !== selected && week.km !== peak && "opacity-0 group-hover:opacity-100",
                  )}
                  style={{ bottom: `calc(${(week.km / top) * 100}% + 2px)` }}
                >
                  {Math.round(week.km)}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="col-start-2 mt-1.5 grid grid-cols-12 text-sm text-muted-foreground">
          {data.map((week, i) => (
            <span key={week.monday} className="flex justify-center whitespace-nowrap">
              {i % 4 === 0 || i === WEEKS - 1 ? formatDay(week.monday) : ""}
            </span>
          ))}
        </div>
      </div>
      <details className="mt-3">
        <summary className="flex min-h-11 cursor-pointer items-center text-[15px] font-medium">Show as a table</summary>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Week of</TableHead>
              <TableHead>Km</TableHead>
              <TableHead>Runs</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((week) => (
              <TableRow key={week.monday}>
                <TableCell>{formatDay(week.monday)}</TableCell>
                <TableCell>{formatKm(week.km)}</TableCell>
                <TableCell>{week.runs.length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </details>
    </div>
  );
}
