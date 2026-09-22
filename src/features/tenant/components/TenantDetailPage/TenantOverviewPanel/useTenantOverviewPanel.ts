"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useDeleteTenantMutation, useDisableTenantMutation } from "@/features/tenant/api/tenant.queries";
import type { TenantDetailDto } from "@/services/tenant";
import { useErrorText } from "@/shared/i18n";

export function useTenantOverviewPanel(tenant: TenantDetailDto) {
  const errorText = useErrorText();
  const router = useRouter();
  const [isDisableConfirmOpen, setDisableConfirmOpen] = useState(false);
  const [isDeleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  const disableMutation = useDisableTenantMutation(tenant.id);
  const deleteMutation = useDeleteTenantMutation(tenant.id);

  const confirmDisable = async () => {
    await disableMutation.mutateAsync();
    setDisableConfirmOpen(false);
  };

  const confirmDelete = async () => {
    await deleteMutation.mutateAsync();
    setDeleteConfirmOpen(false);
    router.push("/tenants");
  };

  return {
    isDisableConfirmOpen,
    openDisableConfirm: () => setDisableConfirmOpen(true),
    setDisableConfirmOpen,
    confirmDisable,
    isDisabling: disableMutation.isPending,
    disableError: errorText(disableMutation.error),

    isDeleteConfirmOpen,
    openDeleteConfirm: () => setDeleteConfirmOpen(true),
    setDeleteConfirmOpen,
    confirmDelete,
    isDeleting: deleteMutation.isPending,
    deleteError: errorText(deleteMutation.error),
  };
}
