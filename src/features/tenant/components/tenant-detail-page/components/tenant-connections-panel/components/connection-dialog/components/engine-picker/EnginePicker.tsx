"use client";

import { Database } from "lucide-react";

import { useAppTranslation } from "@/shared/i18n";
import { CONNECTION_ENGINES, type ConnectionEngine } from "../../../../tenant-connections-panel.constants";

export function EnginePicker({ onPick }: { onPick: (engine: ConnectionEngine) => void }) {
  const { t } = useAppTranslation();

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {CONNECTION_ENGINES.map((engine) => (
        <button
          key={engine.value}
          type="button"
          onClick={() => onPick(engine.value)}
          className="flex items-center gap-3 rounded-lg border border-border p-4 text-left hover:bg-accent/40"
        >
          <Database className="h-6 w-6 shrink-0 text-muted-foreground" />
          <span className="grid gap-0.5">
            <span className="text-sm font-medium">{engine.label}</span>
            <span className="text-xs text-muted-foreground">
              {t(`tenant.connections.engine.${engine.value}`, engine.description)}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
