"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { listApps } from "@/services/app";
import { grantTenantApp } from "@/services/tenant-app";
import { useErrorText } from "@/shared/i18n";

export function useLinkAppDialog(tenantId: string, linkedAppCodes: string[], onDone: () => void) {
  const errorText = useErrorText();
  const queryClient = useQueryClient();
  const [appId, setAppId] = useState("");

  const appsQuery = useQuery({
    queryKey: ["apps", "link-candidates"],
    queryFn: () => listApps({ page: 1, pageSize: 500 }),
    gcTime: 0,
  });

  const grant = useMutation({
    mutationFn: () => grantTenantApp(tenantId, appId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["tenant-apps", tenantId] });
      onDone();
    },
  });

  const options = (appsQuery.data?.items ?? [])
    .filter((app) => app.isActive && !linkedAppCodes.includes(app.code))
    .map((app) => ({ value: app.id, label: `${app.name} (${app.code})` }));

  return {
    options,
    appId,
    onAppChange: setAppId,
    isLoading: appsQuery.isLoading,
    isUnavailable: appsQuery.isError,
    onReload: () => void appsQuery.refetch(),
    onSubmit: () => grant.mutate(),
    isSubmitting: grant.isPending,
    errorMessage: errorText(grant.error),
  };
}
