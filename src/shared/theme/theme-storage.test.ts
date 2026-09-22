import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  parseTheme,
  readStoredTheme,
  resolveInitialTheme,
  THEME_INIT_SCRIPT,
  THEME_STORAGE_KEY,
  writeStoredTheme,
} from "@/shared/theme/theme-storage";

function stubWindow(stored: string | null, prefersDark: boolean) {
  const store = new Map<string, string>(stored === null ? [] : [[THEME_STORAGE_KEY, stored]]);
  vi.stubGlobal("window", {
    localStorage: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => void store.set(key, value),
    },
    matchMedia: () => ({ matches: prefersDark }),
  });
  return store;
}

describe("theme storage", () => {
  beforeEach(() => vi.unstubAllGlobals());
  afterEach(() => vi.unstubAllGlobals());

  it("accepts only light or dark", () => {
    expect(parseTheme("light")).toBe("light");
    expect(parseTheme("dark")).toBe("dark");
    expect(parseTheme("system")).toBeNull();
    expect(parseTheme("")).toBeNull();
    expect(parseTheme(null)).toBeNull();
  });

  it("restores a saved theme", () => {
    stubWindow("dark", false);
    expect(resolveInitialTheme()).toBe("dark");
  });

  it("falls back to the OS preference for a first-time user", () => {
    stubWindow(null, true);
    expect(resolveInitialTheme()).toBe("dark");
    stubWindow(null, false);
    expect(resolveInitialTheme()).toBe("light");
  });

  it("ignores an invalid saved value instead of breaking startup", () => {
    stubWindow("purple", true);
    expect(readStoredTheme()).toBeNull();
    expect(resolveInitialTheme()).toBe("dark");
  });

  it("persists the choice", () => {
    const store = stubWindow(null, false);
    writeStoredTheme("dark");
    expect(store.get(THEME_STORAGE_KEY)).toBe("dark");
    expect(resolveInitialTheme()).toBe("dark");
  });

  it("survives blocked storage", () => {
    vi.stubGlobal("window", {
      localStorage: {
        getItem: () => {
          throw new Error("blocked");
        },
        setItem: () => {
          throw new Error("blocked");
        },
      },
      matchMedia: () => ({ matches: false }),
    });
    expect(() => writeStoredTheme("dark")).not.toThrow();
    expect(resolveInitialTheme()).toBe("light");
  });

  it("the pre-paint script reads the same key and toggles the dark class", () => {
    const classList = { toggle: vi.fn() };
    const localStorage = { getItem: vi.fn(() => "dark") };
    new Function("localStorage", "window", "document", THEME_INIT_SCRIPT)(
      localStorage,
      { matchMedia: () => ({ matches: false }) },
      { documentElement: { classList } },
    );

    expect(localStorage.getItem).toHaveBeenCalledWith(THEME_STORAGE_KEY);
    expect(classList.toggle).toHaveBeenCalledWith("dark", true);
  });

  it("the pre-paint script ignores an invalid saved value and uses the OS preference", () => {
    const classList = { toggle: vi.fn() };
    new Function("localStorage", "window", "document", THEME_INIT_SCRIPT)(
      { getItem: () => "system" },
      { matchMedia: () => ({ matches: true }) },
      { documentElement: { classList } },
    );

    expect(classList.toggle).toHaveBeenCalledWith("dark", true);
  });
});
