"use client";

import { Button, EmptyState, SkeletonList, StatusBadge } from "@novacore-ecosystem/frontend-next-shadcn";

import { LoadUnavailable } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { useTenantAppAdminsPanel } from "./useTenantAppAdminsPanel";
import { SectionCard } from "../../shared";
import { AddAdminDialog } from "./components";

export interface TenantAppAdminsPanelProps {
  tenantAppId: string;
  isAppActive: boolean;
}

/** Accounts that manage the members and roles of this app */
export function TenantAppAdminsPanel({ tenantAppId, isAppActive }: TenantAppAdminsPanelProps) {
  const { t } = useAppTranslation();
  const {
    canManage,
    admins,
    isLoading,
    isError,
    refetch,
    isAdding,
    onAdd,
    onCloseAdd,
    onResend,
    resendingId,
    sentId,
    resendError,
  } = useTenantAppAdminsPanel(tenantAppId);

  if (!canManage) return null;

  return (
    <SectionCard
      title={t("tenantApp.admins.title", "System admins")}
      description={t("tenantApp.admins.description", "Accounts that manage the members and roles of this app.")}
      actions={
        <Button size="sm" disabled={!isAppActive} onClick={onAdd}>
          {t("tenantApp.admins.add", "Add system admin")}
        </Button>
      }
    >
      {!isAppActive ? (
        <p className="text-sm text-destructive">
          {t("tenantApp.admins.inactive", "Activate the app before adding an admin.")}
        </p>
      ) : null}
      {isLoading ? (
        <SkeletonList rows={2} />
      ) : isError ? (
        <LoadUnavailable onRetry={() => refetch()} />
      ) : admins.length === 0 ? (
        <EmptyState title={t("tenantApp.admins.empty", "No system admin yet.")} />
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border">
          {admins.map((admin) => (
            <li key={admin.id} className="flex flex-wrap items-center justify-between gap-3 px-3 py-2 text-sm">
              <span className="font-medium">{admin.email}</span>
              <span className="min-w-0 flex-1 truncate text-muted-foreground">{admin.name}</span>
              <StatusBadge
                label={t(`tenantApp.admins.status.${admin.status}`, admin.status)}
                tone={admin.status === "Active" ? "success" : "neutral"}
              />
              {admin.status === "Invited" ? (
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={!isAppActive}
                  loading={resendingId === admin.id}
                  onClick={() => onResend(admin)}
                >
                  {sentId === admin.id
                    ? t("tenantApp.admins.sent", "Invitation sent")
                    : t("tenantApp.admins.resend", "Resend invitation")}
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      )}
      {resendError ? <p role="alert" className="text-sm text-destructive">{resendError}</p> : null}
      {isAdding ? <AddAdminDialog tenantAppId={tenantAppId} onClose={onCloseAdd} /> : null}
    </SectionCard>
  );
}
