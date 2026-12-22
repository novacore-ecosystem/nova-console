import { create } from "zustand";
import { DEFAULT_LOCALE, getSupportedLocales, type Locale } from "@novacore-ecosystem/frontend-foundation";

const LOCALE_STORAGE_KEY = "nova-console.locale";

/** A saved value that isn't a supported locale (renamed/removed, hand-edited) is ignored rather than trusted. */
export function parseStoredLocale(raw: string | null): Locale | null {
  return getSupportedLocales().find((metadata) => metadata.code === raw)?.code ?? null;
}

function readStoredLocale(): Locale | null {
  try {
    return parseStoredLocale(window.localStorage.getItem(LOCALE_STORAGE_KEY));
  } catch {
    return null;
  }
}

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** Applies the saved locale. Runs after mount, never during store creation: the server render (and the client's first render) must use the default locale or hydration mismatches. */
  hydrate: () => void;
}

/** Cross-route client state (see rules/state-and-data.md) — not server data, so Query doesn't own it. */
export const useLocaleStore = create<LocaleState>((set) => ({
  locale: DEFAULT_LOCALE as Locale,
  setLocale: (locale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Blocked storage: the choice still applies for this page view.
    }
    set({ locale });
  },
  hydrate: () => {
    const stored = readStoredLocale();
    if (stored) set({ locale: stored });
  },
}));
