"use client";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import { useSetAppActiveMutation } from "@/features/app/api/app.queries";
import type { AppSummaryDto } from "@/services/app";

export function useAppActions(app: AppSummaryDto) {
  const mutation = useSetAppActiveMutation(app.id);
  const canManage = usePermissionCheck()(Permissions.App.Manage);

  return {
    canManage,
    toggleActive: () => mutation.mutate(!app.isActive),
    isToggling: mutation.isPending,
  };
}
