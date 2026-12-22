"use client";

import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useTenantSyncEventsDialog } from "./useTenantSyncEventsDialog";

export function TenantSyncEventsDialog({ tenantId }: { tenantId: string }) {
  const { t } = useAppTranslation();
  const dialog = useTenantSyncEventsDialog(tenantId);

  if (!dialog.isVisible) return null;

  return (
    <Dialog open={dialog.isOpen} onOpenChange={dialog.onOpenChange}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          {t("tenant.syncEvents.open", "Sync events")}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("tenant.syncEvents.title", "Sync events")}</DialogTitle>
        </DialogHeader>
        <ul className="grid gap-3 text-sm">
          {dialog.events.map((e) => (
            <li key={e.code} className="grid gap-1">
              <span className="font-medium">{t(`tenant.syncEvents.code.${e.code}`, e.code)}</span>
              <span className={e.lastStatus === "Succeeded" ? "text-emerald-600" : "text-muted-foreground"}>
                {e.lastStatus
                  ? t(`tenant.syncEvents.status${e.lastStatus}`, e.lastStatus)
                  : t("tenant.syncEvents.neverRun", "Never run")}
              </span>
              {e.lastError ? <span className="text-destructive">{e.lastError}</span> : null}
              <span className="text-muted-foreground">
                {t("tenant.syncEvents.runs", "Runs: {{count}}", { count: e.runs })}
              </span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">
          {t("tenant.syncEvents.rerun", "To run it again, use Initialize database. Seeding is safe to repeat.")}
        </p>
      </DialogContent>
    </Dialog>
  );
}
