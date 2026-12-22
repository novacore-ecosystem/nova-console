"use client";

import { useQuery } from "@tanstack/react-query";

import { getTenantApp } from "@/services/tenant-app";

export function useTenantAppPage(tenantAppId: string) {
  const query = useQuery({
    queryKey: ["tenant-app-header", tenantAppId],
    queryFn: () => getTenantApp(tenantAppId),
    gcTime: 0,
  });

  return {
    tenantApp: query.data ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
  };
}
