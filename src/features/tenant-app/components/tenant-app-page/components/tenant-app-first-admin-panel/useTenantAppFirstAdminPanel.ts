"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import { useErrorText } from "@/shared/i18n";
import { createTenantAppFirstAdmin } from "@/services/tenant-app";

const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useTenantAppFirstAdminPanel(tenantAppId: string, isAppActive: boolean) {
  const errorText = useErrorText();
  const canManage = usePermissionCheck()(Permissions.Tenant.Manage);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const create = useMutation({
    mutationFn: () => createTenantAppFirstAdmin(tenantAppId, { email: email.trim(), name: name.trim() }),
    onSuccess: () => {
      setEmail("");
      setName("");
    },
  });

  const isEmailValid = EMAIL_FORMAT.test(email.trim());

  return {
    canManage,
    isAppActive,
    email,
    onEmailChange: setEmail,
    name,
    onNameChange: setName,
    canSubmit: isAppActive && isEmailValid && !create.isPending,
    onCreate: () => create.mutate(),
    isCreating: create.isPending,
    isCreated: create.isSuccess,
    errorMessage: errorText(create.error),
  };
}
