"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { changeMemberRoles, inviteMember, listRoleHolders, searchMembers } from "@/services/account-role";

const MIN_SEARCH_LENGTH = 2;

export function useRoleHoldersPanel(clientKey: string, roleId: string) {
  const queryClient = useQueryClient();
  const key = ["role-holders", clientKey, roleId];
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");

  const query = useQuery({
    queryKey: key,
    queryFn: () => listRoleHolders(clientKey, roleId),
  });

  const trimmedSearch = search.trim();
  const searchQuery = useQuery({
    queryKey: ["role-holder-candidates", clientKey, trimmedSearch],
    queryFn: () => searchMembers(clientKey, trimmedSearch),
    enabled: trimmedSearch.length >= MIN_SEARCH_LENGTH,
  });
  const holderIds = new Set((query.data?.items ?? []).map((holder) => holder.id));
  const candidates = (searchQuery.data?.items ?? []).filter((member) => !holderIds.has(member.id));

  const inviteMutation = useMutation({
    mutationFn: () => inviteMember(clientKey, { email: email.trim(), name: name.trim() || null, roleIds: [roleId] }),
    onSuccess: () => {
      setEmail("");
      setName("");
      queryClient.invalidateQueries({ queryKey: key });
    },
  });

  const changeMutation = useMutation({
    mutationFn: ({ memberId, grant }: { memberId: string; grant: boolean }) =>
      changeMemberRoles(clientKey, memberId, grant ? { grant: [roleId] } : { revoke: [roleId] }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: key }),
  });

  return {
    holders: query.data?.items ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    email,
    name,
    onEmailChange: setEmail,
    onNameChange: setName,
    canInvite: email.trim().length > 0 && !inviteMutation.isPending,
    isInviting: inviteMutation.isPending,
    isInviteError: inviteMutation.isError,
    onInvite: () => inviteMutation.mutate(),
    search,
    onSearchChange: setSearch,
    candidates,
    isSearching: searchQuery.isFetching,
    isChanging: changeMutation.isPending,
    isChangeError: changeMutation.isError,
    onAdd: (memberId: string) => changeMutation.mutate({ memberId, grant: true }),
    onRemove: (memberId: string) => changeMutation.mutate({ memberId, grant: false }),
  };
}
