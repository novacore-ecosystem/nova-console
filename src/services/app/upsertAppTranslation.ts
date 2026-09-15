import type { ApiResponse } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/app/_base";

export interface UpsertAppTranslationInput {
  languageCode: string;
  displayName: string;
  description?: string | null;
}

/**
 * `PUT /auth/apps/{id}/translations` — real endpoint, `app:manage`. Upserts by
 * `languageCode` — matching row's `displayName`/`description` are replaced, otherwise a
 * new translation is created. Does not return the updated resource; re-fetch `getApp` to
 * see the change.
 */
export async function upsertAppTranslation(id: string, input: UpsertAppTranslationInput): Promise<void> {
  const response = await httpClient.put<ApiResponse<object>>(`${BASE_PATH}/${id}/translations`, input);
  unwrapApiResponse(response);
}
