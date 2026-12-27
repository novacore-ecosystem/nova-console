"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useErrorText } from "@/shared/i18n";
import {
  getMailSettings,
  saveMailSettings,
  sendTestMail,
} from "@/services/mail-settings";

const QUERY_KEY = ["mail-settings"];
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Draft {
  isEnabled?: boolean;
  senderEmail?: string;
  senderName?: string;
  apiKey?: string;
}

export function useMailSettings() {
  const errorText = useErrorText();
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<Draft>({});
  const [recipient, setRecipient] = useState("");

  const settings = useQuery({ queryKey: QUERY_KEY, queryFn: getMailSettings });

  const isEnabled = draft.isEnabled ?? settings.data?.isEnabled ?? false;
  const senderEmail = draft.senderEmail ?? settings.data?.senderEmail ?? "";
  const senderName = draft.senderName ?? settings.data?.senderName ?? "";
  const apiKey = draft.apiKey ?? "";
  const hasApiKey = settings.data?.hasApiKey ?? false;
  const isDirty = Object.keys(draft).length > 0;

  const save = useMutation({
    mutationFn: () =>
      saveMailSettings({
        isEnabled,
        senderEmail: senderEmail.trim(),
        senderName: senderName.trim(),
        apiKey: apiKey.trim() || null,
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: QUERY_KEY });
      setDraft({});
    },
  });
  const test = useMutation({
    mutationFn: () => sendTestMail(recipient.trim()),
  });

  const isSenderValid = !senderEmail.trim() || EMAIL_FORMAT.test(senderEmail.trim());
  const isComplete = Boolean(senderEmail.trim()) && (hasApiKey || Boolean(apiKey.trim()));
  const change = (next: Draft) => {
    save.reset();
    setDraft(current => ({ ...current, ...next }));
  };

  return {
    isLoading: settings.isPending,
    isUnavailable: settings.isError,
    isRetrying: settings.isFetching,
    onRetry: () => void settings.refetch(),
    isSaved: settings.data?.isSaved ?? false,
    isSending: settings.data?.isEnabled ?? false,
    hasApiKey,
    isEnabled,
    senderEmail,
    senderName,
    apiKey,
    isSenderValid,
    onEnabledChange: (value: boolean) => change({ isEnabled: value }),
    onSenderEmailChange: (value: string) => change({ senderEmail: value }),
    onSenderNameChange: (value: string) => change({ senderName: value }),
    onApiKeyChange: (value: string) => change({ apiKey: value }),
    canSave: isDirty && isSenderValid && (!isEnabled || isComplete) && !save.isPending,
    onSave: () => save.mutate(),
    isSaving: save.isPending,
    isSaveDone: save.isSuccess,
    saveError: errorText(save.error),
    recipient,
    onRecipientChange: (value: string) => {
      test.reset();
      setRecipient(value);
    },
    canTest: !isDirty && EMAIL_FORMAT.test(recipient.trim()) && !test.isPending,
    hasUnsavedChanges: isDirty,
    onTest: () => test.mutate(),
    isTesting: test.isPending,
    testOutcome: test.data ?? null,
    testError: errorText(test.error),
  };
}
