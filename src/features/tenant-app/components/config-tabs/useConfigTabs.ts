"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { getConfigOwner, type ConfigOwner } from "@/services/tenant-app";
import { useDiscardGuard } from "@/features/tenant-app/components/tenant-app-page/useDiscardGuard";

/** Backend settings are read by the services; frontend settings are what the app shows */
export type ConfigTab = "backend" | "frontend";

export function useConfigTabs(owner: ConfigOwner, id: string) {
  const guard = useDiscardGuard();
  const [tab, setTab] = useState<ConfigTab>("backend");

  // Languages are read once per visit and again after one is removed; panels read their own content fresh
  const query = useQuery({
    queryKey: ["config-owner-languages", owner, id],
    queryFn: () => getConfigOwner(owner, id),
    gcTime: 0,
  });

  return {
    languages: (query.data?.languages ?? []).filter((code): code is string => code !== null),
    isLoading: query.isLoading,
    isError: query.isError,
    refetchLanguages: () => void query.refetch(),
    tab,
    changeTab: (next: string) => guard.request(() => setTab(next as ConfigTab)),
    guard,
  };
}
