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

/** `GET /accounts/admin/members?search=`, `account-service:accounts:view`. First page of matches. */
export async function searchMembers(clientKey: string, search: string): Promise<MemberPageDto> {
  const response = await httpClient.get<ApiResponse<MemberPageDto>>(
    `${BASE_PATH}/members?search=${encodeURIComponent(search)}&pageSize=10`,
    asClient(clientKey),
  );
  return unwrapApiResponse(response);
}

/** `PUT /accounts/admin/members/{id}/roles`, `account-service:accounts:manage`. Applies a delta of role ids. */
export async function changeMemberRoles(
  clientKey: string,
  memberId: string,
  delta: { grant?: string[]; revoke?: string[] },
): Promise<void> {
  const response = await httpClient.put<ApiResponse<unknown>>(
    `${BASE_PATH}/members/${memberId}/roles`,
    delta,
    asClient(clientKey),
  );
  unwrapApiResponse(response);
}
