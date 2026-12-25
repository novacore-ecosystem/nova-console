"use client";

import { useQuery } from "@tanstack/react-query";
import { PageSection, SkeletonList, StatCard, StatCardRow } from "@novacore-ecosystem/frontend-next-shadcn";
import { UserCheck, UserX, Users } from "lucide-react";

import { AppRefreshButton, LoadUnavailable } from "@/shared/components";
import { useAppTranslation, useLocale } from "@/shared/i18n";
import { getUserStats } from "@/services/platform";

/**
 * Counts are read on demand: the first visit loads them once and the button refreshes them.
 * They are never polled, because counting users is not cheap.
 */
export function UserStatsPanel() {
  const { t } = useAppTranslation();
  const { locale } = useLocale();
  const query = useQuery({
    queryKey: ["platform", "user-stats"],
    queryFn: getUserStats,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
  const stats = query.data;

  return (
    <PageSection
      title={t("dashboard.users.title", "Users")}
      actions={
        <AppRefreshButton
          label={t("dashboard.users.refresh", "Refresh")}
          isRefreshing={query.isFetching}
          cooldownSeconds={5}
          onRefresh={() => query.refetch()}
        />
      }
    >
      {query.isLoading ? (
        <SkeletonList rows={1} />
      ) : query.isError || !stats ? (
        <LoadUnavailable onRetry={() => query.refetch()} isRetrying={query.isFetching} />
      ) : (
        <>
          <StatCardRow freshness={{ updatedAt: query.dataUpdatedAt, isFetching: query.isFetching, locale }}>
            <StatCard label={t("dashboard.users.total", "Users")} value={stats.total} icon={<Users />} tone="brand" />
            <StatCard label={t("dashboard.users.active", "Active")} value={stats.active} icon={<UserCheck />} tone="success" />
            <StatCard
              label={t("dashboard.users.blocked", "Suspended or locked")}
              value={stats.suspended + stats.locked}
              icon={<UserX />}
              tone="warning"
            />
          </StatCardRow>
          <p className="text-sm text-muted-foreground">
            {t("dashboard.users.scope", "Counts the users of the current tenant only.")}
          </p>
        </>
      )}
    </PageSection>
  );
}
