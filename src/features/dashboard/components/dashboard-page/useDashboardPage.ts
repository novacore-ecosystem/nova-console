"use client";

import { useQuery } from "@tanstack/react-query";

import { useTenantsQuery } from "@/features/tenant";
import { getTenantsOverview } from "@/services/platform";

const RECENT_TENANTS_COUNT = 5;
const REFRESH_MS = 60_000;

export function useDashboardPage() {
  const recentQuery = useTenantsQuery({ page: 1, pageSize: RECENT_TENANTS_COUNT });
  const overviewQuery = useQuery({
    queryKey: ["platform", "tenants-overview"],
    queryFn: getTenantsOverview,
    refetchInterval: REFRESH_MS,
  });
  const overview = overviewQuery.data;

  return {
    totalTenants: overview?.totalTenants ?? 0,
    activeTenants: overview?.activeTenants ?? 0,
    inactiveTenants: (overview?.suspendedTenants ?? 0) + (overview?.disabledTenants ?? 0),
    recentTenants: recentQuery.data?.items ?? [],
    isLoading: recentQuery.isLoading,
    isError: recentQuery.isError,
    refetch: recentQuery.refetch,
    statsUpdatedAt: overviewQuery.dataUpdatedAt,
    statsIsFetching: overviewQuery.isFetching,
  };
}
