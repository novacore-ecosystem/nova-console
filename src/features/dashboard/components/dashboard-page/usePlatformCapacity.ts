"use client";

import { useQuery } from "@tanstack/react-query";

import { getStorageOverview, getTenantsOverview } from "@/services/platform";

const REFRESH_MS = 60_000;

export function usePlatformCapacity() {
  const storage = useQuery({
    queryKey: ["platform", "storage-overview"],
    queryFn: getStorageOverview,
    refetchInterval: REFRESH_MS,
  });
  const tenants = useQuery({
    queryKey: ["platform", "tenants-overview"],
    queryFn: getTenantsOverview,
    refetchInterval: REFRESH_MS,
  });

  const overview = storage.data;
  const tenantCount = tenants.data?.totalTenants ?? 0;
  const listed = overview?.tenants.length ?? 0;

  // Tenants without a quota row or files are not listed by storage; they will use the default
  const unlisted = Math.max(0, tenantCount - listed);
  const allocatedBytes = overview ? overview.allocatedBytes + unlisted * overview.defaultQuotaBytes : 0;
  const capacityBytes = overview?.platformCapacityBytes ?? 0;

  return {
    storage: overview,
    tenants: tenants.data,
    allocatedBytes,
    usedBytes: overview?.usedBytes ?? 0,
    capacityBytes,
    allocatedRatio: capacityBytes > 0 ? allocatedBytes / capacityBytes : null,
    isLoading: storage.isLoading || tenants.isLoading,
    isError: storage.isError || tenants.isError,
    refetch: () => {
      void storage.refetch();
      void tenants.refetch();
    },
  };
}
