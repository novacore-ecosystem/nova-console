"use client";

import { useState } from "react";

import { useRotateTenantClientMutation } from "@/features/tenant/api/tenant.queries";
import type { TenantClientRotationDto } from "@/services/tenant";
import { useErrorText } from "@/shared/i18n";

export function useTenantClientRotateAction(tenantId: string) {
  const errorText = useErrorText();
  const [isConfirmOpen, setConfirmOpen] = useState(false);
  const [rotated, setRotated] = useState<TenantClientRotationDto | null>(null);
  const rotateMutation = useRotateTenantClientMutation(tenantId);

  const confirmRotate = async () => {
    const result = await rotateMutation.mutateAsync(undefined);
    setConfirmOpen(false);
    setRotated(result);
  };

  return {
    isConfirmOpen,
    openConfirm: () => setConfirmOpen(true),
    setConfirmOpen,
    confirmRotate,
    isRotating: rotateMutation.isPending,
    rotateError: errorText(rotateMutation.error),
    rotated,
    closeReveal: () => setRotated(null),
  };
}
