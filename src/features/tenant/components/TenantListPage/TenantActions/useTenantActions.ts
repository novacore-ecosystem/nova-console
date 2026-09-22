"use client";

import { useState } from "react";

import { useDeleteTenantMutation, useDisableTenantMutation } from "@/features/tenant/api/tenant.queries";
import type { TenantSummaryDto } from "@/services/tenant";
import { useErrorText } from "@/shared/i18n";

export function useTenantActions(tenant: TenantSummaryDto) {
  const errorText = useErrorText();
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
