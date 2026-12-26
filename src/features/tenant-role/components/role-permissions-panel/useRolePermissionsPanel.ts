"use client";

import { useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { AccessControlServices } from "@novacore-ecosystem/frontend-next-shadcn";

import { getRole, listAccountPermissions, setRolePermissions } from "@/services/account-role";
import { toPermissionDefinitions } from "@/features/tenant-role/tenant-role.utils";

export function useRolePermissionsPanel(clientKey: string, roleId: string) {
  const queryClient = useQueryClient();

  const catalogQuery = useQuery({
    queryKey: ["account-permissions", clientKey],
    queryFn: () => listAccountPermissions(clientKey),
  });
  const permissions = useMemo(() => toPermissionDefinitions(catalogQuery.data ?? []), [catalogQuery.data]);

  // Account service replaces the whole list, so the delta is applied on top of the stored one
  const services = useMemo<Partial<AccessControlServices>>(
    () => ({
      assignments: {
        async getAssignedPermissions(_subjectType, subjectId) {
          const role = await getRole(clientKey, subjectId);
          return { permissionIds: role.permissions };
        },
        async assignPermissions(_subjectType, subjectId, { grant, revoke }) {
          const role = await getRole(clientKey, subjectId);
          const next = new Set(role.permissions);
          revoke.forEach((key) => next.delete(key));
          grant.forEach((key) => next.add(key));
          await setRolePermissions(clientKey, subjectId, [...next]);
        },
      },
    }),
    [clientKey],
  );

  return {
    roleId,
    permissions,
    services,
    isLoading: catalogQuery.isLoading,
    isError: catalogQuery.isError,
    onSaved: () => queryClient.invalidateQueries({ queryKey: ["tenant-app-roles"] }),
  };
}
