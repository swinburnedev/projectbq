import { Course } from "@/components/course";
import { SiteNav } from "@/components/site-nav";
import { Stat } from "@/components/stat";
import { formatDay, formatHours, formatMonth, formatTime, parseTime } from "@/lib/format";
import { progress, safeTime, shortName, standard } from "@/lib/progress";

/** Rounded up, so the gap never reads as smaller than it is. */
function minutes(seconds: number) {
  const count = Math.ceil(seconds / 60);
  return `${count} minute${count === 1 ? "" : "s"}`;
}

function headline(gap: number | undefined) {
  if (gap === undefined) return "On the road to Boston";
  if (gap <= 0) return "A Boston qualifying time";
  return `${minutes(gap)} from a Boston qualifier`;
}

/** Where Andy is now, then where the next target would lead. One paragraph each. */
function position(): string[] {
  const { start, km, next } = progress;
  if (!start) return ["Andy moves along the Boston course as marathon results close the gap to the standard."];
  const now =
    km > 0
      ? `If this journey were the Boston course, Andy would be ${km.toFixed(1)} km in.`
      : `Project BQ began at the ${start.date.slice(0, 4)} ${start.name}, which Andy ran in ${start.result}. That's about ${minutes(parseTime(start.result) - standard)} outside the ${formatHours(standard)} Boston qualifying (BQ) time Andy is chasing.`;
  if (!next || next.km <= km) return [now];
  const target = formatHours(parseTime(next.target));
  const month = formatDay(next.race.date, { month: "long" });
  return [
    now,
    `Running ${target} at ${shortName(next.race)} in ${month} would take Andy to ${next.km.toFixed(1)} km on the road to Boston.`,
  ];
}

export function Hero() {
  const { latest, gap, km, next } = progress;
  const flag =
    next && next.km > km
      ? { km: next.km, label: `${shortName(next.race)} ${formatHours(parseTime(next.target))}` }
      : undefined;

  return (
    <>
      <header className="bg-linear-to-b from-sky-top to-sky-bottom">
        <SiteNav />
        <div className="wrap grid items-end gap-x-12 gap-y-3.5 pt-4 pb-2 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="max-w-[12em]">{headline(gap)}</h1>
            <p className="mt-2.5 max-w-[66ch] text-balance">
              Andy Swinburne is working towards a qualifying time race by race, starting with the Manchester Marathon,
              in whichever year the training gets there.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 sm:gap-x-8">
            {latest && (
              <Stat
                className="text-3xl sm:text-4xl"
                value={formatTime(parseTime(latest.result))}
                label={`${latest.name}, ${formatMonth(latest.date)}`}
              />
            )}
            <Stat className="text-3xl sm:text-4xl" value={formatHours(standard)} label="qualifying standard" />
            <Stat className="text-3xl sm:text-4xl" value={formatTime(safeTime)} label="time likely to get in" />
          </div>
        </div>
        <Course km={km} flag={flag} />
      </header>
      <div className="bg-ground pt-1 pb-6 text-white">
        <div className="wrap">
          {position().map((text) => (
            <p key={text} className="mt-1.5 text-balance first:mt-0">
              {text}
            </p>
          ))}
          <p className="mt-1.5 text-sm text-balance">
            Position shows how much of the gap between the starting marathon and the standard has closed. Course
            profile is approximate.
          </p>
        </div>
      </div>
    </>
  );
}
