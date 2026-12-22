"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { listSyncEvents } from "@/services/account-sync";

/** Lists lazily: nothing is requested until the dialog opens, and an empty list hides the trigger */
export function useTenantSyncEventsDialog(tenantId: string) {
  const [isOpen, setIsOpen] = useState(false);
  const list = useQuery({
    queryKey: ["tenant-sync-events", tenantId],
    queryFn: () => listSyncEvents(tenantId),
    gcTime: 0,
    staleTime: 0,
  });

  const events = list.data ?? [];

  return {
    isOpen,
    onOpenChange: setIsOpen,
    events,
    isVisible: events.length > 0,
    isLoading: list.isLoading,
  };
}
