import { MeEndpoints, type ChangePasswordRequest } from "@novacore-ecosystem/frontend-foundation";

import { httpClient } from "@/shared/lib/api/client";

export type ChangePasswordRequestDto = ChangePasswordRequest;

/**
 * `MeEndpoints.changePassword` (`@novacore-ecosystem/frontend-foundation`) — `PUT /me/password`
 * (authenticated). On success the backend revokes every session for the account AND clears the
 * caller's own cookies, so the caller is signed out afterwards — callers must treat a resolved
 * promise as "session ended".
 */
export async function changePassword(request: ChangePasswordRequestDto): Promise<void> {
  await httpClient.execute(MeEndpoints.changePassword, request);
}
