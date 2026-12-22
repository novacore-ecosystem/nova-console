"use client";

import { Camera } from "lucide-react";
import { Avatar, Badge } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { AvatarManagementDialog } from "@/features/profile/components/ProfilePage/ProfileAvatar/AvatarManagementDialog";
import { useAvatarManagement } from "@/features/profile/components/ProfilePage/ProfileAvatar/useAvatarManagement";

export interface ProfileAvatarProps {
  name: string;
  avatarUrl?: string;
  roles: string[];
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] : "";
  return `${first}${last}`.toUpperCase();
}

/**
 * Clicking the avatar opens avatar management (history + upload), not a file picker directly —
 * mirrors the Facebook-style "change profile picture" flow. See `AvatarManagementDialog`/
 * `useAvatarManagement`; the actual persistence is a TODO, no avatar backend exists yet.
 */
export function ProfileAvatar({ name, avatarUrl, roles }: ProfileAvatarProps) {
  const { t } = useAppTranslation();
  const manager = useAvatarManagement();

  return (
    <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:text-left">
      <button
        type="button"
        onClick={manager.openDialog}
        aria-label={t("profile.avatar.changeAction", "Change profile picture")}
        className="group relative rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Avatar src={avatarUrl} alt={name} fallback={initials(name)} className="h-20 w-20 text-xl" />
        <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/0 text-transparent transition-colors group-hover:bg-black/40 group-hover:text-white group-focus-visible:bg-black/40 group-focus-visible:text-white">
          <Camera className="h-5 w-5" />
        </span>
      </button>
      <div className="flex flex-col items-center gap-1.5 sm:items-start">
        <p className="text-base font-semibold">{name}</p>
        {roles.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-1.5 sm:justify-start">
            {roles.map((role) => (
              <Badge key={role} variant="outline">
                {role}
              </Badge>
            ))}
          </div>
        ) : null}
      </div>
      <AvatarManagementDialog manager={manager} />
    </div>
  );
}
