import type { ApiResponse } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { env } from "@/shared/lib/env";
import { BASE_PATH } from "@/services/auth/_base";

/** Mirrors Auth.API's `LoginRequest(string Email, string Password)`. */
export interface LoginRequestDto {
  email: string;
  password: string;
}

/**
 * `POST /auth/login`. Sets HTTP-only session cookies; the response body carries no
 * token (see docs/reference/domain-mapping.md — authentication). Requires
 * X-Tenant-Client-Key to resolve which tenant is being logged into. `X-App-Key` (the
 * App's Code, see `env.appCode`'s doc comment) is only sent when configured — omitting
 * it entirely when unset keeps this byte-for-byte identical to the pre-App-feature
 * request, rather than sending an empty header value.
 */
export async function login(request: LoginRequestDto): Promise<void> {
  const headers: Record<string, string> = { "X-Tenant-Client-Key": env.rootClientKey };
  if (env.appCode) {
    headers["X-App-Key"] = env.appCode;
  }

  const response = await httpClient.post<ApiResponse<object>>(`${BASE_PATH}/login`, request, { headers });
  unwrapApiResponse(response);
}
