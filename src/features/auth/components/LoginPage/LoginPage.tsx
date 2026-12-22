"use client";

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  FormField,
  Input,
  PasswordInput,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { Form, useFormErrorText } from "@/shared/forms";
import { useAppTranslation } from "@/shared/i18n";
import { useLoginPage } from "@/features/auth/components/LoginPage/useLoginPage";

export function LoginPage() {
  const { t } = useAppTranslation();
  const fieldError = useFormErrorText();
  const { form, onSubmit, isSubmitting, errorMessage, signOutReason } = useLoginPage();
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Card style={{ width: 360 }}>
        <CardHeader>
          <CardTitle>{t("app.name", "Nova Console")}</CardTitle>
        </CardHeader>
        <CardContent>
          <Form form={form} onSubmit={onSubmit} className="grid gap-4">
            <FormField
              label={t("auth.login.username", "Username")}
              htmlFor="username"
              error={fieldError(errors.username?.message)}
            >
              <Input
                id="username"
                type="text"
                autoComplete="username"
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
              <p role="status" className="text-sm text-muted-foreground">
                {t(
                  "auth.login.passwordChanged",
                  "Your password was changed. Please sign in again.",
                )}
              </p>
            ) : null}
            {errorMessage ? (
              <p role="alert" className="text-sm text-destructive">
                {errorMessage}
              </p>
            ) : null}
            <Button type="submit" loading={isSubmitting} className="w-full">
              {t("auth.login.submit", "Sign in")}
            </Button>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
