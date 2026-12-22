"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getDeadLetter,
  retryAllDeadLetters,
  retryDeadLetter,
  retryDeadLetters,
  searchDeadLetters,
  type DeadLetterSearchParams,
  type DeadLetterService,
  type RetryAllFilterDto,
} from "@/services/dead-letter";

export const deadLetterKeys = {
  all: ["dead-letters"] as const,
  lists: (service: DeadLetterService) => [...deadLetterKeys.all, service, "list"] as const,
  list: (service: DeadLetterService, params: DeadLetterSearchParams) =>
    [...deadLetterKeys.lists(service), params] as const,
  detail: (service: DeadLetterService, id: string) => [...deadLetterKeys.all, service, "detail", id] as const,
};

export function useDeadLettersQuery(service: DeadLetterService, params: DeadLetterSearchParams) {
  return useQuery({
    queryKey: deadLetterKeys.list(service, params),
    queryFn: () => searchDeadLetters(service, params),
    placeholderData: (previousData) => previousData,
    retry: false,
  });
}

export function useDeadLetterQuery(service: DeadLetterService, id: string) {
  return useQuery({
    queryKey: deadLetterKeys.detail(service, id),
    queryFn: () => getDeadLetter(service, id),
    enabled: !!id,
    retry: false,
  });
}

export function useRetryDeadLetterMutation(service: DeadLetterService) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => retryDeadLetter(service, id),
    onSuccess: (_result, id) => {
      queryClient.invalidateQueries({ queryKey: deadLetterKeys.lists(service) });
      queryClient.invalidateQueries({ queryKey: deadLetterKeys.detail(service, id) });
    },
  });
}

export function useRetryDeadLettersMutation(service: DeadLetterService) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ids: string[]) => retryDeadLetters(service, ids),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: deadLetterKeys.lists(service) }),
  });
}

export function useRetryAllDeadLettersMutation(service: DeadLetterService) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (filter?: RetryAllFilterDto) => retryAllDeadLetters(service, filter),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: deadLetterKeys.lists(service) }),
  });
}
