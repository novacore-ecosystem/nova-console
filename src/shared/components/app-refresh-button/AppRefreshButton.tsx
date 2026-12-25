"use client";

import { RefreshButton, type RefreshButtonProps } from "@novacore-ecosystem/frontend-next-shadcn";

/**
 * The shared refresh button with a compact icon: the lucide icon class contains "h-", which
 * switches off the button's own icon sizing and leaves it at the 24px default
 */
export function AppRefreshButton({ className, ...props }: RefreshButtonProps) {
  return (
    <RefreshButton
      className={["[&_svg]:size-3.5", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
