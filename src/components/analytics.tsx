"use client";

import Link from "next/link";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { readConsent, saveConsent, subscribeToConsent } from "@/lib/consent";

// Without an ID there is no analytics and no question to ask
const id = process.env.NEXT_PUBLIC_GA_ID;

/** "unknown" while the page is static HTML, and null when the visitor hasn't chosen. */
function useConsent() {
  return useSyncExternalStore(subscribeToConsent, readConsent, () => "unknown" as const);
}

function withdraw() {
  saveConsent("denied");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (name.startsWith("_ga")) document.cookie = `${name}=; path=/; domain=${location.hostname}; max-age=0`;
  }
  // The script can't be unloaded, so start the page again without it
  location.reload();
}

/** Asks first, and only contacts Google once the visitor accepts. */
export function Analytics() {
  const consent = useConsent();
  if (!id) return null;

  if (consent === "granted") {
    return (
      <>
        <Script id="ga-config">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}', {
  cookie_domain: location.hostname,
  cookie_expires: 31536000,
  allow_google_signals: false,
  allow_ad_personalization_signals: false
});`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
      </>
    );
  }

  if (consent !== null) return null;
  return (
    <section aria-label="Cookie choice" className="fixed inset-x-0 bottom-0 z-10 border-t bg-background shadow-lg">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
        <p className="max-w-[66ch]">
          Can Google Analytics count your visit? It shows which pages get read, and sets cookies only if you accept.{" "}
          <Link href="/privacy" className="text-primary underline">
            Privacy and cookies
          </Link>
        </p>
        <div className="flex gap-2.5">
          <Button variant="outline" onClick={() => saveConsent("denied")}>
            Reject
          </Button>
          <Button variant="outline" onClick={() => saveConsent("granted")}>
            Accept
          </Button>
        </div>
      </div>
    </section>
  );
}

/** Lets a visitor change their mind from the privacy page. */
export function AnalyticsChoice() {
  const consent = useConsent();
  if (!id || consent === "unknown" || consent === null) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
      <p role="status">Analytics cookies are {consent === "granted" ? "on" : "off"} in this browser.</p>
      <Button variant="outline" onClick={() => (consent === "granted" ? withdraw() : saveConsent("granted"))}>
        Turn {consent === "granted" ? "off" : "on"}
      </Button>
    </div>
  );
}
