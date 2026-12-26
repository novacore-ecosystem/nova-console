"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { inviteMember, listRoleHolders } from "@/services/account-role";

export function useRoleHoldersPanel(clientKey: string, roleId: string) {
  const queryClient = useQueryClient();
  const key = ["role-holders", clientKey, roleId];
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const query = useQuery({
    queryKey: key,
    queryFn: () => listRoleHolders(clientKey, roleId),
  });

  const inviteMutation = useMutation({
    mutationFn: () => inviteMember(clientKey, { email: email.trim(), name: name.trim() || null, roleIds: [roleId] }),
    onSuccess: () => {
      setEmail("");
      setName("");
      queryClient.invalidateQueries({ queryKey: key });
    },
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
  };
}
