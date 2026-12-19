"use client";

import { useState } from "react";

import { useSetTenantStatusMutation } from "@/features/tenant/api/tenant.queries";
import type { TenantStatus } from "@/services/tenant";
import { useErrorText } from "@/shared/i18n";

export function useTenantStatusActions(tenantId: string) {
  const errorText = useErrorText();
  const [target, setTarget] = useState<TenantStatus | null>(null);
  const mutation = useSetTenantStatusMutation(tenantId);

  const request = (status: TenantStatus) => {
    mutation.reset();
    if (status === "Active") void mutation.mutateAsync(status);
    else setTarget(status);
  };

  const confirm = async () => {
    if (!target) return;
    await mutation.mutateAsync(target);
    setTarget(null);
  };

  return {
    target,
    request,
    confirm,
    cancel: () => setTarget(null),
    isPending: mutation.isPending,
    error: errorText(mutation.error),
  };
}
