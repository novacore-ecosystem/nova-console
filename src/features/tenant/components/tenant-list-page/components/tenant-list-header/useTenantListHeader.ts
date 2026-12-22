"use client";

import { useState } from "react";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";

export function useTenantListHeader() {
  const checkPermission = usePermissionCheck();
  const [isCreateOpen, setCreateOpen] = useState(false);

  return {
    canCreate: checkPermission(Permissions.Tenant.Manage),
    isCreateOpen,
    onOpenCreate: () => setCreateOpen(true),
    onCreateOpenChange: setCreateOpen,
  };
}
