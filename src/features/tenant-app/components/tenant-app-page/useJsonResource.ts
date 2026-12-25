"use client";

import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";

import { BASE_LANGUAGE, getResource, mergeResource, type ConfigOwner, type ResourceDto } from "@/services/tenant-app";
import { buildMergePatch } from "@/shared/lib/json/merge-patch";
import { useErrorText } from "@/shared/i18n";

export type ResourcePart = "configuration" | "dictionary";

const pretty = (json: string) => JSON.stringify(JSON.parse(json || "{}"), null, 2);

/**
 * The shared content (`base`) is read from the base fields. A language the server did not use
 * has nothing stored yet, so the editor starts empty instead of showing the default language.
 */
function storedJson(data: ResourceDto, language: string, part: ResourcePart): string {
  if (language === BASE_LANGUAGE)
    return part === "configuration" ? data.baseConfigurationJson : data.baseDictionaryJson;
  if (data.language !== language) return "{}";
  return part === "configuration" ? data.configurationJson : data.dictionaryJson;
}

/**
 * One part (configuration or dictionary) of one language. Reads fresh on every mount or language
 * change and saves only the keys that differ from what was read.
 */
export function useJsonResource(
  owner: ConfigOwner,
  tenantAppId: string,
  language: string,
  part: ResourcePart,
  onDirtyChange: (dirty: boolean) => void,
) {
  const errorText = useErrorText();
  const query = useQuery({
    queryKey: ["config-resource", owner, tenantAppId, language, part],
    queryFn: () => getResource(owner, tenantAppId, language === BASE_LANGUAGE ? "en" : language),
    gcTime: 0,
    staleTime: 0,
  });

  const stored = query.data ? pretty(storedJson(query.data, language, part)) : null;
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

  // a closed panel holds no edits, so leaving it never asks to discard
  useEffect(() => () => onDirtyChange(false), [onDirtyChange]);

  const save = useMutation({
    mutationFn: () => mergeResource(owner, tenantAppId, language, { [part]: patch ?? {} }),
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
    isSaved: save.isSuccess,
    error: errorText(save.error),
  };
}
