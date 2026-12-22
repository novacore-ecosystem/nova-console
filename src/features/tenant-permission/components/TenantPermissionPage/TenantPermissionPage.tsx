"use client";

import { useQueryClient } from "@tanstack/react-query";
import {
  AccessControlProvider,
  AdminBreadcrumb,
  ErrorState,
  LoadingState,
  PageContainer,
  PageHeader,
  PermissionAssignment,
  ContentPanel,
  Switch,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useTenantQuery } from "@/features/tenant";
import {
  tenantPermissionKeys,
  useTenantPermissionBoundaryEnabledQuery,
  useSetTenantPermissionBoundaryEnabledMutation,
} from "@/features/tenant-permission/api/tenant-permission.queries";
import { tenantPermissionAssignmentService } from "@/features/tenant-permission/api/tenant-permission-assignment.service";
import { rootPermissionCatalog } from "@/features/tenant-permission/root-permission-catalog";

export interface TenantPermissionPageProps {
  tenantId: string;
}

/**
 * The Root → Tenant link of the permission model (see docs brief) — Tenant → its own roles/users
 * has no UI yet, nova-console has no Role/User management screens to constrain.
 *
 * Built on the shared Access Control module's `PermissionAssignment` (the same component
 * Role/Position/User permission editing uses elsewhere in NovaCore) rather than a local
 * reimplementation — this page's only job is to supply Root's full permission catalog and the
 * subject id; loading, dirty-state tracking, search, select-all/deselect-all, and the explicit
 * grant/revoke save contract all come from the shared component. Its `AccessControlProvider` is
 * mounted locally (not app-wide in `providers.tsx`) — this page is the only current consumer.
 */
export function TenantPermissionPage({ tenantId }: TenantPermissionPageProps) {
  const { t } = useAppTranslation();
  const queryClient = useQueryClient();
  const tenantQuery = useTenantQuery(tenantId);
  const boundaryEnabledQuery = useTenantPermissionBoundaryEnabledQuery(tenantId);
  const setBoundaryEnabled = useSetTenantPermissionBoundaryEnabledMutation(tenantId);

  if (tenantQuery.isLoading) return <LoadingState />;
  if (tenantQuery.isError || !tenantQuery.data) {
    return <ErrorState title={t("tenant.detail.notFound", "Tenant not found.")} />;
  }
  const tenant = tenantQuery.data;

  return (
    <PageContainer>
      <PageHeader
        title={t("tenantPermission.page.title", "Permission scope")}
        description={t(
          "tenantPermission.page.description",
          `Permissions Root has granted to ${tenant.name} — its own roles and users can only ever be assigned from this set.`,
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
      <ContentPanel className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-foreground">
            {t("tenantPermission.boundary.title", "Enforce this boundary")}
          </p>
          <p className="text-sm text-muted-foreground">
            {t(
              "tenantPermission.boundary.description",
              `While off, ${tenant.name}'s roles and users can be granted any platform permission — the scope below is saved but not yet enforced.`,
              { name: tenant.name },
            )}
          </p>
        </div>
        <Switch
          checked={boundaryEnabledQuery.data ?? false}
          disabled={boundaryEnabledQuery.isLoading || setBoundaryEnabled.isPending}
          onCheckedChange={(enabled) => setBoundaryEnabled.mutate(enabled)}
        />
      </ContentPanel>
      <ContentPanel>
        <AccessControlProvider services={{ assignments: tenantPermissionAssignmentService }}>
          <PermissionAssignment
            permissions={rootPermissionCatalog}
            subjectType="tenant"
            subjectId={tenantId}
            onSaved={(permissionIds) => queryClient.setQueryData(tenantPermissionKeys.scope(tenantId), permissionIds)}
          />
        </AccessControlProvider>
      </ContentPanel>
    </PageContainer>
  );
}
