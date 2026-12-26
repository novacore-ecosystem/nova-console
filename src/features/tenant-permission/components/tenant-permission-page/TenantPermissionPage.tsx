"use client";

import {
  AccessControlProvider,
  AdminBreadcrumb,
  ContentPanel,
  EmptyState,
  ErrorState,
  FormField,
  LoadingState,
  PageContainer,
  PageHeader,
  PermissionAssignment,
  Select,
  Switch,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { tenantPermissionAssignmentService } from "@/features/tenant-permission/api/tenant-permission-assignment.service";
import { rootPermissionCatalog } from "@/features/tenant-permission/root-permission-catalog";
import { useTenantPermissionPage } from "./useTenantPermissionPage";

export interface TenantPermissionPageProps {
  tenantId: string;
}

/**
 * Root sets, per app of a tenant, which platform permissions that tenant may use in that app.
 * The permission picker is the shared Access Control `PermissionAssignment`, keyed by the tenant
 * app grant id; Root's full catalog is the option list.
 */
export function TenantPermissionPage({ tenantId }: TenantPermissionPageProps) {
  const { t } = useAppTranslation();
  const {
    tenant,
    isLoading,
    isError,
    apps,
    selectedApp,
    onSelectApp,
    boundaryEnabled,
    isBoundaryLoading,
    isBoundaryChanging,
    onBoundaryChange,
    onSaved,
  } = useTenantPermissionPage(tenantId);

  if (isLoading) return <LoadingState />;
  if (isError || !tenant) {
    return <ErrorState title={t("tenant.detail.notFound", "Tenant not found.")} />;
  }

  return (
    <PageContainer>
      <PageHeader
        title={t("tenantPermission.page.title", "Permission scope")}
        description={t(
          "tenantPermission.page.description",
          `Permissions Root has granted to ${tenant.name} in each app — its own roles and users can only ever be assigned from this set.`,
          { name: tenant.name },
        )}
        breadcrumb={
          <AdminBreadcrumb
            items={[
              { label: t("tenant.list.title", "Tenants"), href: "/tenants" },
              { label: tenant.name, href: `/tenants/${tenant.id}` },
              { label: t("tenantPermission.page.title", "Permission scope") },
            ]}
          />
        }
      />
      {!selectedApp ? (
        <EmptyState title={t("tenantPermission.apps.empty", "This tenant has no app yet — link an app first.")} />
      ) : (
        <>
          <ContentPanel className="mb-4">
            <FormField label={t("tenantPermission.apps.label", "App")} htmlFor="tenant-permission-app">
              <Select
                value={selectedApp.id}
                onValueChange={onSelectApp}
                options={apps.map((app) => ({ value: app.id, label: `${app.appName} (${app.appCode})` }))}
              />
            </FormField>
          </ContentPanel>
          <ContentPanel className="mb-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-foreground">
                {t("tenantPermission.boundary.title", "Enforce this boundary")}
              </p>
              <p className="text-sm text-muted-foreground">
                {t(
                  "tenantPermission.boundary.description",
                  `While off, ${tenant.name}'s roles and users in ${selectedApp.appName} can be granted any platform permission — the scope below is saved but not yet enforced.`,
                  { name: tenant.name, app: selectedApp.appName },
                )}
              </p>
            </div>
            <Switch
              checked={boundaryEnabled}
              disabled={isBoundaryLoading || isBoundaryChanging}
              onCheckedChange={onBoundaryChange}
            />
          </ContentPanel>
          <ContentPanel>
            <AccessControlProvider services={{ assignments: tenantPermissionAssignmentService }}>
              <PermissionAssignment
                key={selectedApp.id}
                permissions={rootPermissionCatalog}
                subjectType="tenant"
                subjectId={selectedApp.id}
                onSaved={onSaved}
              />
            </AccessControlProvider>
          </ContentPanel>
        </>
      )}
    </PageContainer>
  );
}
