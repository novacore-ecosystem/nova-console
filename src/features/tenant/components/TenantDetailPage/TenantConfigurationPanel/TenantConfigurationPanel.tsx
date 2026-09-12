"use client";

import { PageSection, Tabs, TabsContent, TabsList, TabsTrigger } from "@novacore/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useTenantConfigurationPanel } from "@/features/tenant/components/TenantDetailPage/TenantConfigurationPanel/useTenantConfigurationPanel";
import { TenantConfigSlotEditor } from "@/features/tenant/components/TenantDetailPage/TenantConfigurationPanel/TenantConfigSlotEditor";
import type { TenantDetailDto } from "@/services/tenant";

export interface TenantConfigurationPanelProps {
  tenant: TenantDetailDto;
}

/**
 * Configuration is a genuinely opaque JSON blob server-side (see docs/reference/domain-mapping.md) —
 * a raw per-locale editor is the correct fit (now with an additional shallow Fields lens, see
 * TenantConfigSlotEditor), not a fabricated schema-driven form.
 *
 * `GET /auth/tenants/{id}` returns every locale's config/dictionary in one payload — no
 * per-locale fetch endpoint exists on the backend to switch to (checked
 * Auth.Application/Features/Tenants/Queries/GetTenant). Rather than inventing one, each
 * language's editor is only *mounted* while its tab is active: Radix's `TabsContent` doesn't
 * render inactive panels, so adding many languages doesn't add editor/DOM cost up front — only
 * the initial fetch itself stays a single eager call (acceptable for this ROOT-only tool).
 */
export function TenantConfigurationPanel({ tenant }: TenantConfigurationPanelProps) {
  const { t } = useAppTranslation();
  const slots = useTenantConfigurationPanel(tenant);

  return (
    <PageSection
      title={t("tenant.config.title", "Configuration")}
      description={t(
        "tenant.config.description",
        "Raw per-locale configuration served to this tenant's own application. The default (fallback) configuration applies wherever a language has no override.",
      )}
    >
      <Tabs defaultValue={slots[0]?.key}>
        <TabsList>
          {slots.map((slot) => (
            <TabsTrigger key={slot.key} value={slot.key}>
              {slot.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {slots.map((slot) => (
          <TabsContent key={slot.key} value={slot.key}>
            <TenantConfigSlotEditor slot={slot} />
          </TabsContent>
        ))}
      </Tabs>
    </PageSection>
  );
}
