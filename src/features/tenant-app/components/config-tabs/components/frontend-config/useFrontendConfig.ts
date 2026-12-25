"use client";

import { useState } from "react";

export type FrontendSection = "content" | "translations";

/** Which frontend area is open; leaving one with edits asks first */
export function useFrontendConfig(guard: (action: () => void) => void) {
  const [section, setSection] = useState<FrontendSection>("content");

  return {
    section,
    onSelect: (next: string) => guard(() => setSection(next as FrontendSection)),
  };
}
