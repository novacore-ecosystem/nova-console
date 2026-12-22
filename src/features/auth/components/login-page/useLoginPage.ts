"use client";

import { useRouter } from "next/navigation";

import { useAppForm } from "@/shared/forms";
import { useErrorText } from "@/shared/i18n/useErrorText";
import { useSessionStore } from "@/shared/stores/session.store";
import { useLoginMutation } from "@/features/auth/api/auth.queries";
import { loginSchema, type LoginFormValues } from "@/features/auth/auth.schema";

export function useLoginPage() {
  const router = useRouter();
  const errorText = useErrorText();
  const form = useAppForm(loginSchema, { defaultValues: { username: "", password: "" } });
  const loginMutation = useLoginMutation();
  const signOutReason = useSessionStore((state) => state.signOutReason);

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await loginMutation.mutateAsync(values);
      router.replace("/");
    } catch {
      // surfaced via errorMessage below
    }
  };

  const errorMessage = errorText(loginMutation.error);

  return {
    form,
    onSubmit,
    isSubmitting: loginMutation.isPending,
    errorMessage,
    signOutReason,
  };
}
