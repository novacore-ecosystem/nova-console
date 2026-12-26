import type { PermissionDefinition } from "@novacore-ecosystem/frontend-next-shadcn";

import type { AccountPermissionDto } from "@/services/account-role";

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1).replace(/-/g, " ");
}

/** `"account-service:roles:view"` becomes group `account-service:roles`, label `View` */
export function toPermissionDefinitions(permissions: AccountPermissionDto[]): PermissionDefinition[] {
  return permissions.map(({ key }) => {
    const parts = key.split(":");
    const action = parts.pop() ?? key;
    const group = parts.join(":") || key;
    return { id: key, translationKey: capitalize(action), group, groupTranslationKey: capitalize(group) };
  });
}
