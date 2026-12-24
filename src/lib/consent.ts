export type Consent = "granted" | "denied";

const KEY = "analytics-consent";
const listeners = new Set<() => void>();

// Keeps the choice for this visit when the browser blocks storage
let current: Consent | null = null;

export function readConsent(): Consent | null {
  try {
    const stored = localStorage.getItem(KEY);
    return stored === "granted" || stored === "denied" ? stored : current;
  } catch {
    return current;
  }
}

export function saveConsent(consent: Consent) {
  current = consent;
  try {
    localStorage.setItem(KEY, consent);
  } catch {
    // Storage is blocked, so ask again next visit
  }
  for (const listener of listeners) listener();
}

export function subscribeToConsent(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
