"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useErrorText } from "@/shared/i18n";
import { createTenantAppClient } from "@/services/tenant-app";

export function useAddClientDialog(tenantAppId: string, onDone: () => void) {
  const queryClient = useQueryClient();
  const errorText = useErrorText();
  const [name, setName] = useState("");

  const create = useMutation({
    mutationFn: () => createTenantAppClient(tenantAppId, name.trim()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tenant-app-clients", tenantAppId] });
      onDone();
    },
  });

  return {
    name,
    onNameChange: setName,
    canSubmit: name.trim().length > 0 && !create.isPending,
    isSubmitting: create.isPending,
    onSubmit: () => create.mutate(),
    errorMessage: errorText(create.error),
  };
}
