import { Hero } from "@/components/hero";
import { ProgressSection } from "@/components/progress-section";
import { RacesSection } from "@/components/races-section";
import { SixStars } from "@/components/six-stars";
import { TrainingLog } from "@/components/training-log";
import { WeekSummary } from "@/components/week-summary";
import { runs } from "@/content/runs";
import { weeks } from "@/lib/progress";
import { writtenWeeks } from "@/lib/week-notes";

export default function Home() {
  const week = writtenWeeks.at(-1) ?? weeks.at(-1);

  return (
    <>
      <Hero />
      <main>
        {week && <WeekSummary monday={week} />}
        <ProgressSection />
        <SixStars />
        <RacesSection />
        <TrainingLog runs={runs} />
      </main>
    </>
  );
}
