"use client";

import { ErrorState, PageSection, SkeletonList, StatCard, StatCardRow } from "@novacore/frontend-next-shadcn";
import { AppWindow, Database, HardDrive } from "lucide-react";

import { useAppTranslation } from "@/shared/i18n";
import { usePlatformCapacity } from "@/features/dashboard/components/DashboardPage/usePlatformCapacity";

const UNITS = ["B", "KB", "MB", "GB", "TB", "PB"];

function formatBytes(value: number): string {
  let size = value;
  let unit = 0;
  while (size >= 1024 && unit < UNITS.length - 1) {
    size /= 1024;
    unit += 1;
  }
  return `${size.toFixed(unit === 0 ? 0 : 1)} ${UNITS[unit]}`;
}

export function PlatformCapacityPanel() {
  const { t } = useAppTranslation();
  const capacity = usePlatformCapacity();

  const ratio = capacity.allocatedRatio;
  const isOverCommitted = ratio !== null && ratio > 1;

  return (
    <PageSection title={t("dashboard.capacity.title", "Platform capacity")}>
      {capacity.isLoading ? (
        <SkeletonList rows={2} />
      ) : capacity.isError || !capacity.storage ? (
        <ErrorState
          description={t("dashboard.capacity.loadError", "Failed to load capacity.")}
          onRetry={capacity.refetch}
        />
      ) : (
        <>
          <StatCardRow>
            <StatCard
              label={t("dashboard.capacity.allocated", "Allocated to tenants")}
              value={formatBytes(capacity.allocatedBytes)}
              icon={<Database />}
              tone={isOverCommitted ? "destructive" : "brand"}
            />
            <StatCard
              label={t("dashboard.capacity.used", "Used")}
              value={formatBytes(capacity.usedBytes)}
              icon={<HardDrive />}
              tone="success"
            />
            <StatCard
              label={t("dashboard.capacity.activeApps", "Active tenant apps")}
              value={capacity.tenants?.activeTenantApps ?? 0}
              icon={<AppWindow />}
              tone="neutral"
            />
          </StatCardRow>
          <p className="text-sm text-muted-foreground">
            {capacity.capacityBytes > 0
              ? t("dashboard.capacity.ofCapacity", "Capacity {{capacity}}, {{reserved}} reserved by uploads", {
                  capacity: formatBytes(capacity.capacityBytes),
                  reserved: formatBytes(capacity.storage.reservedBytes),
                })
              : t("dashboard.capacity.noCapacity", "Platform capacity is not configured")}
          </p>
          {isOverCommitted ? (
            <p className="text-sm text-destructive">
              {t(
                "dashboard.capacity.overCommitted",
                "Allocated storage exceeds the platform capacity. Stop granting quota until capacity grows.",
              )}
            </p>
          ) : null}
        </>
      )}
    </PageSection>
  );
}
