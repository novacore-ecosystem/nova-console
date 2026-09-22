"use client";

import { useState } from "react";

import { useDeleteAppMutation, useUpdateAppMutation } from "@/features/app/api/app.queries";
import type { AppSummaryDto } from "@/services/app";
import { useErrorText } from "@/shared/i18n";

export function useAppActions(app: AppSummaryDto) {
  const errorText = useErrorText();
  const [isDeleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const updateMutation = useUpdateAppMutation(app.id);
  const deleteMutation = useDeleteAppMutation(app.id);

  const toggleActive = () => {
    updateMutation.mutate({ name: app.name, isActive: !app.isActive });
  };

  const confirmDelete = async () => {
    await deleteMutation.mutateAsync();
    setDeleteConfirmOpen(false);
  };

  return {
    toggleActive,
    isToggling: updateMutation.isPending,

    isDeleteConfirmOpen,
    openDeleteConfirm: () => setDeleteConfirmOpen(true),
    setDeleteConfirmOpen,
    confirmDelete,
    isDeleting: deleteMutation.isPending,
    deleteError: errorText(deleteMutation.error),
  };
}
