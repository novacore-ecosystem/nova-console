import { CriteriaOperators } from "@novacore/frontend-foundation";
import type { FilterFieldConfig, SortFieldConfig } from "@novacore/frontend-next-shadcn";

/**
 * Drives `AdvancedFilter`/`AdvancedSort` on the Dead Letter list. Unlike Tenant List, this
 * is the app's first genuine server-side consumer of the `CriteriaRequest` contract —
 * `field` values must match `DeadLetterListItemDto`'s own property names exactly, since
 * they're sent straight through to `POST /{service}/deadletters/search`, not evaluated
 * client-side.
 */
export const DEAD_LETTER_FILTER_FIELDS: FilterFieldConfig[] = [
  {
    field: "consumerName",
    label: "Consumer",
    type: "string",
    operators: [CriteriaOperators.Contains, CriteriaOperators.Eq, CriteriaOperators.StartsWith],
  },
  {
    field: "topic",
    label: "Topic",
    type: "string",
    operators: [CriteriaOperators.Contains, CriteriaOperators.Eq, CriteriaOperators.StartsWith],
  },
  {
    field: "retryCount",
    label: "Retry count",
    type: "number",
    operators: [CriteriaOperators.Eq, CriteriaOperators.Gt, CriteriaOperators.Gte, CriteriaOperators.Lt, CriteriaOperators.Lte],
  },
  {
    field: "createdAt",
    label: "Created",
    type: "date",
    operators: [CriteriaOperators.Gt, CriteriaOperators.Gte, CriteriaOperators.Lt, CriteriaOperators.Lte, CriteriaOperators.Between],
  },
];

export const DEAD_LETTER_SORT_FIELDS: SortFieldConfig[] = [
  { field: "createdAt", label: "Created", quickSort: true },
  { field: "retryCount", label: "Retry count", quickSort: true },
  { field: "consumerName", label: "Consumer", quickSort: true },
  { field: "topic", label: "Topic", quickSort: true },
];
