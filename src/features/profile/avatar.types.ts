/**
 * One previously-used profile picture. No avatar-history backend endpoint exists yet — this type
 * exists purely so `ProfileAvatar`'s UI has a stable shape to render against and so a real API
 * response can be dropped in later (`useAvatarHistory`) without changing any component.
 */
export interface AvatarHistoryEntry {
  id: string;
  url: string;
  uploadedAt: string;
}
