"use client";

import type { ComponentType } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import type { TenantConnectionDto } from "@/services/tenant";
import type { ConnectionEngine } from "../../tenant-connections-panel.constants";
import { EnginePicker } from "./components/engine-picker";
import { PostgresConnectionForm } from "./components/postgres-connection-form";
import type { ConnectionFormProps } from "./connection-dialog.types";
import { useConnectionDialog } from "./useConnectionDialog";

export interface ConnectionDialogProps {
  tenantId: string;
  connections: TenantConnectionDto[];
  connection: TenantConnectionDto | null;
  onChanged: () => void;
  onClose: () => void;
}

/** One form per engine; a new engine is one entry here plus its form component */
const ENGINE_FORMS: Record<ConnectionEngine, ComponentType<ConnectionFormProps>> = {
  PostgreSql: PostgresConnectionForm,
};

/** Switches its body between the engine step and the form of the chosen engine */
export function ConnectionDialog({ tenantId, connections, connection, onChanged, onClose }: ConnectionDialogProps) {
  const { t } = useAppTranslation();
  const { step, engine, isEditing, onPickEngine, onBack } = useConnectionDialog(connection);
  const Form = engine ? ENGINE_FORMS[engine] : null;

  return (
    <Dialog open onOpenChange={(open) => (open ? undefined : onClose())}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {isEditing
              ? t("tenant.connections.dialog.editTitle", "Edit connection")
              : step === "engine"
                ? t("tenant.connections.dialog.pickTitle", "New connection — choose a database")
                : t("tenant.connections.dialog.newTitle", "New connection")}
          </DialogTitle>
        </DialogHeader>
        {step === "engine" || !Form ? (
          <EnginePicker onPick={onPickEngine} />
        ) : (
          <Form
            tenantId={tenantId}
            connections={connections}
            connection={connection}
            onBack={isEditing ? undefined : onBack}
            onChanged={onChanged}
            onClose={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
