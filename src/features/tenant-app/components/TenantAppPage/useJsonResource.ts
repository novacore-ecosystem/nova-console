"use client";

import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";

import { getResource, mergeResource } from "@/services/tenant-app";
import { buildMergePatch } from "@/shared/lib/json/merge-patch";
import { useErrorText } from "@/shared/i18n";

export type ResourcePart = "configuration" | "dictionary";

const pretty = (json: string) => JSON.stringify(JSON.parse(json || "{}"), null, 2);

/**
 * One part (configuration or dictionary) of one language. Reads fresh on every mount or language
 * change and saves only the keys that differ from what was read.
 */
export function useJsonResource(
  tenantAppId: string,
  language: string | null,
  part: ResourcePart,
  onDirtyChange: (dirty: boolean) => void,
) {
  const errorText = useErrorText();
  const query = useQuery({
    queryKey: ["tenant-app-resource", tenantAppId, language, part],
    queryFn: () => getResource(tenantAppId, language),
    gcTime: 0,
    staleTime: 0,
  });

  const stored = query.data
    ? pretty(part === "configuration" ? query.data.configurationJson : query.data.dictionaryJson)
    : null;
  const [text, setText] = useState("");

  useEffect(() => {
    if (stored !== null) setText(stored);
  }, [stored]);

  const parsed = useMemo(() => {
    try {
      const value: unknown = JSON.parse(text);
      const isObject = typeof value === "object" && value !== null && !Array.isArray(value);
      return isObject ? { value: value as object } : { error: "object" as const };
    } catch {
      return { error: "syntax" as const };
    }
  }, [text]);

  const patch =
    stored !== null && "value" in parsed ? buildMergePatch(JSON.parse(stored), parsed.value) : null;
  const isDirty = stored !== null && text !== stored;

  useEffect(() => {
    onDirtyChange(isDirty);
  }, [isDirty, onDirtyChange]);

  const save = useMutation({
    mutationFn: () => mergeResource(tenantAppId, language, { [part]: patch ?? {} }),
    onSuccess: () => query.refetch(),
  });

  return {
    text,
    setText,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    parseError: "error" in parsed ? parsed.error : null,
    isDirty,
    canSave: isDirty && patch !== null && !("error" in parsed),
    discard: () => stored !== null && setText(stored),
    save: () => save.mutate(),
    isSaving: save.isPending,
    error: errorText(save.error),
  };
}
