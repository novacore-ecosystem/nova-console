"use client";

import { TenantStatusActions } from "@/features/tenant/shared/components/tenant-status-actions";
import type { TenantSummaryDto } from "@/services/tenant";

export interface TenantActionsProps {
  tenant: TenantSummaryDto;
}

export function TenantActions({ tenant }: TenantActionsProps) {
  return <TenantStatusActions tenantId={tenant.id} name={tenant.name} status={tenant.status} />;
}
