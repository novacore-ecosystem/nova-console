"use client";

import { useState } from "react";

export type TenantConfigSlotEditorMode = "fields" | "json";

/** Just the Fields/JSON view toggle — the actual edited content lives in the parent slot (single source of truth). */
export function useTenantConfigSlotEditor() {
  const [mode, setMode] = useState<TenantConfigSlotEditorMode>("fields");
  return { mode, setMode };
}
