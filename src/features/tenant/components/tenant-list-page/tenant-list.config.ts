import { CriteriaOperators } from "@novacore-ecosystem/frontend-foundation";
import type { FilterFieldConfig, SortFieldConfig } from "@novacore-ecosystem/frontend-next-shadcn";

import type { AppTranslate } from "@/shared/i18n";

/**
 * Drives `AdvancedFilter`/`AdvancedSort`/`ColumnVisibility` on the Tenant list — the
 * reference "enterprise list page" for this design system pass. `field` values must match
 * `TenantSummaryDto`'s own property names exactly (`applyCriteriaFilters`/
 * `applyCriteriaSorts` read `row[field]` directly). Labels are built from `t` so they follow
 * the active locale; `field`/column `id` values are stable identifiers and never translated.
 */
export function buildTenantFilterFields(t: AppTranslate): FilterFieldConfig[] {
  return [
    { field: "name", label: t("tenant.list.fields.name", "Name"), type: "string", operators: [CriteriaOperators.Contains, CriteriaOperators.Eq, CriteriaOperators.StartsWith] },
    { field: "code", label: t("tenant.list.fields.code", "Code"), type: "string", operators: [CriteriaOperators.Contains, CriteriaOperators.Eq, CriteriaOperators.StartsWith] },
    { field: "isActive", label: t("tenant.list.fields.status", "Status"), type: "boolean", operators: [CriteriaOperators.Eq] },
  ];
}

export function buildTenantSortFields(t: AppTranslate): SortFieldConfig[] {
  return [
    { field: "name", label: t("tenant.list.fields.name", "Name"), quickSort: true },
    { field: "code", label: t("tenant.list.fields.code", "Code"), quickSort: true },
    { field: "isActive", label: t("tenant.list.fields.status", "Status"), quickSort: false },
  ];
}

export function buildTenantColumns(t: AppTranslate) {
  return [
    { id: "code", label: t("tenant.list.fields.code", "Code") },
    { id: "name", label: t("tenant.list.fields.name", "Name") },
    { id: "status", label: t("tenant.list.fields.status", "Status") },
  ];
}
