import type { ReactNode } from "react";

export interface HowToProps {
  title: string;
  steps: string[];
  example?: string;
  children?: ReactNode;
}

/** Short usage guide shown under a configuration area */
export function HowTo({ title, steps, example, children }: HowToProps) {
  return (
    <div className="grid gap-2 rounded-lg border border-dashed border-border bg-muted/30 p-4 text-sm">
      <p className="font-medium">{title}</p>
      <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      {example ? (
        <pre className="overflow-x-auto rounded-md bg-background p-3 font-mono text-xs">{example}</pre>
      ) : null}
      {children}
    </div>
  );
}
