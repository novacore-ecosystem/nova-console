"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { countDeadLetters, DEAD_LETTER_SERVICES, type DeadLetterService } from "@/services/dead-letter";

export type CountState =
  | { status: "loading" }
  | { status: "ready"; total: number }
  | { status: "failed" };

type CountMap = Record<DeadLetterService, CountState>;

function initialCounts(): CountMap {
  return Object.fromEntries(
    DEAD_LETTER_SERVICES.map((x) => [x.key, { status: "loading" } as CountState]),
  ) as CountMap;
}

export function useDeadLetterListPage() {
  const [active, setActive] = useState<DeadLetterService>(DEAD_LETTER_SERVICES[0].key);
  const [counts, setCounts] = useState<CountMap>(initialCounts);
  const [isCounting, setCounting] = useState(false);
  const runId = useRef(0);

  // Every service is counted at once; one slow or failing service never blocks the rest
  const loadCounts = useCallback(async () => {
    const id = ++runId.current;
    setCounting(true);

    // A known number stays on screen while it is read again
    setCounts((current) =>
      Object.fromEntries(
        DEAD_LETTER_SERVICES.map((x) => [
          x.key,
          current[x.key].status === "ready" ? current[x.key] : { status: "loading" },
        ]),
      ) as CountMap,
    );

    await Promise.all(
      DEAD_LETTER_SERVICES.map(async (service) => {
        let next: CountState;
        try {
          next = { status: "ready", total: await countDeadLetters(service.key) };
        } catch {
          next = { status: "failed" };
        }
        if (id !== runId.current) return;

        setCounts((current) => ({ ...current, [service.key]: next }));
      }),
    );

    if (id === runId.current) setCounting(false);
  }, []);

  // The search of a tab knows the total of its filter, so it refills the badge
  const onTotalKnown = useCallback((service: DeadLetterService, total: number) => {
    setCounts((current) => {
      const known = current[service];
      const isSame = known.status === "ready" && known.total === total;
      if (isSame) return current;

      return { ...current, [service]: { status: "ready", total } };
    });
  }, []);

  useEffect(() => {
    void loadCounts();
    return () => {
      runId.current++;
    };
  }, [loadCounts]);

  return {
    services: DEAD_LETTER_SERVICES,
    active,
    onActiveChange: (value: string) => setActive(value as DeadLetterService),
    counts,
    isCounting,
    onRefreshCounts: loadCounts,
    onTotalKnown,
  };
}
