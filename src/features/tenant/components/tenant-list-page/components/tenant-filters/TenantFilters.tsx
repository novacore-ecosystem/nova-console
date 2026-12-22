import type { CriteriaFilter, CriteriaSort } from "@novacore-ecosystem/frontend-foundation";
import {
  AdvancedFilter,
  AdvancedSort,
  ColumnVisibility,
  FilterToolbar,
  SearchInput,
} from "@novacore-ecosystem/frontend-next-shadcn";
import { useTenantFilters } from "./useTenantFilters";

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

export function TenantFilters(props: TenantFiltersProps) {
  const {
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
  } = props;
  const { t, filterFields, sortFields, columns } = useTenantFilters(props);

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
