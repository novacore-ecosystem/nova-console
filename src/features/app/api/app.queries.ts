"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { appService } from "@/features/app/api/app.service";
import type { CreateAppInput, ListAppsParams, UpdateAppInput, UpsertAppTranslationInput } from "@/services/app";

export const appKeys = {
  all: ["apps"] as const,
  lists: () => [...appKeys.all, "list"] as const,
  list: (params: ListAppsParams) => [...appKeys.lists(), params] as const,
  detail: (id: string) => [...appKeys.all, "detail", id] as const,
};

export function useAppsQuery(params: ListAppsParams) {
  return useQuery({
    queryKey: appKeys.list(params),
    queryFn: () => appService.list(params),
    placeholderData: (previousData) => previousData,
  });
}

export function useAppQuery(id: string) {
  return useQuery({
    queryKey: appKeys.detail(id),
    queryFn: () => appService.getById(id),
  });
}

export function useCreateAppMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateAppInput) => appService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: appKeys.lists() });
    },
  });
}

export function useUpdateAppMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateAppInput) => appService.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: appKeys.lists() });
      queryClient.invalidateQueries({ queryKey: appKeys.detail(id) });
    },
  });
}

export function useDeleteAppMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => appService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: appKeys.lists() });
      queryClient.removeQueries({ queryKey: appKeys.detail(id) });
    },
  });
}

export function useUpsertAppTranslationMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpsertAppTranslationInput) => appService.upsertTranslation(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: appKeys.detail(id) });
    },
  });
}
