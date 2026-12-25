"use client";

import {
  AdminBreadcrumb,
  HowTo,
  PageContainer,
  PageHeader,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@novacore-ecosystem/frontend-next-shadcn";
import { AlertCircle } from "lucide-react";

import { AppRefreshButton } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { DeadLetterPanel } from "./components/dead-letter-panel";
import { useDeadLetterListPage } from "./useDeadLetterListPage";

export function DeadLetterListPage() {
  const { t } = useAppTranslation();
  const {
    services,
    active,
    onActiveChange,
    counts,
    isCounting,
    onRefreshCounts,
    onTotalKnown,
  } = useDeadLetterListPage();

  return (
    <PageContainer>
      <PageHeader
        title={t("deadLetter.list.title", "Dead Letters")}
        description={t(
          "deadLetter.list.description",
          "Inspect and requeue messages that failed processing across every backend service.",
        )}
        breadcrumb={<AdminBreadcrumb items={[{ label: t("deadLetter.list.title", "Dead Letters") }]} />}
        actions={
          <AppRefreshButton
            label={t("common.actions.refresh", "Refresh")}
            isRefreshing={isCounting}
            cooldownSeconds={5}
            onRefresh={onRefreshCounts}
          />
        }
      />

      <Tabs value={active} onValueChange={onActiveChange}>
        <TabsList className="flex h-auto flex-wrap justify-start">
          {services.map((service) => {
            const count = counts[service.key];
            return (
              <TabsTrigger key={service.key} value={service.key} className="gap-2">
                <span className="capitalize">{service.key}</span>
                {count.status === "failed" ? (
                  <AlertCircle
                    className="h-3.5 w-3.5 text-muted-foreground"
                    aria-label={t("deadLetter.tabs.countFailed", "Could not read the count")}
                  />
                ) : null}
                {count.status === "ready" ? (
                  <span
                    className={
                      count.total > 0
                        ? "rounded-full bg-destructive/10 px-1.5 text-xs font-semibold text-destructive"
                        : "rounded-full bg-muted px-1.5 text-xs text-muted-foreground"
                    }
                  >
                    {count.total}
                  </span>
                ) : null}
              </TabsTrigger>
            );
          })}
        </TabsList>
      </Tabs>

      <DeadLetterPanel
        key={active}
        service={active}
        onChanged={onRefreshCounts}
        onTotalKnown={(total) => onTotalKnown(active, total)}
      />

      <HowTo title={t("deadLetter.list.howToTitle", "Managing dead letters")}>
        {t(
          "deadLetter.list.howToBody",
          "Pick a service, then search or filter to narrow down failed messages. Retry re-publishes a message through its normal pipeline — its outcome (succeeded or failed again) is only known once it's reprocessed, so recheck the list afterward.",
        )}
      </HowTo>
    </PageContainer>
  );
}
