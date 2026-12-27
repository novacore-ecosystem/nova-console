import { Card, CardContent, PageSection } from "@novacore-ecosystem/frontend-next-shadcn";

export interface SectionCardProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

/** One framed area of the page, so each job is read on its own */
export function SectionCard({ title, description, actions, children }: SectionCardProps) {
  return (
    <Card>
      <CardContent className="p-5">
        <PageSection title={title} description={description} actions={actions}>
          {children}
        </PageSection>
      </CardContent>
    </Card>
  );
}
