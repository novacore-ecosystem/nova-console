"use client";

import { PageContainer } from "@novacore-ecosystem/frontend-next-shadcn";

import { AppFilters } from "@/features/app/components/AppListPage/AppFilters";
import { AppListHeader } from "@/features/app/components/AppListPage/AppListHeader";
import { AppTable } from "@/features/app/components/AppListPage/AppTable";
import { useAppListPage } from "@/features/app/components/AppListPage/useAppListPage";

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
