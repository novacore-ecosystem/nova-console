import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type { ConfigOwnerDto, RegistrationSettings, ResourceDto, TenantAppDetailDto } from "./types";

/** Levels that hold config: an app, or the grant of an app to a tenant */
export type ConfigOwner = "apps" | "tenant-apps";

const base = (owner: ConfigOwner, id: string) => `/tenancy/admin/${owner}/${id}`;

/** `GET /tenancy/admin/tenant-apps/{id}`, `tenant-service:tenants:view`. */
export async function getTenantApp(id: string): Promise<TenantAppDetailDto> {
  const response = await httpClient.get<ApiResponse<TenantAppDetailDto>>(base("tenant-apps", id));
  return unwrapApiResponse(response);
}

/** `GET /tenancy/admin/{owner}/{id}`; both levels carry `settingsJson` and `languages`. */
export async function getConfigOwner(owner: ConfigOwner, id: string): Promise<ConfigOwnerDto> {
  const response = await httpClient.get<ApiResponse<ConfigOwnerDto>>(base(owner, id));
  return unwrapApiResponse(response);
}

/** `PATCH .../settings/registration`, `tenant-service:tenants:update`. A null or missing property keeps the stored value. */
export async function patchRegistration(
  owner: ConfigOwner,
  id: string, patch: RegistrationSettings): Promise<void> {
  const response = await httpClient.patch<ApiResponse<unknown>>(`${base(owner, id)}/settings/registration`, patch);
  unwrapApiResponse(response);
}

/** `DELETE .../settings/registration`, `tenant-service:tenants:update`. The level above decides again. */
export async function resetRegistration(
  owner: ConfigOwner,
  id: string): Promise<void> {
  const response = await httpClient.delete<ApiResponse<unknown>>(`${base(owner, id)}/settings/registration`);
  unwrapApiResponse(response);
}

/** Path value that targets the content shared by every language */
export const BASE_LANGUAGE = "base";

/**
 * `GET .../resources`, `tenant-service:tenants:view`. The language travels in `Accept-Language`; the server
 * answers with the language it used, which is the default one when this one is not supported.
 */
export async function getResource(
  owner: ConfigOwner,
  id: string, language: string): Promise<ResourceDto> {
  const response = await httpClient.get<ApiResponse<ResourceDto>>(`${base(owner, id)}/resources`, {
    headers: { "Accept-Language": language },
  });
  return unwrapApiResponse(response);
}

/** `PATCH .../resources/{language}`, `tenant-service:tenants:update`. `base` targets the shared content; objects merge, a null removes its key. */
export async function mergeResource(
  owner: ConfigOwner,
  id: string,
  language: string,
  patch: { configuration?: object; dictionary?: object },
): Promise<void> {
  const response = await httpClient.patch<ApiResponse<unknown>>(`${base(owner, id)}/resources/${language}`, patch);
  unwrapApiResponse(response);
}

/** `PATCH .../settings/language`, `tenant-service:tenants:update`. A missing property keeps the stored value. */
export async function patchLanguage(
  owner: ConfigOwner,
  id: string, patch: { defaultLanguage?: string | null }): Promise<void> {
  const response = await httpClient.patch<ApiResponse<unknown>>(`${base(owner, id)}/settings/language`, patch);
  unwrapApiResponse(response);
}

/** `DELETE .../settings/language`, `tenant-service:tenants:update`. The app decides again. */
export async function resetLanguage(
  owner: ConfigOwner,
  id: string): Promise<void> {
  const response = await httpClient.delete<ApiResponse<unknown>>(`${base(owner, id)}/settings/language`);
  unwrapApiResponse(response);
}

/** `DELETE .../resources/{language}`, `tenant-service:tenants:update`. Removes the content of one language. */
export async function removeResource(
  owner: ConfigOwner,
  id: string,
  language: string): Promise<void> {
  const response = await httpClient.delete<ApiResponse<unknown>>(`${base(owner, id)}/resources/${language}`);
  unwrapApiResponse(response);
}
