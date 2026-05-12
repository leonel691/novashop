import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  title: string;
  description: string;
  docRefs?: string[];
};

export function AdminModulePlaceholder({ title, description, docRefs }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-neutral-600">{description}</p>
      </div>
      <Card className="max-w-2xl border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader>
          <CardTitle>Module à brancher</CardTitle>
          <CardDescription>
            Cette section est structurée pour accueillir les écrans métier décrits dans la documentation
            produit (API, rôles, workflows).
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-neutral-600">
          {docRefs?.length ? (
            <ul className="list-inside list-disc space-y-1">
              {docRefs.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          ) : (
            <p>Les données et actions seront reliées au backend dans une prochaine itération.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
