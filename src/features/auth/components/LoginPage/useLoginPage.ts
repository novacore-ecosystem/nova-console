"use client";

import { useRouter } from "next/navigation";
import { HttpError, translateError } from "@novacore/frontend-foundation";

import { useAppForm } from "@/shared/forms";
import { useLocale } from "@/shared/i18n";
import { useSessionStore } from "@/shared/stores/session.store";
import { useLoginMutation } from "@/features/auth/api/auth.queries";
import { loginSchema, type LoginFormValues } from "@/features/auth/auth.schema";

export function useLoginPage() {
  const router = useRouter();
  const { locale } = useLocale();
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

  const errorMessage = loginMutation.error
    ? translateError(
        loginMutation.error instanceof HttpError
          ? { messageCode: loginMutation.error.code, message: loginMutation.error.message }
          : { message: String(loginMutation.error) },
        { locale },
      )
    : null;

  return {
    form,
    onSubmit,
    isSubmitting: loginMutation.isPending,
    errorMessage,
    signOutReason,
  };
}
