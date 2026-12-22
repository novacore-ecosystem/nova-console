import type { CriteriaFilter, CriteriaSort } from "@novacore-ecosystem/frontend-foundation";
import { useMemo } from "react";
import { AdvancedFilter, AdvancedSort, ColumnVisibility, FilterToolbar, SearchInput } from "@novacore-ecosystem/frontend-next-shadcn";

import {
  buildTenantColumns,
  buildTenantFilterFields,
  buildTenantSortFields,
} from "@/features/tenant/components/TenantListPage/tenant-list.config";
import { useAppTranslation } from "@/shared/i18n";

export interface TenantFiltersProps {
  className: string | undefined;
  search: string;
  onSearchChange: (value: string) => void;
  isFetching: boolean;
  filters: CriteriaFilter[];
  onFiltersChange: (filters: CriteriaFilter[]) => void;
  sorts: CriteriaSort[];
  onSortsChange: (sorts: CriteriaSort[]) => void;
  hiddenColumns: string[];
  onHiddenColumnsChange: (hidden: string[]) => void;
  onClearHiddenColumns: () => void;
}

export function TenantFilters({
  className,
  search,
  onSearchChange,
  isFetching,
  filters,
  onFiltersChange,
  sorts,
  onSortsChange,
  hiddenColumns,
  onHiddenColumnsChange,
  onClearHiddenColumns,
}: TenantFiltersProps) {
  const { t } = useAppTranslation();
  const filterFields = useMemo(() => buildTenantFilterFields(t), [t]);
  const sortFields = useMemo(() => buildTenantSortFields(t), [t]);
  const columns = useMemo(() => buildTenantColumns(t), [t]);

  return (
    <FilterToolbar
      className={className}
      search={
        <SearchInput
          value={search}
          onValueChange={onSearchChange}
          placeholder={t("tenant.list.searchPlaceholder", "Search by name or code")}
          aria-busy={isFetching}
        />
      }
      filters={
        <>
          <AdvancedFilter
            fields={filterFields}
            value={filters}
            onApply={onFiltersChange}
            triggerLabel={t("common.filters.advanced", "Filter")}
          />
          <AdvancedSort
            fields={sortFields}
            value={sorts}
            onApply={onSortsChange}
            triggerLabel={t("common.sort.advanced", "Sort")}
          />
          <ColumnVisibility
            columns={columns}
            hidden={hiddenColumns}
            onHiddenChange={onHiddenColumnsChange}
            onClear={onClearHiddenColumns}
            triggerLabel={t("common.columns", "Columns")}
          />
        </>
      }
    />
  );
}
