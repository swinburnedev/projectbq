import { MarathonChart } from "@/components/marathon-chart";
import { goal } from "@/content/goal";
import type { FinishedRace } from "@/content/types";
import { formatHours, formatMonth, parseTime } from "@/lib/format";
import { bestTimes, isMarathon, standard } from "@/lib/progress";

function distanceName(race: FinishedRace) {
  if (isMarathon(race)) return "Marathon";
  return race.km === 21.1 ? "Half marathon" : `${race.km} km`;
}

export function ProgressSection() {
  const best = bestTimes();
  const marathon = best.find(isMarathon);
  const pastBest =
    marathon && parseTime(marathon.result) < standard && marathon.date < goal.startsFrom ? marathon : undefined;

  return (
    <section className="band bg-accent" id="progress">
      <div className="wrap grid items-start gap-x-14 gap-y-14 md:grid-cols-[1fr_1.15fr]">
        <div className="pb-6">
          <h2>Marathon by marathon</h2>
          <p className="mt-2 text-[15px] text-muted-foreground">
            Finish times so far, and the target for the next one. Further right is faster.
          </p>
          <MarathonChart />
        </div>
        <div>
          <h2>Best times to build on</h2>
          <ul className="mt-4.5">
            {best.map((race) => (
              <li key={race.km} className="grid grid-cols-[132px_1fr] items-center gap-x-6 border-t py-4">
                <strong className="font-display text-[40px] leading-none">{race.result}</strong>
                <div>
                  <h3>{distanceName(race)}</h3>
                  <p className="text-[15px] text-muted-foreground">
                    {race.name}, {formatMonth(race.date)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          {pastBest && (
            <p className="mt-3.5">
              The {pastBest.date.slice(0, 4)} marathon is inside today&apos;s {formatHours(standard)} standard, but
              Boston only accepts recent times. The job is to get back there, and then a little faster.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
