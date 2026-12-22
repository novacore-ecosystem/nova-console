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

  // Counts are read one service at a time so a slow service never blocks the rest
  const loadCounts = useCallback(async () => {
    const id = ++runId.current;
    setCounting(true);
    setCounts(initialCounts());

    for (const service of DEAD_LETTER_SERVICES) {
      let next: CountState;
      try {
        next = { status: "ready", total: await countDeadLetters(service.key) };
      } catch {
        next = { status: "failed" };
      }
      if (id !== runId.current) return;

      setCounts((current) => ({ ...current, [service.key]: next }));
    }

    setCounting(false);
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
  };
}
