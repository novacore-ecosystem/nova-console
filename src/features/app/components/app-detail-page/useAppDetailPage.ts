"use client";

import { useRouter, useSearchParams } from "next/navigation";

import { useAppQuery } from "@/features/app/api/app.queries";

export type AppDetailAction = "detail" | "update";

/** `action` is query-param-driven per the App Page architecture (insert/update/detail) — default is `"detail"`. */
export function useAppDetailPage(appId: string) {
  const appQuery = useAppQuery(appId);
  const router = useRouter();
  const searchParams = useSearchParams();
  const action: AppDetailAction = searchParams.get("action") === "update" ? "update" : "detail";

  return {
    app: appQuery.data ?? null,
    isLoading: appQuery.isLoading,
    isError: appQuery.isError,
    action,
    startEditing: () => router.push(`/apps/${appId}?action=update`),
    stopEditing: () => router.replace(`/apps/${appId}`),
  };
}
