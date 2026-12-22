"use client";

import { Building2, Layers, ShieldCheck } from "lucide-react";

import { useAppTranslation } from "@/shared/i18n";
import { LoginLogo } from "../login-logo";

const GRID_STYLE = {
  backgroundImage:
    "linear-gradient(to right, hsl(var(--nc-sidebar-foreground) / 0.06) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--nc-sidebar-foreground) / 0.06) 1px, transparent 1px)",
  backgroundSize: "44px 44px",
  maskImage: "radial-gradient(ellipse at 30% 40%, black 30%, transparent 75%)",
  WebkitMaskImage: "radial-gradient(ellipse at 30% 40%, black 30%, transparent 75%)",
} as const;

export function LoginBrandPanel() {
  const { t } = useAppTranslation();

  const features = [
    {
      icon: Building2,
      title: t("auth.brand.tenantsTitle", "Every tenant, one console"),
      text: t("auth.brand.tenantsText", "Create tenants, assign apps and watch capacity from one place."),
    },
    {
      icon: Layers,
      title: t("auth.brand.isolationTitle", "Isolated by design"),
      text: t("auth.brand.isolationText", "Each tenant runs on its own database, checked before it goes live."),
    },
    {
      icon: ShieldCheck,
      title: t("auth.brand.accessTitle", "Access you can trust"),
      text: t("auth.brand.accessText", "Permissions follow the service that owns them, with root kept apart."),
    },
  ];

  return (
    <aside className="relative hidden overflow-hidden bg-sidebar text-sidebar-foreground lg:flex lg:flex-col lg:justify-between lg:p-12">
      <div aria-hidden className="absolute inset-0" style={GRID_STYLE} />
      <div aria-hidden className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
      <div aria-hidden className="absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />

      <div className="relative flex items-center gap-3">
        <LoginLogo />
        <span className="text-lg font-semibold tracking-tight">{t("app.name", "Nova Console")}</span>
      </div>

      <div className="relative max-w-md space-y-10">
        <div className="space-y-4">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight">
            {t("auth.brand.headline", "Run the whole platform from one place.")}
          </h2>
          <p className="text-base text-sidebar-foreground/70">
            {t("auth.brand.subline", "NovaCore's central console for tenants, apps, subscriptions and security.")}
          </p>
        </div>

        <ul className="space-y-5">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sidebar-foreground/10 ring-1 ring-sidebar-foreground/15">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium">{title}</p>
                <p className="text-sm text-sidebar-foreground/60">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="relative text-xs text-sidebar-foreground/50">
        {t("auth.brand.footer", "NovaCore Ecosystem. Authorized operators only.")}
      </p>
    </aside>
  );
}
