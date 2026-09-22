/**
 * Wraps an async action so calls made while a previous one is still pending are dropped (returns
 * `false`) instead of queued or run concurrently — used to keep exactly one cursor request in flight.
 */
export function singleFlight<TArgs extends unknown[]>(
  action: (...args: TArgs) => Promise<unknown>,
) {
  let inFlight = false;

  return (...args: TArgs): boolean => {
    if (inFlight) return false;
    inFlight = true;

    let pending: Promise<unknown>;
    try {
      pending = action(...args);
    } catch (error) {
      inFlight = false;
      throw error;
    }
    void pending.then(
      () => {
        inFlight = false;
      },
      () => {
        inFlight = false;
      },
    );
    return true;
  };
}
