import type { PermissionDefinition } from "@novacore-ecosystem/frontend-next-shadcn";

import { PERMISSION_VALUES } from "@/shared/authorization/permissions";
import { humanizePermissionKey } from "@/shared/authorization/humanizePermissionKey";

/**
 * The shared Access Control module's `permissions` prop expects application-owned display copy
 * resolved through `I18nProvider` (`translationKey`/`groupTranslationKey`). nova-console has never
 * had a per-permission-key translation dictionary — `humanizePermissionKey` already derives a
 * readable label algorithmically from the raw key (e.g. `"tenant:rotate-client"` -> `"Rotate
 * client"`), the same one `PermissionScopePanel`'s read-only summary uses. Passing that computed
 * label as the literal `translationKey` (rather than a real i18n key) reproduces the exact same
 * rendered text via the translator's `onMissingKey: "key"` default — no new dictionary needed, and
 * no change in what an admin actually sees.
 */
export const rootPermissionCatalog: PermissionDefinition[] = PERMISSION_VALUES.map((id) => {
  const { moduleId, moduleLabel, label } = humanizePermissionKey(id);
  return { id, translationKey: label, group: moduleId, groupTranslationKey: moduleLabel };
});
