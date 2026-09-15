"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { useDeleteAppMutation } from "@/features/app/api/app.queries";
import type { AppDetailDto } from "@/services/app";

export function useAppOverviewPanel(app: AppDetailDto) {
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
    deleteError: deleteMutation.error instanceof Error ? deleteMutation.error.message : null,
  };
}
