"use client";

import {
  AdminBreadcrumb,
  ContentPanel,
  EmptyState,
  ErrorState,
  FormField,
  LoadingState,
  PageContainer,
  PageHeader,
  Select,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { RoleHoldersPanel } from "../role-holders-panel";
import { RolePermissionsPanel } from "../role-permissions-panel";
import { useTenantRolePage } from "./useTenantRolePage";

export interface TenantRolePageProps {
  tenantId: string;
}

/**
 * Root manages the static roles of one tenant app: the permissions of `system-admin`
 * and who holds it. Custom roles belong to the tenant's own admins.
 */
export function TenantRolePage({ tenantId }: TenantRolePageProps) {
  const { t } = useAppTranslation();
  const {
    tenant,
    isLoading,
    isError,
    apps,
    selectedApp,
    onSelectApp,
    clientKey,
    hasNoClient,
    isRolesLoading,
    isRolesError,
    roles,
    selectedRole,
    onSelectRole,
  } = useTenantRolePage(tenantId);

  if (isLoading) return <LoadingState />;
  if (isError || !tenant) {
    return <ErrorState title={t("tenant.detail.notFound", "Tenant not found.")} />;
  }

  return (
    <PageContainer>
      <PageHeader
        title={t("tenantRole.page.title", "App roles")}
        description={t(
          "tenantRole.page.description",
          `Static roles of ${tenant.name} in each app — Root sets what system-admin can do and who holds it.`,
          { name: tenant.name },
        )}
        breadcrumb={
          <AdminBreadcrumb
            items={[
              { label: t("tenant.list.title", "Tenants"), href: "/tenants" },
              { label: tenant.name, href: `/tenants/${tenant.id}` },
              { label: t("tenantRole.page.title", "App roles") },
            ]}
          />
        }
      />
      {!selectedApp ? (
        <EmptyState title={t("tenantPermission.apps.empty", "This tenant has no app yet — link an app first.")} />
      ) : (
        <>
          <ContentPanel className="mb-4 grid gap-4 sm:grid-cols-2">
            <FormField label={t("tenantPermission.apps.label", "App")} htmlFor="tenant-role-app">
              <Select
                value={selectedApp.id}
                onValueChange={onSelectApp}
                options={apps.map((app) => ({ value: app.id, label: `${app.appName} (${app.appCode})` }))}
              />
            </FormField>
            {selectedRole ? (
              <FormField label={t("tenantRole.role.label", "Role")} htmlFor="tenant-role-role">
                <Select
                  value={selectedRole.id}
                  onValueChange={onSelectRole}
                  options={roles.map((role) => ({ value: role.id, label: role.name }))}
                />
              </FormField>
            ) : null}
          </ContentPanel>
          {hasNoClient ? (
            <EmptyState title={t("tenantRole.noClient", "This app has no active client key, so its roles can't be reached.")} />
          ) : isRolesError ? (
            <ErrorState title={t("tenantRole.loadError", "Failed to load the roles of this app.")} />
          ) : isRolesLoading || !clientKey ? (
            <LoadingState />
          ) : !selectedRole ? (
            <EmptyState title={t("tenantRole.empty", "No static roles yet — they are created when the app is linked.")} />
          ) : (
            <div className="grid gap-4">
              <RolePermissionsPanel clientKey={clientKey} role={selectedRole} />
              <RoleHoldersPanel clientKey={clientKey} role={selectedRole} />
            </div>
          )}
        </>
      )}
    </PageContainer>
  );
}
