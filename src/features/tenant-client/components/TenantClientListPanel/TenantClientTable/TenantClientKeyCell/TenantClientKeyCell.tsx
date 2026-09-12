"use client";

import { Check, Copy, Eye } from "lucide-react";
import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, Input } from "@novacore/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useTenantClientKeyCell } from "@/features/tenant-client/components/TenantClientListPanel/TenantClientTable/TenantClientKeyCell/useTenantClientKeyCell";

export interface TenantClientKeyCellProps {
  name: string;
  publicKey: string;
}

function maskKey(key: string): string {
  return `••••••••${key.slice(-4)}`;
}

/** Table stays masked by default (docs/decisions/README.md's TenantClient security handling) — only this dialog shows the full value, on demand. */
export function TenantClientKeyCell({ name, publicKey }: TenantClientKeyCellProps) {
  const { t } = useAppTranslation();
  const { open, setOpen, openDialog, copied, onCopy } = useTenantClientKeyCell(publicKey);

  return (
    <div className="flex items-center gap-1">
      <span className="font-mono text-xs">{maskKey(publicKey)}</span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={t("tenantClient.table.reveal", "Reveal key")}
        onClick={openDialog}
      >
        <Eye className="h-4 w-4" />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("tenantClient.reveal.title", "Client key")}</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            {t(
              "tenantClient.reveal.description",
              "This key identifies the tenant's own application before login. It is not secret, but treat it as an identifier your systems rely on.",
            )}
          </p>
          <Input value={publicKey} readOnly className="font-mono text-xs" aria-label={name} />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onCopy}>
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  {t("common.actions.copied", "Copied")}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {t("common.actions.copy", "Copy")}
                </>
              )}
            </Button>
            <Button type="button" onClick={() => setOpen(false)}>
              {t("common.actions.done", "Done")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
