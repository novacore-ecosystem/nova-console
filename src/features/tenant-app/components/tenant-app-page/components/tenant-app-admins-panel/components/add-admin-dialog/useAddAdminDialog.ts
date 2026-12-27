"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useErrorText } from "@/shared/i18n";
import { checkTenantAppAdminEmail, createTenantAppAdmin } from "@/services/tenant-app";

const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useAddAdminDialog(tenantAppId: string, onDone: () => void) {
  const queryClient = useQueryClient();
  const errorText = useErrorText();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const check = useMutation({
    mutationFn: () => checkTenantAppAdminEmail(tenantAppId, email.trim()),
  });
  const create = useMutation({
    mutationFn: () => createTenantAppAdmin(tenantAppId, { email: email.trim(), name: name.trim() }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tenant-app-admins", tenantAppId] });
      onDone();
    },
  });

  const state = check.data ?? null;
  const canCheck = EMAIL_FORMAT.test(email.trim()) && !check.isPending;
  const canInvite = state === "Available" || state === "Invited";

  return {
    email,
    onEmailChange: (value: string) => {
      setEmail(value);
      check.reset();
      create.reset();
    },
    name,
    onNameChange: setName,
    state,
    canCheck,
    isChecking: check.isPending,
    canInvite,
    isInviting: create.isPending,
    onSubmit: () => {
      if (canInvite) create.mutate();
      else if (canCheck) check.mutate();
    },
    errorMessage: errorText(check.error ?? create.error),
  };
}
