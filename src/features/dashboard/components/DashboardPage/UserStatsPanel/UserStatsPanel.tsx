"use client";

import { useQuery } from "@tanstack/react-query";
import { Button, ErrorState, PageSection, SkeletonList, StatCard, StatCardRow } from "@novacore-ecosystem/frontend-next-shadcn";
import { RefreshCw, UserCheck, UserX, Users } from "lucide-react";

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
        <Button variant="outline" size="sm" disabled={query.isFetching} onClick={() => query.refetch()}>
          <RefreshCw className={query.isFetching ? "animate-spin" : undefined} />
          {t("dashboard.users.refresh", "Refresh")}
        </Button>
      }
    >
      {query.isLoading ? (
        <SkeletonList rows={1} />
      ) : query.isError || !stats ? (
        <ErrorState description={t("dashboard.users.loadError", "Failed to load users.")} onRetry={() => query.refetch()} />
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
