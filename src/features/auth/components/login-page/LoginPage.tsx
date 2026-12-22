"use client";

import { Button, FormField, Input, PasswordInput } from "@novacore-ecosystem/frontend-next-shadcn";
import { AlertCircle, Info } from "lucide-react";

import { Form, useFormErrorText } from "@/shared/forms";
import { useAppTranslation } from "@/shared/i18n";
import { LoginBrandPanel, LoginLogo } from "./components";
import { useLoginPage } from "./useLoginPage";

export function LoginPage() {
  const { t } = useAppTranslation();
  const fieldError = useFormErrorText();
  const { form, onSubmit, isSubmitting, errorMessage, signOutReason } = useLoginPage();
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1.15fr_1fr]">
      <LoginBrandPanel />

      <main className="relative flex items-center justify-center overflow-hidden px-6 py-12">
        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl lg:hidden" />

        <div className="relative w-full max-w-sm space-y-8">
          <div className="flex items-center gap-3 lg:hidden">
            <LoginLogo />
            <span className="text-lg font-semibold tracking-tight">{t("app.name", "Nova Console")}</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">{t("auth.login.title", "Welcome back")}</h1>
            <p className="text-sm text-muted-foreground">
              {t("auth.login.subtitle", "Sign in with your operator account to continue.")}
            </p>
          </div>

          <Form form={form} onSubmit={onSubmit} className="grid gap-5">
            <FormField
              label={t("auth.login.username", "Username")}
              htmlFor="username"
              error={fieldError(errors.username?.message)}
            >
              <Input
                id="username"
                type="text"
                autoComplete="username"
                autoFocus
                invalid={!!errors.username}
                {...register("username")}
              />
            </FormField>
            <FormField
              label={t("auth.login.password", "Password")}
              htmlFor="password"
              error={fieldError(errors.password?.message)}
            >
              <PasswordInput
                id="password"
                autoComplete="current-password"
                invalid={!!errors.password}
                {...register("password")}
              />
            </FormField>

            {signOutReason === "passwordChanged" ? (
              <p role="status" className="flex items-start gap-2 rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                {t("auth.login.passwordChanged", "Your password was changed. Please sign in again.")}
              </p>
            ) : null}
            {errorMessage ? (
              <p role="alert" className="flex items-start gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {errorMessage}
              </p>
            ) : null}

            <Button type="submit" size="lg" loading={isSubmitting} className="w-full">
              {t("auth.login.submit", "Sign in")}
            </Button>
          </Form>

          <p className="text-center text-xs text-muted-foreground">
            {t("auth.login.help", "Trouble signing in? Contact a platform administrator.")}
          </p>
        </div>
      </main>
    </div>
  );
}
