import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "How it's built",
  description: "How Project BQ goes from a running watch to a published page, with Claude writing the code and Andy Swinburne reviewing it.",
};

const steps = [
  ["Run", "Andy goes for a run, and a COROS watch records the distance and time."],
  [
    "Collect",
    "Every Sunday evening, Claude reads the week's runs from COROS on a schedule. It keeps the date, type, distance and time, and drops places, start times and heart rate.",
  ],
  ["Write", "Claude adds the runs and any race result, writes the weekly summary and opens a pull request on GitHub."],
  [
    "Check",
    "GitHub Actions lints, type-checks, tests and builds the site. The tests cover the content too, so a run with an impossible date or an extra field fails.",
  ],
  ["Review", "Andy reads the pull request and merges it. Claude never merges its own work."],
  ["Publish", "GitHub Actions uploads the finished pages to Amazon S3, and CloudFront serves them."],
];

const decisions = [
  [
    "Plain files, no server",
    "The site changes about once a week, so every page is built in advance. There is no server or database to run, patch or pay for.",
  ],
  [
    "One source for every number",
    "Runs, races and the goal are typed files in the repository. The headline, charts, course position and weekly totals are all calculated from them, so they can't disagree.",
  ],
  [
    "No stored AWS keys",
    "GitHub signs in to AWS with a short-lived token that only works for this repository's main branch. The AWS setup is code as well, and is reviewed like everything else.",
  ],
  [
    "Drawn in code",
    "The course illustration and the charts are SVG written for this site, with no chart library. They follow your light or dark setting, and the course is redrawn for smaller screens.",
  ],
];

const stack = [
  ["Site", "Next.js static export, React, TypeScript"],
  ["Design", "Tailwind CSS, shadcn/ui-style components"],
  ["Content", "TypeScript data files, MDX weekly summaries"],
  ["Quality", "Vitest, ESLint, GitHub Actions"],
  ["Hosting", "Amazon S3, CloudFront, CloudFormation"],
  ["Data", "COROS, read by Claude"],
];

export default function HowItsBuilt() {
  return (
    <>
      <header className="bg-sky-top">
        <SiteNav />
      </header>
      <main>
        <section className="band">
          <div className="wrap">
            <h1>How it&apos;s built</h1>
            <p className="mt-4 max-w-[62ch] text-xl">
              Project BQ is a running log, and an experiment in building and running a site with Claude, Anthropic&apos;s
              AI model.
            </p>
            <div className="mt-9 grid gap-x-14 gap-y-7 md:grid-cols-2">
              <div>
                <h2 className="text-2xl">Andy runs, decides and reviews</h2>
                <p className="mt-1.5 max-w-[62ch]">
                  Andy Swinburne is a contract senior frontend engineer with 15 years&apos; experience, and the one doing
                  the marathons. Andy chose the goal, the stack, the hosting and what the site shares, and reviews every
                  change. There is more of Andy&apos;s work at{" "}
                  <a href="https://www.swinburne.dev/" className="text-primary underline">
                    swinburne.dev
                  </a>
                  .
                </p>
              </div>
              <div>
                <h2 className="text-2xl">Claude designs, builds and writes</h2>
                <p className="mt-1.5 max-w-[62ch]">
                  Claude drew up the design, wrote the code, the tests and the AWS setup, and writes each weekly summary.
                  All of it arrives as pull requests, the same way a colleague&apos;s work would. You can read them, and
                  the code, on{" "}
                  <a href="https://github.com/swinburnedev/projectbq" className="text-primary underline">
                    GitHub
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="band bg-accent">
          <div className="wrap">
            <h2>From a run to this site</h2>
            <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[2.25rem_1fr] items-baseline">
                  <span aria-hidden className="font-display text-4xl leading-none font-bold text-primary">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p className="mt-1.5">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band">
          <div className="wrap grid gap-x-14 gap-y-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2>Choices behind it</h2>
              <dl className="mt-6 grid gap-6">
                {decisions.map(([title, text]) => (
                  <div key={title}>
                    <dt className="font-display text-2xl leading-tight font-bold">{title}</dt>
                    <dd className="mt-1.5 max-w-[62ch]">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2>The stack</h2>
              <dl className="mt-6 border-t">
                {stack.map(([part, tools]) => (
                  <div key={part} className="grid grid-cols-[5.5rem_1fr] gap-x-4 border-b py-3">
                    <dt className="text-muted-foreground">{part}</dt>
                    <dd className="font-medium">{tools}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
