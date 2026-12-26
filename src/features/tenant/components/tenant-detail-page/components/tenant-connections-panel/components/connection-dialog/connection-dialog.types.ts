import type { TenantConnectionDto } from "@/services/tenant";

/** What every engine form receives from the dialog */
export interface ConnectionFormProps {
  tenantId: string;
  connections: TenantConnectionDto[];
  connection: TenantConnectionDto | null;
  /** Present only while adding, to return to the engine step */
  onBack?: () => void;
  onChanged: () => void;
  onClose: () => void;
}
