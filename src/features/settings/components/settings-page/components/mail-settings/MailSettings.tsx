"use client";

import {
  Button,
  FormField,
  FormSection,
  Input,
  Skeleton,
  StatusBadge,
  Switch,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { LoadUnavailable } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { useMailSettings } from "./useMailSettings";

/** How the platform sends email, with a test send */
export function MailSettings() {
  const { t } = useAppTranslation();
  const {
    isLoading,
    isUnavailable,
    isRetrying,
    onRetry,
    isSaved,
    isSending,
    hasApiKey,
    isEnabled,
    senderEmail,
    senderName,
    apiKey,
    isSenderValid,
    onEnabledChange,
    onSenderEmailChange,
    onSenderNameChange,
    onApiKeyChange,
    canSave,
    onSave,
    isSaving,
    isSaveDone,
    saveError,
    recipient,
    onRecipientChange,
    canTest,
    hasUnsavedChanges,
    onTest,
    isTesting,
    testOutcome,
    testError,
  } = useMailSettings();

  if (isLoading) return <Skeleton className="h-64 w-full" />;

  if (isUnavailable)
    return <LoadUnavailable isRetrying={isRetrying} onRetry={onRetry} />;

  return (
    <div className="space-y-4">
      <FormSection
        title={t("settings.mail.title", "Email delivery")}
        description={t("settings.mail.description", "How the platform sends email, through Resend.")}
      >
        <StatusBadge
          tone={isSending ? "success" : "neutral"}
          label={isSending
            ? t("settings.mail.sending", "Sending")
            : t("settings.mail.notSending", "Not sending")}
        />
        {!isSaved ? (
          <p className="text-sm text-muted-foreground">
            {t("settings.mail.notSaved", "Nothing saved yet, the service uses its own configuration.")}
          </p>
        ) : null}
        <label className="flex items-center gap-3 text-sm">
          <Switch checked={isEnabled} onCheckedChange={onEnabledChange} />
          {t("settings.mail.enabled", "Send email")}
        </label>
        <FormField label={t("settings.mail.apiKey", "API key")} htmlFor="mail-api-key">
          <Input
            id="mail-api-key"
            type="password"
            autoComplete="new-password"
            value={apiKey}
            placeholder={hasApiKey
              ? t("settings.mail.apiKeyStored", "Stored, type to replace")
              : t("settings.mail.apiKeyMissing", "No key stored")}
            onChange={event => onApiKeyChange(event.target.value)}
          />
        </FormField>
        <FormField label={t("settings.mail.senderEmail", "Sender email")} htmlFor="mail-sender-email">
          <Input
            id="mail-sender-email"
            type="email"
            autoComplete="off"
            value={senderEmail}
            aria-invalid={!isSenderValid}
            onChange={event => onSenderEmailChange(event.target.value)}
          />
        </FormField>
        <FormField label={t("settings.mail.senderName", "Sender name")} htmlFor="mail-sender-name">
          <Input
            id="mail-sender-name"
            autoComplete="off"
            maxLength={100}
            value={senderName}
            onChange={event => onSenderNameChange(event.target.value)}
          />
        </FormField>
        <div className="flex items-center gap-3">
          <Button disabled={!canSave} loading={isSaving} onClick={onSave}>
            {t("common.actions.save", "Save")}
          </Button>
          {isSaveDone ? (
            <p role="status" className="text-sm text-emerald-600">
              {t("settings.mail.saved", "Saved.")}
            </p>
          ) : null}
          {saveError ? <p role="alert" className="text-sm text-destructive">{saveError}</p> : null}
        </div>
      </FormSection>

      <FormSection
        title={t("settings.mail.testTitle", "Test send")}
        description={t("settings.mail.testDescription", "Sends one email with the saved settings.")}
      >
        <FormField label={t("settings.mail.testRecipient", "Send to")} htmlFor="mail-test-recipient">
          <Input
            id="mail-test-recipient"
            type="email"
            value={recipient}
            onChange={event => onRecipientChange(event.target.value)}
          />
        </FormField>
        <div className="flex items-center gap-3">
          <Button variant="outline" disabled={!canTest} loading={isTesting} onClick={onTest}>
            {t("settings.mail.test", "Send test")}
          </Button>
          {hasUnsavedChanges ? (
            <p className="text-sm text-muted-foreground">
              {t("settings.mail.saveFirst", "Save your changes first.")}
            </p>
          ) : null}
          {testOutcome?.isSent ? (
            <p role="status" className="text-sm text-emerald-600">
              {t("settings.mail.testSent", "Sent.")}
            </p>
          ) : null}
          {testOutcome?.isDisabled ? (
            <p role="alert" className="text-sm text-destructive">
              {t("settings.mail.testDisabled", "Sending is switched off.")}
            </p>
          ) : null}
          {testOutcome?.error ? (
            <p role="alert" className="text-sm text-destructive">{testOutcome.error}</p>
          ) : null}
          {testError ? <p role="alert" className="text-sm text-destructive">{testError}</p> : null}
        </div>
      </FormSection>
    </div>
  );
}
