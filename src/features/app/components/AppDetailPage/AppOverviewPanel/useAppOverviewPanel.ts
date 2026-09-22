"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { useDeleteAppMutation } from "@/features/app/api/app.queries";
import type { AppDetailDto } from "@/services/app";
import { useErrorText } from "@/shared/i18n";

export function useAppOverviewPanel(app: AppDetailDto) {
  const errorText = useErrorText();
  const router = useRouter();
  const [isDeleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const deleteMutation = useDeleteAppMutation(app.id);

  const confirmDelete = async () => {
    await deleteMutation.mutateAsync();
    setDeleteConfirmOpen(false);
    router.push("/apps");
  };

  return {
    isDeleteConfirmOpen,
    openDeleteConfirm: () => setDeleteConfirmOpen(true),
    setDeleteConfirmOpen,
    confirmDelete,
    isDeleting: deleteMutation.isPending,
    deleteError: errorText(deleteMutation.error),
  };
}
