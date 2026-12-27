"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import { useErrorText } from "@/shared/i18n";
import { createTenantAppAdmin, listTenantAppAdmins, type TenantAppAdminDto } from "@/services/tenant-app";

export function useTenantAppAdminsPanel(tenantAppId: string) {
  const errorText = useErrorText();
  const canManage = usePermissionCheck()(Permissions.Tenant.InviteAdmin);
  const [isAdding, setIsAdding] = useState(false);

  const query = useQuery({
    queryKey: ["tenant-app-admins", tenantAppId],
    queryFn: () => listTenantAppAdmins(tenantAppId),
    enabled: canManage,
    retry: false,
  });

  const resend = useMutation({
    mutationFn: (admin: TenantAppAdminDto) =>
      createTenantAppAdmin(tenantAppId, { email: admin.email, name: admin.name }),
  });

  return {
    canManage,
    admins: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    isAdding,
    onAdd: () => setIsAdding(true),
    onCloseAdd: () => setIsAdding(false),
    onResend: (admin: TenantAppAdminDto) => resend.mutate(admin),
    resendingId: resend.isPending ? resend.variables?.id : null,
    sentId: resend.isSuccess ? resend.variables?.id : null,
    resendError: errorText(resend.error),
  };
}
