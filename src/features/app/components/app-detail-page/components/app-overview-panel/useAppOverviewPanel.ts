"use client";

import { useState } from "react";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";

export function useAppOverviewPanel() {
  const checkPermission = usePermissionCheck();
  const [isEditing, setEditing] = useState(false);

  return {
    canEdit: checkPermission(Permissions.App.Update),
    isEditing,
    onToggleEdit: () => setEditing((value) => !value),
    onStopEdit: () => setEditing(false),
  };
}
