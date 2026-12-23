import { formatHours, formatMonth, formatTime, parseTime } from "@/lib/format";
import { isMarathon, marathons, shortName, standard, upcoming } from "@/lib/progress";
import { cn } from "@/lib/utils";

const TICK = 15 * 60;

/** One row per marathon, faster to the right, against the qualifying standard. */
export function MarathonChart() {
  const rows = [
    ...marathons.map((race) => ({ race, seconds: parseTime(race.result), done: true })),
    ...upcoming.flatMap((race) =>
      isMarathon(race) && race.target ? [{ race, seconds: parseTime(race.target), done: false }] : [],
    ),
  ];
  const times = [...rows.map((r) => r.seconds), standard];
  const slowest = Math.max(...times) + 5 * 60;
  const fastest = Math.min(...times) - 14 * 60;
  const at = (seconds: number) => ((slowest - seconds) / (slowest - fastest)) * 100;
  const ticks: number[] = [];
  for (let t = Math.ceil(fastest / TICK) * TICK; t <= slowest; t += TICK) if (t !== standard) ticks.push(t);

  return (
    <figure className="mt-9">
      <div className="relative">
        <div className="absolute inset-y-0 right-0 left-24 sm:left-32" aria-hidden="true">
          {ticks.map((t) => (
            <div key={t} className="absolute inset-y-0 border-l" style={{ left: `${at(t)}%` }}>
              <span className="absolute top-full mt-1 -translate-x-1/2 text-sm text-muted-foreground">
                {formatHours(t)}
              </span>
            </div>
          ))}
          <div
            className="absolute inset-y-0 border-l-2 border-dashed border-muted-foreground"
            style={{ left: `${at(standard)}%` }}
          >
            <span className="absolute bottom-full mb-1 -translate-x-1/2 text-sm font-semibold whitespace-nowrap">
              Standard {formatHours(standard)}
            </span>
          </div>
        </div>
        <ol>
          {rows.map(({ race, seconds, done }) => {
            const labelLeft = seconds >= standard && at(seconds) > 38;
            return (
              <li key={race.date} className="grid h-12 grid-cols-[6rem_1fr] items-center sm:grid-cols-[8rem_1fr]">
                <div className="text-sm leading-tight">
                  <span className="block font-semibold">{shortName(race)}</span>
                  <span className="text-muted-foreground">{formatMonth(race.date).replace(/^(\w{3})\w*/, "$1")}</span>
                </div>
                <div className="relative h-full">
                  <span
                    className={cn(
                      "absolute top-1/2 size-3 -translate-1/2 rounded-full border-2 border-primary",
                      done ? "bg-primary" : "bg-accent",
                    )}
                    style={{ left: `${at(seconds)}%` }}
                  />
                  <span
                    className={cn(
                      "absolute top-1/2 -translate-y-1/2 bg-accent px-0.5 text-sm leading-none font-semibold whitespace-nowrap",
                      labelLeft ? "mr-2.5" : "ml-2.5",
                    )}
                    style={labelLeft ? { right: `${100 - at(seconds)}%` } : { left: `${at(seconds)}%` }}
                  >
                    {done ? formatTime(seconds) : `Target ${formatHours(seconds)}`}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="sr-only">Marathon finish times and the next target, oldest first.</figcaption>
    </figure>
  );
}
