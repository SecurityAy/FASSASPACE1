import { Link } from "react-router-dom";
import { ArrowRight, FileText } from "lucide-react";
import { PageHeader, EmptyState, ErrorState, FadeIn } from "@/components/shared";
import { Skeleton } from "@/components/ui/misc";
import { useReports } from "@/hooks/useFacultyData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { formatMonth } from "@/lib/utils";

export default function Reports() {
  useDocumentTitle("Monthly Activity Reports");
  const { data, isLoading, error } = useReports();
  const [latest, ...older] = data ?? [];

  return (
    <>
      <PageHeader
        eyebrow="Transparency"
        title="Monthly Faculty Activity Reports"
        description="A public record of what the FASSA Executive Council did each month: projects, events, meetings and initiatives."
      />
      <section className="container py-12 md:py-16">
        {error && <ErrorState message={(error as Error).message} />}
        {isLoading && (
          <div className="grid gap-5 md:grid-cols-2">
            <Skeleton className="h-64 md:col-span-2" />
            <Skeleton className="h-44" />
            <Skeleton className="h-44" />
          </div>
        )}
        {!isLoading && !error && !latest && (
          <EmptyState title="No reports published yet" description="The first monthly report will appear here." />
        )}

        {latest && (
          <FadeIn className="mb-10">
            <Link
              to={`/reports/${latest.slug}`}
              className="group grid overflow-hidden rounded-xl border bg-card shadow-brand transition-shadow hover:shadow-brand-lg md:grid-cols-[1fr_1.4fr]"
            >
              <div className="relative overflow-hidden bg-brand-gradient p-8 text-white">
                <div className="pointer-events-none absolute inset-0 bg-sunburst" aria-hidden />
                <div className="relative">
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary-dark">
                    Latest
                  </span>
                  <p className="mt-6 font-display text-4xl font-extrabold">{formatMonth(latest.month)}</p>
                  {latest.stats && (
                    <div className="mt-6 grid grid-cols-2 gap-4">
                      {latest.stats.slice(0, 4).map((s) => (
                        <div key={s.label}>
                          <p className="font-display text-2xl font-bold text-secondary">{s.value}</p>
                          <p className="text-xs text-white/75">{s.label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col justify-center p-8">
                <h2 className="text-2xl font-extrabold text-primary-dark">{latest.title}</h2>
                <p className="mt-2 text-muted-foreground">{latest.summary}</p>
                <ul className="mt-4 space-y-1.5">
                  {latest.highlights.slice(0, 4).map((h) => (
                    <li key={h} className="flex gap-2 text-sm">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-secondary" />
                      {h}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-primary group-hover:underline">
                  Read full report <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </FadeIn>
        )}

        {older.length > 0 && (
          <>
            <h2 className="mb-5 text-xl font-extrabold text-primary-dark">Earlier reports</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {older.map((r, i) => (
                <FadeIn key={r.id} delay={(i % 3) * 0.05}>
                  <Link
                    to={`/reports/${r.slug}`}
                    className="group flex h-full flex-col rounded-lg border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-brand"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FileText className="h-5 w-5" />
                      </span>
                      <p className="font-display text-lg font-bold text-primary-dark">{formatMonth(r.month)}</p>
                    </div>
                    <p className="flex-1 text-sm text-muted-foreground">{r.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Read report <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
