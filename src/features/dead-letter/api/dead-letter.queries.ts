"use client";

import type { CriteriaRequest } from "@novacore-ecosystem/frontend-foundation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { deadLetterService } from "@/features/dead-letter/api/dead-letter.service";
import type { DeadLetterService } from "@/services/dead-letter";

export const deadLetterKeys = {
  all: ["dead-letters"] as const,
  lists: (service: DeadLetterService) => [...deadLetterKeys.all, service, "list"] as const,
  list: (service: DeadLetterService, request: CriteriaRequest) =>
    [...deadLetterKeys.lists(service), request] as const,
  detail: (service: DeadLetterService, id: string) => [...deadLetterKeys.all, service, "detail", id] as const,
};

export function useDeadLettersQuery(service: DeadLetterService, request: CriteriaRequest) {
  return useQuery({
    queryKey: deadLetterKeys.list(service, request),
    queryFn: () => deadLetterService.search(service, request),
    placeholderData: (previousData) => previousData,
  });
}

export function useDeadLetterQuery(service: DeadLetterService, id: string) {
  return useQuery({
    queryKey: deadLetterKeys.detail(service, id),
    queryFn: () => deadLetterService.getById(service, id),
    enabled: !!id,
  });
}

export function useRetryDeadLetterMutation(service: DeadLetterService) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deadLetterService.retryOne(service, id),
    onSuccess: (_result, id) => {
      queryClient.invalidateQueries({ queryKey: deadLetterKeys.lists(service) });
      queryClient.invalidateQueries({ queryKey: deadLetterKeys.detail(service, id) });
    },
  });
}

export function useRetryDeadLettersMutation(service: DeadLetterService) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ids: string[]) => deadLetterService.retryMany(service, ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: deadLetterKeys.lists(service) });
    },
  });
}

export function useRetryAllDeadLettersMutation(service: DeadLetterService) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (filter?: CriteriaRequest) => deadLetterService.retryAll(service, filter),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: deadLetterKeys.lists(service) });
    },
  });
}
