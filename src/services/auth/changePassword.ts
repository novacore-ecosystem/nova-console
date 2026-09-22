import { UserEndpoints, type ChangePasswordRequest } from "@novacore/frontend-foundation";

import { httpClient } from "@/shared/lib/api/client";

export type ChangePasswordRequestDto = ChangePasswordRequest;

/**
 * `UserEndpoints.changePassword` (`@novacore/frontend-foundation`) — `POST /auth/reset-password`
 * (authenticated). On success the backend revokes every session for the account AND clears the
 * caller's own cookies, so the caller is signed out afterwards — callers must treat a resolved
 * promise as "session ended".
 */
export async function changePassword(request: ChangePasswordRequestDto): Promise<void> {
  await httpClient.execute(UserEndpoints.changePassword, request);
}
