import type { ApiResponse } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/auth/_base";

/** Mirrors Auth.API's `ResetPasswordRequest(string CurrentPassword, string NewPassword)`. */
export interface ChangePasswordRequestDto {
  currentPassword: string;
  newPassword: string;
}

/**
 * `POST /auth/reset-password` (authenticated). On success the backend revokes every session for the
 * account AND clears the caller's own cookies, so the caller is signed out afterwards — callers must
 * treat a resolved promise as "session ended".
 */
export async function changePassword(request: ChangePasswordRequestDto): Promise<void> {
  const response = await httpClient.post<ApiResponse<object>>(
    `${BASE_PATH}/reset-password`,
    request,
  );
  unwrapApiResponse(response);
}
