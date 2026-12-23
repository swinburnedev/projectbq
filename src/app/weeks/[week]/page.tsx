import type { Metadata } from "next";
import { RunTable } from "@/components/run-table";
import { SiteNav } from "@/components/site-nav";
import { WeekSummary } from "@/components/week-summary";
import { type Day, formatDay } from "@/lib/format";
import { weeks, weekTotals } from "@/lib/progress";

export const dynamicParams = false;

export function generateStaticParams() {
  return weeks.map((week) => ({ week }));
}

export async function generateMetadata({ params }: PageProps<"/weeks/[week]">): Promise<Metadata> {
  const { week } = await params;
  return { title: `Week of ${formatDay(week as Day, { day: "numeric", month: "long", year: "numeric" })}` };
}

export default async function WeekPage({ params }: PageProps<"/weeks/[week]">) {
  const monday = (await params).week as Day;
  const { runs } = weekTotals(monday);

  return (
    <>
      <header className="bg-sky-top">
        <SiteNav />
      </header>
      <main>
        <WeekSummary monday={monday} heading="h1" />
        <section className="band bg-accent">
          <div className="wrap">
            <h2 className="mb-6">Runs this week</h2>
            {runs.length ? <RunTable runs={runs} /> : <p>No runs logged this week.</p>}
          </div>
        </section>
      </main>
    </>
  );
}
