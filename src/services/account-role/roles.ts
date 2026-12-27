import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { asClient, BASE_PATH } from "./_base";
import type { AccountPermissionDto, RoleDetailDto, RoleDto } from "./types";

/** `GET /accounts/admin/roles`, `account-service:roles:view`. Roles of the app the client key belongs to. */
export async function listRoles(clientKey: string): Promise<RoleDto[]> {
  const response = await httpClient.get<ApiResponse<RoleDto[]>>(`${BASE_PATH}/roles`, asClient(clientKey));
  return unwrapApiResponse(response);
}

/** `GET /accounts/admin/roles/{id}`, `account-service:roles:view`. */
export async function getRole(clientKey: string, id: string): Promise<RoleDetailDto> {
  const response = await httpClient.get<ApiResponse<RoleDetailDto>>(`${BASE_PATH}/roles/${id}`, asClient(clientKey));
  return unwrapApiResponse(response);
}

/** `GET /accounts/admin/permissions`, `permission:view`. The permission catalog of the account service. */
export async function listAccountPermissions(clientKey: string): Promise<AccountPermissionDto[]> {
  const response = await httpClient.get<ApiResponse<AccountPermissionDto[]>>(
    `${BASE_PATH}/permissions`,
    asClient(clientKey),
  );
  return unwrapApiResponse(response);
}

/** `PUT /accounts/admin/roles/{id}/permissions`, `account-service:roles:assign-permission`. Replaces the whole list. */
export async function setRolePermissions(clientKey: string, id: string, permissions: string[]): Promise<void> {
  const response = await httpClient.put<ApiResponse<object>>(
    `${BASE_PATH}/roles/${id}/permissions`,
    { permissions },
    asClient(clientKey),
  );
  unwrapApiResponse(response);
}
