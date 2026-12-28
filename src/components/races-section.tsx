import { Countdown } from "@/components/countdown";
import { cutoffs } from "@/content/goal";
import { formatDay, formatHours, formatKm, parseTime } from "@/lib/format";
import { standard, upcoming } from "@/lib/progress";

const row =
  "grid grid-cols-[92px_1fr] items-start gap-x-6 gap-y-1 border-t py-4 sm:grid-cols-[118px_1fr_auto]";
const when = "font-display text-[34px] leading-none font-bold";
const small = "text-[15px] text-muted-foreground";

function UpcomingRaces() {
  return (
    <div>
      <h2>Race by race</h2>
      <p className="mt-2">Each race sets the starting point for the next.</p>
      <ul className="mt-4.5">
        {upcoming.map((race, i) => (
          <li key={race.date} className={row}>
            <div>
              <p className={when}>{formatDay(race.date)}</p>
              <p className={small}>{race.date.slice(0, 4)}</p>
            </div>
            <div>
              <h3>{race.name}</h3>
              {race.aim && <p>{race.aim}</p>}
              <p className={small}>{formatKm(race.km)} km</p>
            </div>
            <div className="max-sm:col-start-2">
              {race.ballot ? (
                <span className={small}>Ballot pending</span>
              ) : (
                <Countdown date={race.date} highlight={i === 0} />
              )}
            </div>
          </li>
        ))}
        <li className={row}>
          <div>
            <p className={when}>Then</p>
            <p className={small}>no fixed year</p>
          </div>
          <div>
            <h3>Boston qualifying attempt</h3>
            <p>Booked once race results put {formatHours(standard)} within reach.</p>
          </div>
        </li>
      </ul>
    </div>
  );
}

function Cutoffs() {
  const widest = Math.max(...cutoffs.map((c) => parseTime(c.margin)));
  return (
    <div>
      <h2>What it takes to get in</h2>
      <p className="mt-3">
        Running the qualifying standard only earns the right to apply. When too many people apply, the fastest
        relative to their standard get in first.
      </p>
      <h3 className="mt-6">How far under the standard runners needed to be</h3>
      <dl className="mt-4.5 grid grid-cols-[52px_1fr] items-center gap-x-3 gap-y-2.5">
        {cutoffs.map(({ year, margin }) => (
          <div key={year} className="contents">
            <dt className="font-semibold">{year}</dt>
            <dd className="flex items-center gap-2.5">
              <span
                className="h-[22px] rounded-r-sm bg-primary"
                style={{ width: `${(parseTime(margin) / widest) * 78}%` }}
              />
              {margin}
            </dd>
          </div>
        ))}
      </dl>
      <p className={`mt-4 ${small}`}>
        Minutes and seconds, by race year. The 2027 race also drew 1,000 places at random from qualifiers who
        missed the cut. Standards are on the{" "}
        <a className="text-primary underline" href="https://www.baa.org/races/boston-marathon/qualify">
          Boston Athletic Association site
        </a>
        ; cut-offs as reported by{" "}
        <a
          className="text-primary underline"
          href="https://marathonhandbook.com/boston-marathon-2027-cutoff-qualifiers-accepted/"
        >
          Marathon Handbook
        </a>
        .
      </p>
    </div>
  );
}

export function RacesSection() {
  return (
    <section className="band" id="races">
      <div className="wrap grid items-start gap-x-14 gap-y-14 md:grid-cols-[1fr_1.15fr]">
        <UpcomingRaces />
        <Cutoffs />
      </div>
    </section>
  );
}
