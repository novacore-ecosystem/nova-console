"use client";

import {
  Button,
  ConfirmDialog,
  EmptyState,
  FormField,
  Input,
  PageSection,
  SkeletonList,
  StatusBadge,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { LoadUnavailable } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { useTenantAppClientsPanel } from "./useTenantAppClientsPanel";

/** Public client keys an app of a tenant sends in `x-tenant-client-key` */
export function TenantAppClientsPanel({ tenantAppId }: { tenantAppId: string }) {
  const { t } = useAppTranslation();
  const {
    clients,
    canManage,
    isLoading,
    isError,
    refetch,
    name,
    onNameChange,
    canCreate,
    isCreating,
    isCreateError,
    onCreate,
    revokingId,
    onAskRevoke,
    onCancelRevoke,
    onConfirmRevoke,
    isRevoking,
    onCopy,
  } = useTenantAppClientsPanel(tenantAppId);

  return (
    <PageSection title={t("tenantApp.clients.title", "Client keys")}>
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
              {canManage && client.status === "Active" ? (
                <Button variant="ghost" size="sm" onClick={() => onAskRevoke(client.id)}>
                  {t("tenantApp.clients.revoke", "Revoke")}
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      )}
      {canManage ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
          <FormField label={t("tenantApp.clients.name", "Name")} htmlFor="tenant-app-client-name">
            <Input
              id="tenant-app-client-name"
              value={name}
              placeholder={t("tenantApp.clients.namePlaceholder", "e.g. Admin site")}
              onChange={(event) => onNameChange(event.target.value)}
            />
          </FormField>
          <Button disabled={!canCreate} onClick={onCreate}>
            {isCreating ? t("tenantApp.clients.creating", "Creating…") : t("tenantApp.clients.create", "Create key")}
          </Button>
        </div>
      ) : null}
      {isCreateError ? (
        <p className="mt-2 text-sm text-destructive">{t("tenantApp.clients.createError", "Could not create the key.")}</p>
      ) : null}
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
    </PageSection>
  );
}
