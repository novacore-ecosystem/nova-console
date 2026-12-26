"use client";

import {
  AccessControlProvider,
  ErrorState,
  LoadingState,
  PageSection,
  PermissionAssignment,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import type { RoleDto } from "@/services/account-role";
import { useRolePermissionsPanel } from "./useRolePermissionsPanel";

export interface RolePermissionsPanelProps {
  clientKey: string;
  role: RoleDto;
}

export function RolePermissionsPanel({ clientKey, role }: RolePermissionsPanelProps) {
  const { t } = useAppTranslation();
  const { permissions, services, isLoading, isError, onSaved } = useRolePermissionsPanel(clientKey, role.id);

  return (
    <PageSection title={t("tenantRole.permissions.title", "Permissions of this role")}>
      {isLoading ? (
        <LoadingState />
      ) : isError ? (
        <ErrorState title={t("tenantRole.permissions.loadError", "Failed to load the permission catalog.")} />
      ) : (
        <AccessControlProvider services={services}>
          <PermissionAssignment
            key={role.id}
            permissions={permissions}
            subjectType="role"
            subjectId={role.id}
            onSaved={onSaved}
          />
        </AccessControlProvider>
      )}
    </PageSection>
  );
}
