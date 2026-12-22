"use client";

import { useSetAppActiveMutation } from "@/features/app/api/app.queries";
import type { AppSummaryDto } from "@/services/app";

export function useAppActions(app: AppSummaryDto) {
  const mutation = useSetAppActiveMutation(app.id);

  return {
    toggleActive: () => mutation.mutate(!app.isActive),
    isToggling: mutation.isPending,
  };
}
