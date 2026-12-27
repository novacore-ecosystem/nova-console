"use client";

import {
  Button,
  ConfirmDialog,
  EmptyState,
  SkeletonList,
  StatusBadge,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { LoadUnavailable } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { useTenantAppClientsPanel } from "./useTenantAppClientsPanel";
import { SectionCard } from "../../shared";
import { AddClientDialog } from "./components";

/** Public client keys an app of a tenant sends in `x-tenant-client-key` */
export function TenantAppClientsPanel({ tenantAppId }: { tenantAppId: string }) {
  const { t } = useAppTranslation();
  const {
    clients,
    canAdd,
    canRevoke,
    isLoading,
    isError,
    refetch,
    isAdding,
    onAdd,
    onCloseAdd,
    revokingId,
    onAskRevoke,
    onCancelRevoke,
    onConfirmRevoke,
    isRevoking,
    onCopy,
  } = useTenantAppClientsPanel(tenantAppId);

  return (
    <SectionCard
      title={t("tenantApp.clients.title", "Client keys")}
      description={t("tenantApp.clients.description", "Public keys an app sends to say which tenant it serves.")}
      actions={canAdd ? <Button size="sm" onClick={onAdd}>{t("tenantApp.clients.add", "Add key")}</Button> : null}
    >
      {isLoading ? (
        <SkeletonList rows={2} />
      ) : isError ? (
        <LoadUnavailable onRetry={() => refetch()} />
      ) : clients.length === 0 ? (
        <EmptyState title={t("tenantApp.clients.empty", "No client key yet.")} />
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border">
          {clients.map((client) => (
            <li key={client.id} className="flex items-center justify-between gap-3 px-3 py-2 text-sm">
              <span className="font-medium">{client.name}</span>
              <code className="min-w-0 flex-1 truncate text-muted-foreground">{client.publicKey}</code>
              <StatusBadge
                label={t(`tenantApp.clients.status.${client.status}`, client.status)}
                tone={client.status === "Active" ? "success" : "neutral"}
              />
              <Button variant="ghost" size="sm" onClick={() => onCopy(client.publicKey)}>
                {t("tenantApp.clients.copy", "Copy")}
              </Button>
              {canRevoke && client.status === "Active" ? (
                <Button variant="ghost" size="sm" onClick={() => onAskRevoke(client.id)}>
                  {t("tenantApp.clients.revoke", "Revoke")}
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      )}
      {isAdding ? <AddClientDialog tenantAppId={tenantAppId} onClose={onCloseAdd} /> : null}
      <ConfirmDialog
        open={revokingId !== null}
        onOpenChange={(open) => {
          if (!open && !isRevoking) onCancelRevoke();
        }}
        title={t("tenantApp.clients.revokeTitle", "Revoke this key?")}
        description={t("tenantApp.clients.revokeDescription", "Apps using it stop working until they get a new key. A revoked key cannot be reactivated.")}
        confirmLabel={t("tenantApp.clients.revoke", "Revoke")}
        confirmVariant="destructive"
        onConfirm={onConfirmRevoke}
      />
    </SectionCard>
  );
}
