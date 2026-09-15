import type { CriteriaFilter, CriteriaSort } from "@novacore/frontend-foundation";
import { AdvancedFilter, AdvancedSort, FilterToolbar, SearchInput, Select } from "@novacore/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import {
  DEAD_LETTER_FILTER_FIELDS,
  DEAD_LETTER_SORT_FIELDS,
} from "@/features/dead-letter/components/DeadLetterListPage/dead-letter-list.config";
import { DEAD_LETTER_SERVICES, type DeadLetterService } from "@/services/dead-letter";

export interface DeadLetterFiltersProps {
  className?: string;
  service: DeadLetterService;
  onServiceChange: (service: DeadLetterService) => void;
  search: string;
  onSearchChange: (value: string) => void;
  isFetching: boolean;
  filters: CriteriaFilter[];
  onFiltersChange: (filters: CriteriaFilter[]) => void;
  sorts: CriteriaSort[];
  onSortsChange: (sorts: CriteriaSort[]) => void;
}

export function DeadLetterFilters({
  className,
  service,
  onServiceChange,
  search,
  onSearchChange,
  isFetching,
  filters,
  onFiltersChange,
  sorts,
  onSortsChange,
}: DeadLetterFiltersProps) {
  const { t } = useAppTranslation();

  return (
    <FilterToolbar
      className={className}
      search={
        <div className="flex items-center gap-2">
          <Select
            value={service}
            onValueChange={(value) => onServiceChange(value as DeadLetterService)}
            options={DEAD_LETTER_SERVICES.map((key) => ({ value: key, label: key }))}
          />
          <SearchInput
            value={search}
            onValueChange={onSearchChange}
            placeholder={t("deadLetter.list.searchPlaceholder", "Search consumer or topic")}
            aria-busy={isFetching}
          />
        </div>
      }
      filters={
        <>
          <AdvancedFilter
            fields={DEAD_LETTER_FILTER_FIELDS}
            value={filters}
            onApply={onFiltersChange}
            triggerLabel={t("common.filters.advanced", "Filter")}
          />
          <AdvancedSort
            fields={DEAD_LETTER_SORT_FIELDS}
            value={sorts}
            onApply={onSortsChange}
            triggerLabel={t("common.sort.advanced", "Sort")}
          />
        </>
      }
    />
  );
}
