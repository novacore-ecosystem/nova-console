import { CriteriaOperators } from "@novacore-ecosystem/frontend-foundation";
import type { FilterFieldConfig, SortFieldConfig } from "@novacore-ecosystem/frontend-next-shadcn";

import type { AppTranslate } from "@/shared/i18n";

/**
 * Drives `AdvancedFilter`/`AdvancedSort` on the Dead Letter list. Unlike Tenant List, this
 * is the app's first genuine server-side consumer of the `CriteriaRequest` contract —
 * `field` values must match `DeadLetterListItemDto`'s own property names exactly, since
 * they're sent straight through to `POST /{service}/deadletters/search`, not evaluated
 * client-side. Labels are built from `t` so they follow the active locale.
 */
export function buildDeadLetterFilterFields(t: AppTranslate): FilterFieldConfig[] {
  return [
    {
      field: "consumerName",
      label: t("deadLetter.fields.consumer", "Consumer"),
      type: "string",
      operators: [CriteriaOperators.Contains, CriteriaOperators.Eq, CriteriaOperators.StartsWith],
    },
    {
      field: "topic",
      label: t("deadLetter.fields.topic", "Topic"),
      type: "string",
      operators: [CriteriaOperators.Contains, CriteriaOperators.Eq, CriteriaOperators.StartsWith],
    },
    {
      field: "retryCount",
      label: t("deadLetter.fields.retryCount", "Retry count"),
      type: "number",
      operators: [CriteriaOperators.Eq, CriteriaOperators.Gt, CriteriaOperators.Gte, CriteriaOperators.Lt, CriteriaOperators.Lte],
    },
    {
      field: "createdAt",
      label: t("deadLetter.fields.created", "Created"),
      type: "date",
      operators: [CriteriaOperators.Gt, CriteriaOperators.Gte, CriteriaOperators.Lt, CriteriaOperators.Lte, CriteriaOperators.Between],
    },
  ];
}

export function buildDeadLetterSortFields(t: AppTranslate): SortFieldConfig[] {
  return [
    { field: "createdAt", label: t("deadLetter.fields.created", "Created"), quickSort: true },
    { field: "retryCount", label: t("deadLetter.fields.retryCount", "Retry count"), quickSort: true },
    { field: "consumerName", label: t("deadLetter.fields.consumer", "Consumer"), quickSort: true },
    { field: "topic", label: t("deadLetter.fields.topic", "Topic"), quickSort: true },
  ];
}
