"use client";

import { useState } from "react";

import type { BackendSection } from "./backend-config.constants";

/** Which setting of the sidebar is open; leaving one with edits asks first */
export function useBackendConfig(guard: (action: () => void) => void) {
  const [section, setSection] = useState<BackendSection>("registration");

  return {
    section,
    onSelect: (next: BackendSection) => {
      if (next === section) return;
      guard(() => setSection(next));
    },
  };
}
