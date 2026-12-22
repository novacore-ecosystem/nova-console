"use client";

import { Button, ConfirmDialog } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useTenantStatusActions } from "@/features/tenant/components/TenantStatusActions/useTenantStatusActions";
import type { TenantStatus } from "@/services/tenant";

export interface TenantStatusActionsProps {
  tenantId: string;
  name: string;
  status: TenantStatus;
}

export function TenantStatusActions({ tenantId, name, status }: TenantStatusActionsProps) {
  const { t } = useAppTranslation();
  const { target, request, confirm, cancel, isPending, error } = useTenantStatusActions(tenantId);

  return (
    <div className="flex items-center gap-2">
      {status !== "Active" ? (
        <Button variant="ghost" size="sm" disabled={isPending} onClick={() => request("Active")}>
          {t("tenant.actions.activate", "Activate")}
        </Button>
      ) : null}
      {status === "Active" ? (
        <Button variant="ghost" size="sm" onClick={() => request("Suspended")}>
          {t("tenant.actions.suspend", "Suspend")}
        </Button>
      ) : null}
      {status !== "Disabled" ? (
        <Button variant="ghost" size="sm" className="text-destructive" onClick={() => request("Disabled")}>
          {t("tenant.actions.disable", "Disable")}
        </Button>
      ) : null}

      <ConfirmDialog
        open={target !== null}
        onOpenChange={(open) => {
          if (!open) cancel();
        }}
        title={
          target === "Disabled"
            ? t("tenant.disable.title", "Disable tenant?")
            : t("tenant.suspend.title", "Suspend tenant?")
        }
        description={
          target === "Disabled"
            ? t("tenant.disable.description", `"${name}" is turned off for every app. You can activate it again later.`, { name })
            : t("tenant.suspend.description", `"${name}" is blocked until you activate it again.`, { name })
        }
        confirmLabel={target === "Disabled" ? t("tenant.actions.disable", "Disable") : t("tenant.actions.suspend", "Suspend")}
        confirmVariant="destructive"
        loading={isPending}
        error={error}
        onConfirm={confirm}
      />
    </div>
  );
}
