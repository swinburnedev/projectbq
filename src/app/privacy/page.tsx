import type { Metadata } from "next";
import { AnalyticsChoice } from "@/components/analytics";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Privacy and cookies",
  description: "What Project BQ collects about visitors, and how to change your cookie choice.",
};

const link = "text-primary underline";

export default function Privacy() {
  return (
    <>
      <header className="bg-sky-top">
        <SiteNav />
      </header>
      <main className="band">
        <div className="wrap">
          <div className="grid max-w-[66ch] gap-9">
            <div>
              <h1>Privacy and cookies</h1>
              <p className="mt-4">
                Project BQ is run by Andy Swinburne, who is responsible for the visitor information described here. For
                any question or request about it, use the{" "}
                <a href="https://www.swinburne.dev/contact" className={link}>
                  contact page at swinburne.dev
                </a>
                .
              </p>
            </div>

            <section>
              <h2>Analytics</h2>
              <p className="mt-3">
                If you accept, Google Analytics records the pages you read, how you arrived, your type of device and
                browser, and your approximate location. It is used to see what people find useful. It is not used for
                advertising.
              </p>
              <p className="mt-3">
                It sets two cookies, <code>_ga</code> and one starting <code>_ga_</code>, which last up to a year after
                your latest visit and tell a returning browser from a new one. If you reject, nothing is sent to Google
                and neither cookie is set.
              </p>
              <AnalyticsChoice />
            </section>

            <section>
              <h2>Where it goes</h2>
              <p className="mt-3">
                Google processes the analytics data for this site, and may do so outside the UK, including in the United
                States. Individual visit records are deleted after two months. Google explains{" "}
                <a href="https://policies.google.com/technologies/partner-sites" className={link}>
                  how it uses information from sites like this one
                </a>
                .
              </p>
              <p className="mt-3">
                The pages are served by Amazon Web Services, which handles your IP address in order to send them to you.
                This site keeps no access logs.
              </p>
            </section>

            <section>
              <h2>Your choice and your rights</h2>
              <p className="mt-3">
                Your answer to the cookie question is saved in your browser, so you aren&apos;t asked on every page.
                Analytics relies on your consent, and you can withdraw it here at any time. You can also ask for a copy
                of your information, or for it to be deleted, and complain to the{" "}
                <a href="https://ico.org.uk/make-a-complaint/" className={link}>
                  Information Commissioner&apos;s Office
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
