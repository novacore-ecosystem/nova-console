import { useMemo } from "react";

import {
  buildTenantColumns,
  buildTenantFilterFields,
  buildTenantSortFields,
} from "@/features/tenant/components/tenant-list-page/tenant-list.config";
import { useAppTranslation } from "@/shared/i18n";

import type { TenantFiltersProps } from "./TenantFilters";

export function useTenantFilters(_props: TenantFiltersProps) {
  const { t } = useAppTranslation();
  const filterFields = useMemo(() => buildTenantFilterFields(t), [t]);
  const sortFields = useMemo(() => buildTenantSortFields(t), [t]);
  const columns = useMemo(() => buildTenantColumns(t), [t]);

  return {
    t,
    filterFields,
    sortFields,
    columns,
  };
}
