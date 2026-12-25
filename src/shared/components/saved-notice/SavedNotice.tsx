/** Inline confirmation shown after a successful save */
export function SavedNotice({ show, label }: { show: boolean; label: string }) {
  if (!show) return null;

  return (
    <p role="status" className="text-sm text-emerald-600">
      {label}
    </p>
  );
}
