import { site } from "@/lib/site";

/** The frame for long-form pages: title, last-updated line, readable text. */
export function LegalPage({
  title,
  intro,
  updated = true,
  children,
}: {
  title: string;
  intro?: string;
  updated?: boolean;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-14">
      <header className="max-w-3xl">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 text-lg text-pencil">{intro}</p>}
        {updated && (
          <p className="mt-4 inline-block rounded-full bg-card px-4 py-1 text-sm font-medium text-pencil">
            Last updated: {site.legalUpdated}
          </p>
        )}
      </header>
      <div className="prose-legal mt-10">{children}</div>
    </article>
  );
}
