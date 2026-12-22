"use client";

import { PageContainer } from "@novacore-ecosystem/frontend-next-shadcn";

import { AppFilters } from "./components/app-filters";
import { AppListHeader } from "./components/app-list-header";
import { AppTable } from "./components/app-table";
import { useAppListPage } from "./useAppListPage";

export function AppListPage() {
  const { apps, pagination, onPaginationChange, isLoading, isFetching, isError, refetch, search, setSearch } =
    useAppListPage();

  return (
    <PageContainer>
      <AppListHeader />
      <AppFilters className="mb-2" search={search} onSearchChange={setSearch} isFetching={isFetching} />
      <AppTable
        apps={apps}
        loading={isLoading}
        error={isError}
        onRetry={() => refetch()}
        pagination={pagination}
        onPaginationChange={onPaginationChange}
      />
    </PageContainer>
  );
}
