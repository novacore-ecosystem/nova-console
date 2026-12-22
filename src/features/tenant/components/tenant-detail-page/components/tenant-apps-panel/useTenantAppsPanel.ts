"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { listTenantApps, setTenantAppStatus, type TenantAppStatus } from "@/services/tenant-app";

/** Not cached across tab switches: every mount reads the server again */
export function useTenantAppsPanel(tenantId: string) {
  const queryClient = useQueryClient();
  const key = ["tenant-apps", tenantId];

  const query = useQuery({
    queryKey: key,
    queryFn: () => listTenantApps(tenantId),
    gcTime: 0,
    staleTime: 0,
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: TenantAppStatus }) => setTenantAppStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: key }),
  });

  return {
    apps: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    setStatus: (id: string, status: TenantAppStatus) => statusMutation.mutate({ id, status }),
    isChanging: statusMutation.isPending,
  };
}
