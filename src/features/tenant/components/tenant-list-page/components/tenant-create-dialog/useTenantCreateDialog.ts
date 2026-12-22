"use client";

import { useRouter } from "next/navigation";

export function useTenantCreateDialog(onClose: () => void) {
  const router = useRouter();

  return {
    onCreated: (tenantId: string) => {
      onClose();
      router.push(`/tenants/${tenantId}`);
    },
  };
}
