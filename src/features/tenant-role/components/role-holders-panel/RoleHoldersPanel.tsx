"use client";

import { Button, EmptyState, FormField, Input, PageSection, SkeletonList } from "@novacore-ecosystem/frontend-next-shadcn";

import { LoadUnavailable } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import type { RoleDto } from "@/services/account-role";
import { useRoleHoldersPanel } from "./useRoleHoldersPanel";

export interface RoleHoldersPanelProps {
  clientKey: string;
  role: RoleDto;
}

export function RoleHoldersPanel({ clientKey, role }: RoleHoldersPanelProps) {
  const { t } = useAppTranslation();
  const {
    holders,
    isLoading,
    isError,
    refetch,
    email,
    name,
    onEmailChange,
    onNameChange,
    canInvite,
    isInviting,
    isInviteError,
    onInvite,
  } = useRoleHoldersPanel(clientKey, role.id);

  return (
    <PageSection title={t("tenantRole.holders.title", "Who holds this role")}>
      {isLoading ? (
        <SkeletonList rows={3} />
      ) : isError ? (
        <LoadUnavailable onRetry={() => refetch()} />
      ) : holders.length === 0 ? (
        <EmptyState title={t("tenantRole.holders.empty", "Nobody holds this role yet.")} />
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border">
          {holders.map((holder) => (
            <li key={holder.id} className="flex items-center justify-between gap-3 px-3 py-2 text-sm">
              <span className="font-medium">{holder.name || holder.email}</span>
              <span className="text-muted-foreground">{holder.email}</span>
              <span className="text-muted-foreground">{holder.status}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <FormField label={t("tenantRole.holders.email", "Email")} htmlFor="role-holder-email">
          <Input id="role-holder-email" value={email} onChange={(event) => onEmailChange(event.target.value)} />
        </FormField>
        <FormField label={t("tenantRole.holders.name", "Name")} htmlFor="role-holder-name">
          <Input id="role-holder-name" value={name} onChange={(event) => onNameChange(event.target.value)} />
        </FormField>
        <Button disabled={!canInvite} onClick={onInvite}>
          {isInviting ? t("tenantRole.holders.inviting", "Inviting…") : t("tenantRole.holders.invite", "Invite holder")}
        </Button>
      </div>
      {isInviteError ? (
        <p className="mt-2 text-sm text-destructive">{t("tenantRole.holders.inviteError", "Could not send the invitation.")}</p>
      ) : null}
    </PageSection>
  );
}
