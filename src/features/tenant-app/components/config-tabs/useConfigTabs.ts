"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { getConfigOwner, type ConfigOwner } from "@/services/tenant-app";
import { useDiscardGuard } from "@/features/tenant-app/components/tenant-app-page/useDiscardGuard";

/** One tab per kind of configuration, so a new kind adds a tab instead of crowding an existing one */
export type ConfigTab = "registration" | "language" | "content" | "translations";

export function useConfigTabs(owner: ConfigOwner, id: string) {
  const guard = useDiscardGuard();
  const [tab, setTab] = useState<ConfigTab>("registration");

  // Languages are read once per visit; panels read their own content fresh
  const query = useQuery({
    queryKey: ["config-owner-languages", owner, id],
    queryFn: () => getConfigOwner(owner, id),
    gcTime: 0,
  });

  return {
    languages: (query.data?.languages ?? []).filter((code): code is string => code !== null),
    isLoading: query.isLoading,
    isError: query.isError,
    tab,
    changeTab: (next: string) => guard.request(() => setTab(next as ConfigTab)),
    guard,
  };
}
