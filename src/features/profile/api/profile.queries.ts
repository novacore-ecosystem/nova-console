"use client";

import { useMutation } from "@tanstack/react-query";

import { changePassword } from "@/services/auth";
import { useEndSession } from "@/features/auth";
import type { ChangePasswordFormValues } from "@/features/profile/profile.schema";

/**
 * A successful change revokes every session server-side and clears this browser's cookies too, so the
 * only correct follow-up is ending the local session — not refreshing tokens that no longer exist.
 */
export function useChangePasswordMutation() {
  const endSession = useEndSession();

  return useMutation({
    mutationFn: (values: ChangePasswordFormValues) =>
      changePassword({ currentPassword: values.currentPassword, newPassword: values.newPassword }),
    onSuccess: () => endSession("passwordChanged"),
  });
}
