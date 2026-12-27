"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import {
  checkTenantConnection,
  initializeTenant,
  listTenantConnections,
  type TenantConnectionDto,
} from "@/services/tenant";
import { useAppTranslation, useErrorText } from "@/shared/i18n";
import { TENANT_SERVICE_OPTIONS, type GroupMode } from "./tenant-connections-panel.constants";

/** `null` is closed, `{ connection: null }` is adding, otherwise editing that connection */
type DialogTarget = { connection: TenantConnectionDto | null } | null;

export interface ConnectionGroup {
  key: string;
  label: string | null;
  items: TenantConnectionDto[];
}

function statusOf(connection: TenantConnectionDto): string {
  return connection.lastCheckStatus ?? "Unchecked";
}

export function useTenantConnectionsPanel(tenantId: string) {
  const { t } = useAppTranslation();
  const errorText = useErrorText();
  const queryClient = useQueryClient();
  const canManage = usePermissionCheck()(Permissions.Tenant.UpdateConnections);
  const key = ["tenant-connections", tenantId];

  const [dialog, setDialog] = useState<DialogTarget>(null);
  const [search, setSearch] = useState("");
  const [groupMode, setGroupMode] = useState<GroupMode>("service");

  const list = useQuery({
    queryKey: key,
    queryFn: () => listTenantConnections(tenantId),
    gcTime: 0,
    staleTime: 0,
    retry: false,
  });
  const refresh = () => queryClient.invalidateQueries({ queryKey: key });

  const connections = list.data ?? [];
  const term = search.trim().toLowerCase();
  const visible = connections.filter((c) => term === ""
    || `${c.serviceCode} ${c.name} ${c.parts?.host ?? ""} ${c.parts?.database ?? ""} ${c.note ?? ""}`.toLowerCase().includes(term));

  const serviceLabel = (code: string) => TENANT_SERVICE_OPTIONS.find((o) => o.value === code)?.label ?? code;
  const statusLabel = (status: string) => t(`tenant.connections.status${status}`, status);
  const groupOf = (connection: TenantConnectionDto) => groupMode === "service"
    ? { key: connection.serviceCode, label: serviceLabel(connection.serviceCode) }
    : { key: statusOf(connection), label: statusLabel(statusOf(connection)) };

  const groups: ConnectionGroup[] = groupMode === "none"
    ? [{ key: "all", label: null, items: visible }]
    : visible.reduce<ConnectionGroup[]>((acc, c) => {
      const group = groupOf(c);
      const found = acc.find((g) => g.key === group.key);
      if (found) found.items.push(c);
      else acc.push({ key: group.key, label: group.label, items: [c] });
      return acc;
    }, []);

  const [checkingKey, setCheckingKey] = useState<string | null>(null);
  const recheck = useMutation({
    mutationFn: (c: TenantConnectionDto) => checkTenantConnection(tenantId, c.serviceCode, c.name),
    onMutate: (c) => setCheckingKey(`${c.serviceCode}/${c.name}`),
    onSettled: () => {
      setCheckingKey(null);
      return refresh();
    },
  });
  const initialize = useMutation({
    mutationFn: () => initializeTenant(tenantId),
  });

  const isEveryCheckSucceeded =
    connections.length > 0 && connections.every((c) => c.lastCheckStatus === "Succeeded");

  return {
    canManage,
    connections,
    isLoading: list.isLoading,
    isUnavailable: list.isError,
    onReload: () => void list.refetch(),
    search,
    onSearchChange: setSearch,
    groupMode,
    onGroupModeChange: setGroupMode,
    groups,
    total: connections.length,
    dialog,
    onAdd: () => setDialog({ connection: null }),
    onEdit: (connection: TenantConnectionDto) => setDialog({ connection }),
    onCloseDialog: () => setDialog(null),
    onChanged: () => void refresh(),
    isChecking: (c: TenantConnectionDto) => checkingKey === `${c.serviceCode}/${c.name}`,
    onCheck: (c: TenantConnectionDto) => recheck.mutate(c),
    canInitialize: isEveryCheckSucceeded,
    onInitialize: () => initialize.mutate(),
    isInitializing: initialize.isPending,
    isInitRequested: initialize.isSuccess,
    error: errorText(recheck.error ?? initialize.error),
  };
}
