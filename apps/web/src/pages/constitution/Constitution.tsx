import { Fragment, useMemo, useState } from "react";
import { Printer, Search, X } from "lucide-react";
import { PageHeader, EmptyState, Notice } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form-controls";
import { constitution, constitutionMeta } from "@/data/constitution";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return (
    <>
      {parts.map((p, i) =>
        p.toLowerCase() === query.toLowerCase() ? (
          <mark key={i} className="rounded bg-secondary px-0.5 text-primary-dark">
            {p}
          </mark>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

export default function Constitution() {
  useDocumentTitle("FASSA Constitution");
  const [query, setQuery] = useState("");
  const q = query.trim();

  const articles = useMemo(() => {
    if (!q) return constitution;
    const lower = q.toLowerCase();
    return constitution
      .map((a) => {
        const titleMatch = a.title.toLowerCase().includes(lower);
        const sections = titleMatch ? a.sections : a.sections.filter((s) => s.text.toLowerCase().includes(lower));
        return { ...a, sections };
      })
      .filter((a) => a.sections.length > 0);
  }, [q]);

  const matchCount = q ? articles.reduce((n, a) => n + a.sections.length, 0) : 0;

  return (
    <>
      <PageHeader
        eyebrow="Governing document"
        title="The FASSA Constitution"
        description="The rules, principles and governance framework of the Faculty of Science Students' Association."
      />

      <section className="container grid gap-10 py-12 md:py-16 lg:grid-cols-[260px_1fr]">
        <aside className="no-print">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search provisions"
                className="pl-10 pr-9"
                aria-label="Search the constitution"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            {q && (
              <p className="text-xs text-muted-foreground">
                {matchCount} matching provision{matchCount === 1 ? "" : "s"}
              </p>
            )}
            <nav aria-label="Articles" className="max-h-[60vh] overflow-y-auto rounded-lg border bg-card p-2">
              <a href="#preamble" className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-muted">
                Preamble
              </a>
              {constitution.map((a) => (
                <a
                  key={a.number}
                  href={`#article-${a.number}`}
                  className="flex gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                >
                  <span className="w-6 shrink-0 font-bold text-primary">{a.number}.</span>
                  <span className="min-w-0 break-words">{a.title}</span>
                </a>
              ))}
            </nav>
            <Button variant="outline" className="w-full" onClick={() => window.print()}>
              <Printer /> Print or save as PDF
            </Button>
          </div>
        </aside>

        <div className="min-w-0 max-w-3xl">
          <Notice className="no-print mb-8">
            <strong>Template text.</strong> Replace this with the ratified FASSA constitution in{" "}
            <code className="rounded bg-white/60 px-1">src/data/constitution.ts</code>.
          </Notice>

          <header className="mb-10 border-b pb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">University of Ibadan</p>
            <h2 className="mt-2 text-3xl font-extrabold text-primary-dark">{constitutionMeta.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">Last amended: {constitutionMeta.lastAmended}</p>
          </header>

          {!q && (
            <section id="preamble" className="mb-10 scroll-mt-28">
              <h3 className="mb-3 text-xl font-extrabold text-primary-dark">Preamble</h3>
              <p className="border-l-4 border-secondary pl-5 italic leading-relaxed text-foreground/85">
                {constitutionMeta.preamble}
              </p>
            </section>
          )}

          {articles.length === 0 && <EmptyState title="No provisions match your search" />}

          <div className="space-y-10">
            {articles.map((a) => (
              <section key={a.number} id={`article-${a.number}`} className="scroll-mt-28">
                <h3 className="mb-4 flex flex-wrap items-baseline gap-3 text-xl font-extrabold text-primary-dark">
                  <span className="rounded-md bg-primary px-2.5 py-1 text-sm text-white">Article {a.number}</span>
                  <Highlight text={a.title} query={q} />
                </h3>
                <ol className="space-y-3">
                  {a.sections.map((s) => (
                    <li key={s.number} className="flex gap-4 leading-relaxed">
                      <span className="w-10 shrink-0 font-semibold text-primary">{s.number}</span>
                      <span className="min-w-0 break-words text-foreground/85">
                        <Highlight text={s.text} query={q} />
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
