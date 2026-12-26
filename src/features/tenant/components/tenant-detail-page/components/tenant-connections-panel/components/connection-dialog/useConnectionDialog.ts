"use client";

import { useState } from "react";

import type { TenantConnectionDto } from "@/services/tenant";
import { CONNECTION_ENGINES, type ConnectionEngine } from "../../tenant-connections-panel.constants";

export type ConnectionDialogStep = "engine" | "form";

function toEngine(provider: string): ConnectionEngine | null {
  return CONNECTION_ENGINES.find((engine) => engine.value === provider)?.value ?? null;
}

/**
 * Owns which body the dialog shows. Adding starts at the engine step; editing goes straight to the
 * form of the connection's own engine. The dialog is mounted per open, so this state starts fresh.
 */
export function useConnectionDialog(connection: TenantConnectionDto | null) {
  const initialEngine = connection ? toEngine(connection.provider) : null;
  const [engine, setEngine] = useState<ConnectionEngine | null>(initialEngine);
  const [step, setStep] = useState<ConnectionDialogStep>(initialEngine ? "form" : "engine");

  return {
    step,
    engine,
    isEditing: connection !== null,
    onPickEngine: (picked: ConnectionEngine) => {
      setEngine(picked);
      setStep("form");
    },
    onBack: () => setStep("engine"),
  };
}
