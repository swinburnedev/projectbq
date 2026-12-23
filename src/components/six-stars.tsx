import { Stat } from "@/components/stat";
import { formatMonth, formatTime, parseTime } from "@/lib/format";
import { majorResults, majors, shortName } from "@/lib/progress";

const WORDS = ["None", "One", "Two", "Three", "Four", "Five", "Six"];

function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 100 96" className="mx-auto mb-2.5 w-full max-w-[104px]" aria-hidden="true">
      <path
        d="M50 5L63.5 34.5L95.7 38.2L71.9 60.2L78.2 92L50 76.1L21.8 92L28.1 60.2L4.3 38.2L36.5 34.5Z"
        fill={filled ? "var(--highlight)" : "none"}
        stroke={filled ? "var(--highlight)" : "#fff"}
        strokeWidth="3"
        strokeLinejoin="round"
        strokeDasharray={filled ? undefined : "7 6"}
      />
    </svg>
  );
}

export function SixStars() {
  const done = majors.filter((m) => m.results.length).length;
  const left = majors.length - done;
  const times = majorResults.map((r) => parseTime(r.result));
  const fastest = majorResults.find((r) => parseTime(r.result) === Math.min(...times));

  return (
    <section className="band bg-ground text-white" id="stars">
      <div className="wrap">
        <h2>
          {left ? `${WORDS[done]} star${done === 1 ? "" : "s"} down, ${WORDS[left].toLowerCase()} to go` : "All six stars"}
        </h2>
        <p className="mt-2 max-w-[66ch]">
          Project BQ is also about finishing the six original World Marathon Majors. Boston is on both lists.
        </p>
        <ul className="mt-7 grid grid-cols-3 gap-x-4 gap-y-6 text-center md:grid-cols-6">
          {majors.map(({ city, results: [best, ...others] }) => (
            <li key={city} className="text-[15px]">
              <Star filled={Boolean(best)} />
              <h3>{city}</h3>
              {best ? (
                <p>
                  {best.result}
                  <br />
                  {formatMonth(best.date)}
                </p>
              ) : (
                <p>{city === "Boston" ? "Needs a qualifying time" : "Still to run"}</p>
              )}
              {others.map((race) => (
                <p key={race.date}>
                  Also {race.result}, {race.date.slice(0, 4)}
                </p>
              ))}
            </li>
          ))}
        </ul>
        {fastest && (
          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/35 pt-6">
            <Stat value={times.length} label="majors finished" />
            <Stat value={fastest.result} label={`fastest major, ${shortName(fastest)} ${fastest.date.slice(0, 4)}`} />
            <Stat
              value={formatTime(times.reduce((sum, t) => sum + t, 0) / times.length)}
              label="average across all majors"
            />
          </div>
        )}
      </div>
    </section>
  );
}
