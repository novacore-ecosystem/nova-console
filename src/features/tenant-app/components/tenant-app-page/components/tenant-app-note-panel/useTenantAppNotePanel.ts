"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import { setTenantAppNote } from "@/services/tenant-app";

export function useTenantAppNotePanel(tenantAppId: string, storedNote: string | null) {
  const queryClient = useQueryClient();
  const canManage = usePermissionCheck()(Permissions.Tenant.Update);
  const stored = storedNote ?? "";
  const [note, setNote] = useState(stored);

  const save = useMutation({
    mutationFn: () => setTenantAppNote(tenantAppId, note.trim() || null),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tenant-app-header", tenantAppId] }),
  });

  return {
    canManage,
    note,
    onNoteChange: setNote,
    isChanged: note.trim() !== stored,
    onSave: () => save.mutate(),
    isSaving: save.isPending,
    isError: save.isError,
  };
}
