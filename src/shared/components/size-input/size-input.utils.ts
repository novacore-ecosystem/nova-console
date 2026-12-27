const UNITS = ["B", "KB", "MB", "GB", "TB", "PB"];

export function formatBytes(value: number): string {
  let size = value;
  let unit = 0;
  while (size >= 1024 && unit < UNITS.length - 1) {
    size /= 1024;
    unit += 1;
  }
  return `${size.toFixed(unit === 0 ? 0 : 1)} ${UNITS[unit]}`;
}

export const SIZE_UNITS = {
  MB: 1024 ** 2,
  GB: 1024 ** 3,
  TB: 1024 ** 4,
} as const;

export type SizeUnit = keyof typeof SIZE_UNITS;

export interface SizeDraft {
  bytes: number | null;
  text: string;
  unit: SizeUnit;
}

/** Bytes of a typed amount, null while it is not a positive number */
export function toBytes(text: string, unit: SizeUnit): number | null {
  const amount = Number(text);
  const isPositive = Number.isFinite(amount) && amount > 0;
  return isPositive ? Math.round(amount * SIZE_UNITS[unit]) : null;
}

/** Shows a size in the largest unit that keeps at most two decimals */
export function toDraft(bytes: number | null): SizeDraft {
  if (bytes === null) return { bytes, text: "", unit: "GB" };

  const isExact = (unit: SizeUnit) => {
    const amount = bytes / SIZE_UNITS[unit];
    return amount >= 1 && Number.isInteger(amount * 100);
  };
  const unit = (["TB", "GB"] as const).find(isExact) ?? "MB";
  const text = String(Math.round((bytes / SIZE_UNITS[unit]) * 100) / 100);
  return { bytes, text, unit };
}
