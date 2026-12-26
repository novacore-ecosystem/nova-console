"use client";

import { Button, FormField, Input, PageSection } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useTenantAppFirstAdminPanel } from "./useTenantAppFirstAdminPanel";

export interface TenantAppFirstAdminPanelProps {
  tenantAppId: string;
  isAppActive: boolean;
}

/** Gives a new tenant its first account to sign in and manage its own accounts */
export function TenantAppFirstAdminPanel({ tenantAppId, isAppActive }: TenantAppFirstAdminPanelProps) {
  const { t } = useAppTranslation();
  const {
    canManage,
    email,
    onEmailChange,
    name,
    onNameChange,
    canSubmit,
    onCreate,
    isCreating,
    isCreated,
    errorMessage,
  } = useTenantAppFirstAdminPanel(tenantAppId, isAppActive);

  if (!canManage) return null;

  return (
    <PageSection title={t("tenantApp.firstAdmin.title", "First admin account")}>
      <p className="mb-3 text-sm text-muted-foreground">
        {t(
          "tenantApp.firstAdmin.description",
          "Creates the system-admin account of this app. The app roles are seeded first; the admin gets an email with a code to set the password.",
        )}
      </p>
      {!isAppActive ? (
        <p className="mb-3 text-sm text-destructive">
          {t("tenantApp.firstAdmin.inactive", "Activate the app before creating its first admin.")}
        </p>
      ) : null}
      <div className="grid max-w-xl gap-3 md:grid-cols-2">
        <FormField label={t("tenantApp.firstAdmin.email", "Email")} htmlFor="first-admin-email">
          <Input
            id="first-admin-email"
            type="email"
            autoComplete="off"
            value={email}
            disabled={!isAppActive}
            onChange={(event) => onEmailChange(event.target.value)}
          />
        </FormField>
        <FormField label={t("tenantApp.firstAdmin.name", "Name")} htmlFor="first-admin-name">
          <Input
            id="first-admin-name"
            autoComplete="off"
            maxLength={200}
            value={name}
            disabled={!isAppActive}
            onChange={(event) => onNameChange(event.target.value)}
          />
        </FormField>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <Button disabled={!canSubmit} loading={isCreating} onClick={onCreate}>
          {t("tenantApp.firstAdmin.create", "Create admin")}
        </Button>
        {isCreated ? (
          <p className="text-sm text-muted-foreground">{t("tenantApp.firstAdmin.created", "Invitation sent.")}</p>
        ) : null}
        {errorMessage ? <p role="alert" className="text-sm text-destructive">{errorMessage}</p> : null}
      </div>
    </PageSection>
  );
}
