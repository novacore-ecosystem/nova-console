"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { useTenantQuery } from "@/features/tenant";
import { listRoles } from "@/services/account-role";
import { listTenantAppClients, listTenantApps } from "@/services/tenant-app";

export function useTenantRolePage(tenantId: string) {
  const tenantQuery = useTenantQuery(tenantId);
  const appsQuery = useQuery({
    queryKey: ["tenant-apps", tenantId],
    queryFn: () => listTenantApps(tenantId),
  });
  const [pickedAppId, setPickedAppId] = useState<string | null>(null);
  const [pickedRoleId, setPickedRoleId] = useState<string | null>(null);

  const apps = appsQuery.data ?? [];
  const selectedApp = apps.find((app) => app.id === (pickedAppId ?? apps[0]?.id)) ?? null;

  // Client key of the app, used to act in its context
  const clientsQuery = useQuery({
    queryKey: ["tenant-app-clients", selectedApp?.id],
    queryFn: () => listTenantAppClients(selectedApp!.id),
    enabled: selectedApp !== null,
  });
  const clientKey = clientsQuery.data?.find((client) => client.status === "Active")?.publicKey ?? null;

  const rolesQuery = useQuery({
    queryKey: ["tenant-app-roles", selectedApp?.id, clientKey],
    queryFn: () => listRoles(clientKey!),
    enabled: clientKey !== null,
  });
  const staticRoles = (rolesQuery.data ?? []).filter((role) => role.isStatic);
  const selectedRole = staticRoles.find((role) => role.id === (pickedRoleId ?? staticRoles[0]?.id)) ?? null;

  return {
    tenant: tenantQuery.data ?? null,
    isLoading: tenantQuery.isLoading || appsQuery.isLoading,
    isError: tenantQuery.isError || appsQuery.isError || !tenantQuery.data,
    apps,
    selectedApp,
    onSelectApp: (id: string) => {
      setPickedAppId(id);
      setPickedRoleId(null);
    },
    clientKey,
    hasNoClient: clientsQuery.isSuccess && clientKey === null,
    isRolesLoading: clientsQuery.isLoading || rolesQuery.isLoading,
    isRolesError: clientsQuery.isError || rolesQuery.isError,
    roles: staticRoles,
    selectedRole,
    onSelectRole: setPickedRoleId,
  };
}
