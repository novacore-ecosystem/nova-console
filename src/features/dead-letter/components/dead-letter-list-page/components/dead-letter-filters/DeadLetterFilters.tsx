import type { CriteriaFilter, CriteriaSort } from "@novacore-ecosystem/frontend-foundation";
import { useMemo } from "react";
import { AdvancedFilter, AdvancedSort, FilterToolbar, SearchInput, Select } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import {
  buildDeadLetterFilterFields,
  buildDeadLetterSortFields,
} from "@/features/dead-letter/components/dead-letter-list-page/dead-letter-list.config";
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
  const filterFields = useMemo(() => buildDeadLetterFilterFields(t), [t]);
  const sortFields = useMemo(() => buildDeadLetterSortFields(t), [t]);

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
        </>
      }
    />
  );
}
