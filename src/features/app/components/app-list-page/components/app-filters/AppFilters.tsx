import { FilterToolbar, SearchInput } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";

export interface AppFiltersProps {
  className?: string;
  search: string;
  onSearchChange: (value: string) => void;
  isFetching: boolean;
}

export function AppFilters({ className, search, onSearchChange, isFetching }: AppFiltersProps) {
  const { t } = useAppTranslation();

  return (
    <FilterToolbar
      className={className}
      search={
        <SearchInput
          value={search}
          onValueChange={onSearchChange}
          placeholder={t("app.list.searchPlaceholder", "Search by name or code")}
          aria-busy={isFetching}
        />
      }
    />
  );
}
