"use client";

import { useState } from "react";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";

export function useAppListHeader() {
  const checkPermission = usePermissionCheck();
  const [isCreateOpen, setCreateOpen] = useState(false);

  return {
    canCreate: checkPermission(Permissions.App.Create),
    isCreateOpen,
    onOpenCreate: () => setCreateOpen(true),
    onCreateOpenChange: setCreateOpen,
  };
}
