"use client";

import { Button, StatusBadge } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import type { TenantConnectionDto } from "@/services/tenant";
import { CONNECTION_ENGINES } from "../../tenant-connections-panel.constants";

export interface ConnectionRowProps {
  connection: TenantConnectionDto;
  canManage: boolean;
  isChecking: boolean;
  onEdit: (connection: TenantConnectionDto) => void;
  onCheck: (connection: TenantConnectionDto) => void;
}

const TONES = { Succeeded: "success", Failed: "destructive" } as const;

/** Columns of the list live here, so one more field (a note, an owner) is one more cell */
export function ConnectionRow({ connection, canManage, isChecking, onEdit, onCheck }: ConnectionRowProps) {
  const { t } = useAppTranslation();
  const { parts, lastCheckStatus } = connection;
  const engine = CONNECTION_ENGINES.find((e) => e.value === connection.provider)?.label ?? connection.provider;
  const endpoint = parts?.host
    ? `${parts.host}${parts.port ? `:${parts.port}` : ""}${parts.database ? ` / ${parts.database}` : ""}`
    : connection.maskedValue;

  return (
    <li className="grid items-center gap-3 px-3 py-2 text-sm sm:grid-cols-[minmax(0,1.2fr)_7rem_minmax(0,2fr)_minmax(0,1.2fr)_auto]">
      <span className="min-w-0">
        <span className="block truncate font-medium">{connection.serviceCode}</span>
        <span className="block truncate text-xs text-muted-foreground">{connection.name}</span>
        {connection.note ? (
          <span className="mt-0.5 block truncate text-xs italic text-muted-foreground" title={connection.note}>
            {connection.note}
          </span>
        ) : null}
      </span>
      <span className="text-xs text-muted-foreground">{engine}</span>
      <span className="min-w-0">
        <span className="block truncate">{endpoint}</span>
        {parts?.username ? <span className="block truncate text-xs text-muted-foreground">{parts.username}</span> : null}
      </span>
      <span className="min-w-0" title={connection.lastCheckError ?? undefined}>
        <StatusBadge
          label={lastCheckStatus
            ? t(`tenant.connections.status${lastCheckStatus}`, lastCheckStatus)
            : t("tenant.connections.statusUnchecked", "Inactive")}
          tone={lastCheckStatus ? TONES[lastCheckStatus] : "neutral"}
        />
        {connection.lastCheckedAt ? (
          <span className="mt-0.5 block truncate text-xs text-muted-foreground">
            {new Date(connection.lastCheckedAt).toLocaleString()}
          </span>
        ) : null}
      </span>
      <span className="flex justify-end gap-1">
        {canManage ? (
          <>
            <Button type="button" variant="ghost" size="sm" disabled={isChecking} loading={isChecking} onClick={() => onCheck(connection)}>
              {t("tenant.connections.recheck", "Check")}
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => onEdit(connection)}>
              {t("common.actions.edit", "Edit")}
            </Button>
          </>
        ) : null}
      </span>
    </li>
  );
}
