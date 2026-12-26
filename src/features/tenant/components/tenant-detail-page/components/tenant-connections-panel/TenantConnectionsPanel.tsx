"use client";

import {
  Button,
  EmptyState,
  Input,
  PageSection,
  Select,
  Skeleton,
} from "@novacore-ecosystem/frontend-next-shadcn";
import { Plus } from "lucide-react";

import { LoadUnavailable } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { ConnectionDialog, ConnectionRow, TenantSyncEventsDialog } from "./components";
import { GROUP_MODES } from "./tenant-connections-panel.constants";
import { useTenantConnectionsPanel } from "./useTenantConnectionsPanel";

export function TenantConnectionsPanel({ tenantId }: { tenantId: string }) {
  const { t } = useAppTranslation();
  const panel = useTenantConnectionsPanel(tenantId);

  return (
    <PageSection
      title={t("tenant.connections.title", "Database connections")}
      actions={
        panel.canManage ? (
          <Button size="sm" onClick={panel.onAdd}>
            <Plus />
            {t("tenant.connections.new", "New connection")}
          </Button>
        ) : undefined
      }
    >
      {panel.isUnavailable ? (
        <LoadUnavailable onRetry={panel.onReload} />
      ) : panel.isLoading ? (
        <Skeleton className="h-24 w-full" />
      ) : panel.total === 0 ? (
        <EmptyState title={t("tenant.connections.empty", "No database connection yet.")} />
      ) : (
        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Input
              className="max-w-xs"
              value={panel.search}
              placeholder={t("tenant.connections.search", "Search service, name, host or database")}
              onChange={(event) => panel.onSearchChange(event.target.value)}
            />
            <Select
              className="w-48"
              value={panel.groupMode}
              onValueChange={(value) => panel.onGroupModeChange(value as (typeof GROUP_MODES)[number])}
              options={GROUP_MODES.map((mode) => ({
                value: mode,
                label: t(`tenant.connections.group.${mode}`, mode),
              }))}
            />
          </div>

          {panel.groups.length === 0 || panel.groups.every((group) => group.items.length === 0) ? (
            <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              {t("tenant.connections.noMatch", "No connection matches the search.")}
            </p>
          ) : (
            panel.groups.map((group) => (
              <section key={group.key} className="grid gap-1.5">
                {group.label ? (
                  <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {group.label} · {group.items.length}
                  </h3>
                ) : null}
                <ul className="divide-y divide-border rounded-lg border border-border">
                  {group.items.map((connection) => (
                    <ConnectionRow
                      key={`${connection.serviceCode}/${connection.name}`}
                      connection={connection}
                      canManage={panel.canManage}
                      isChecking={panel.isChecking(connection)}
                      onEdit={panel.onEdit}
                      onCheck={panel.onCheck}
                    />
                  ))}
                </ul>
              </section>
            ))
          )}
        </div>
      )}

      {panel.error ? (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {panel.error}
        </p>
      ) : null}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {panel.isInitRequested ? (
          <p role="status" className="text-sm text-muted-foreground">
            {t("tenant.connections.initRequested", "Initialization requested. Services apply it in the background.")}
          </p>
        ) : null}
        {panel.canManage ? (
          <Button type="button" disabled={!panel.canInitialize || panel.isInitializing} loading={panel.isInitializing} onClick={panel.onInitialize}>
            {t("tenant.connections.initialize", "Initialize database")}
          </Button>
        ) : null}
        <TenantSyncEventsDialog tenantId={tenantId} />
      </div>

      {panel.dialog ? (
        <ConnectionDialog
          tenantId={tenantId}
          connections={panel.connections}
          connection={panel.dialog.connection}
          onChanged={panel.onChanged}
          onClose={panel.onCloseDialog}
        />
      ) : null}
    </PageSection>
  );
}
