import type { HttpRequestOptions } from "@novacore-ecosystem/frontend-foundation";

export const BASE_PATH = "/accounts/admin";

/** Account service resolves tenant and app from the client key of the tenant app being managed */
export function asClient(clientKey: string): HttpRequestOptions {
  return { headers: { "x-tenant-client-key": clientKey } };
}
