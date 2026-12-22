"use client";

import { useRouter } from "next/navigation";

export function useAppCreateDialog(onClose: () => void) {
  const router = useRouter();

  return {
    onCreated: (appId: string) => {
      onClose();
      router.push(`/apps/${appId}`);
    },
  };
}
