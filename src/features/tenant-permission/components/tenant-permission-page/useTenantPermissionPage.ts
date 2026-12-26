"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useTenantQuery } from "@/features/tenant";
import { listTenantApps } from "@/services/tenant-app";
import {
  tenantPermissionKeys,
  useSetTenantAppPermissionBoundaryMutation,
  useTenantAppPermissionScopeQuery,
} from "@/features/tenant-permission/api/tenant-permission.queries";

export function useTenantPermissionPage(tenantId: string) {
  const queryClient = useQueryClient();
  const tenantQuery = useTenantQuery(tenantId);
  const appsQuery = useQuery({
    queryKey: ["tenant-apps", tenantId],
    queryFn: () => listTenantApps(tenantId),
  });
  const [pickedId, setPickedId] = useState<string | null>(null);

  const apps = appsQuery.data ?? [];
  const selectedId = pickedId ?? apps[0]?.id ?? null;
  const selectedApp = apps.find((app) => app.id === selectedId) ?? null;

  const scopeQuery = useTenantAppPermissionScopeQuery(selectedId);
  const boundaryMutation = useSetTenantAppPermissionBoundaryMutation(selectedId);

  const onSaved = () => {
    queryClient.invalidateQueries({ queryKey: tenantPermissionKeys.all });
  };

  return {
    tenant: tenantQuery.data ?? null,
    isLoading: tenantQuery.isLoading || appsQuery.isLoading,
    isError: tenantQuery.isError || appsQuery.isError || !tenantQuery.data,
    apps,
    selectedApp,
    onSelectApp: setPickedId,
    boundaryEnabled: scopeQuery.data?.boundaryEnabled ?? false,
    isBoundaryLoading: scopeQuery.isLoading,
    isBoundaryChanging: boundaryMutation.isPending,
    onBoundaryChange: (enabled: boolean) => boundaryMutation.mutate(enabled),
    onSaved,
  };
}
