import type { Metadata } from "next";
import Link from "next/link";
import { Analytics } from "@/components/analytics";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Project BQ", template: "%s | Project BQ" },
  description:
    "Andy Swinburne's race-by-race attempt to qualify for the Boston Marathon and finish the six original marathon majors.",
  authors: [{ name: "Andy Swinburne", url: "https://www.swinburne.dev/" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB">
      <body>
        {children}
        <footer className="bg-ground-deep py-[clamp(2.25rem,5vw,4.25rem)] text-white">
          <div className="wrap grid gap-8 md:grid-cols-2 md:gap-14">
            <div>
              <h2>Follow along</h2>
              <p className="mt-2.5">
                A new summary goes up each week, with runs taken from a COROS watch. Project BQ is also on Instagram as{" "}
                <a href="https://www.instagram.com/project.bq/" className="underline">
                  @project.bq
                </a>
                .
              </p>
              <p className="mt-2.5">
                <Link href="/" className="underline">
                  Back to the start
                </Link>
              </p>
            </div>
            <p className="text-[15px]">
              A personal project by{" "}
              <a href="https://www.swinburne.dev/" className="underline">
                Andy Swinburne
              </a>
              . Not connected with or endorsed by the Boston Athletic Association or the
              Boston Marathon.{" "}
              <Link href="/privacy" className="underline">
                Privacy and cookies
              </Link>
            </p>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
