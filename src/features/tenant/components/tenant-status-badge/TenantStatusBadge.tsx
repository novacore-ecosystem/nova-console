"use client";

import { StatusBadge } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import type { TenantStatus } from "@/services/tenant";

export function TenantStatusBadge({ status }: { status: TenantStatus }) {
  const { t } = useAppTranslation();

  if (status === "Active") return <StatusBadge label={t("tenant.status.active", "Active")} tone="success" />;
  if (status === "Suspended") return <StatusBadge label={t("tenant.status.suspended", "Suspended")} tone="warning" />;
  return <StatusBadge label={t("tenant.status.disabled", "Disabled")} tone="neutral" />;
}
