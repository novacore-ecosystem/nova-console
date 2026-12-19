"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { getTenantApp } from "@/services/tenant-app";
import { useDiscardGuard } from "@/features/tenant-app/components/TenantAppPage/useDiscardGuard";

export type TenantAppTab = "operational" | "content" | "translations";

export function useTenantAppPage(tenantAppId: string) {
  const guard = useDiscardGuard();
  const [tab, setTab] = useState<TenantAppTab>("operational");

  // Languages are read once per page visit; panels read their own content fresh
  const query = useQuery({
    queryKey: ["tenant-app-languages", tenantAppId],
    queryFn: () => getTenantApp(tenantAppId),
    gcTime: 0,
  });

  return {
    tenantApp: query.data ?? null,
    languages: (query.data?.languages ?? []).filter((code): code is string => code !== null),
    isLoading: query.isLoading,
    isError: query.isError,
    tab,
    changeTab: (next: string) => guard.request(() => setTab(next as TenantAppTab)),
    guard,
  };
}
