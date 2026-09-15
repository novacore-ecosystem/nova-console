"use client";

import { useState } from "react";

import { useDeleteAppMutation, useUpdateAppMutation } from "@/features/app/api/app.queries";
import type { AppSummaryDto } from "@/services/app";

export function useAppActions(app: AppSummaryDto) {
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
    deleteError: deleteMutation.error instanceof Error ? deleteMutation.error.message : null,
  };
}
