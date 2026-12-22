"use client";

import { useThemeMode } from "@/shared/theme";

/** Appearance applies instantly (and persists) through the shared `useThemeMode`, the same path the header menu uses. */
export function useSettingsPage() {
  const { theme, setTheme } = useThemeMode();
  return { theme, setTheme };
}
