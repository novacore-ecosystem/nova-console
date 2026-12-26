import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { asClient, BASE_PATH } from "./_base";
import type { MemberPageDto } from "./types";

/** `GET /accounts/admin/members?roleId=`, `account-service:accounts:view`. Holders of one role. */
export async function listRoleHolders(clientKey: string, roleId: string): Promise<MemberPageDto> {
  const response = await httpClient.get<ApiResponse<MemberPageDto>>(
    `${BASE_PATH}/members?roleId=${roleId}&pageSize=50`,
    asClient(clientKey),
  );
  return unwrapApiResponse(response);
}

/** `POST /accounts/admin/accounts/invitations`, `account-service:accounts:manage`. Emails a code to set a password. */
export async function inviteMember(
  clientKey: string,
  member: { email: string; name: string | null; roleIds: string[] },
): Promise<void> {
  const response = await httpClient.post<ApiResponse<unknown>>(
    `${BASE_PATH}/accounts/invitations`,
    member,
    asClient(clientKey),
  );
  unwrapApiResponse(response);
}
