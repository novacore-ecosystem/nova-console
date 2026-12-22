"use client";

import { useEffect, useState } from "react";
import { fromPaginatedResult, useDebouncedValue, type DataTablePaginationState } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppsQuery } from "@/features/app/api/app.queries";

const PAGE_SIZE = 20;

/**
 * `ListApps` only takes `search`/`page`/`pageSize` (no `CriteriaRequest` support) — unlike
 * Tenant List, there's no `AdvancedFilter`/`AdvancedSort` to apply here (client-side or
 * otherwise), and a 3-column table doesn't warrant column visibility. Keep this simple.
 */
export function useAppListPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebouncedValue(search, 300);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const appsQuery = useAppsQuery({ search: debouncedSearch, page, pageSize: PAGE_SIZE });
  const { data, pagination } = appsQuery.data ? fromPaginatedResult(appsQuery.data) : { data: [], pagination: undefined };

  return {
    apps: data,
    pagination,
    onPaginationChange: (next: DataTablePaginationState) => setPage(next.pageNumber),
    isLoading: appsQuery.isLoading,
    isFetching: appsQuery.isFetching,
    isError: appsQuery.isError,
    refetch: appsQuery.refetch,
    search,
    setSearch,
  };
}
