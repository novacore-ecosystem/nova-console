import { MeEndpoints } from "@novacore-ecosystem/frontend-foundation";

import { httpClient } from "@/shared/lib/api/client";
import { Permissions } from "@/shared/authorization/permissions";

import { ACCOUNTS_PATH } from "./_base";

export interface CurrentUser {
  id: string;
  name: string;
  email?: string;
  roles: string[];
  permissions: string[];
  /** Media id of the avatar; the picture itself is not served yet */
  avatarUrl?: string;
}

/**
 * `GET /me` on the accounts service. The permission list comes from the account
 * itself, so the menu and the guards follow what the token can really do.
 * A root account always carries the root key even when the list omits it
 */
export async function getCurrentUser(): Promise<CurrentUser> {
  const me = await httpClient.execute({
    ...MeEndpoints.get,
    path: `${ACCOUNTS_PATH}${MeEndpoints.get.path}`,
  });
  const permissions = [...(me.permissions ?? [])];
  if (me.isRoot && !permissions.includes(Permissions.Root))
    permissions.push(Permissions.Root);

  return {
    id: me.id,
    name: me.displayName || me.username,
    email: me.email,
    roles: [...(me.roles ?? [])],
    permissions,
  };
}
