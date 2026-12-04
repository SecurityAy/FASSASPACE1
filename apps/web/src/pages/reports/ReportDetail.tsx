import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, Printer } from "lucide-react";
import { PageHeader, ErrorState } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/misc";
import { useReports } from "@/hooks/useFacultyData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { formatMonth } from "@/lib/utils";
import NotFound from "@/pages/NotFound";

export default function ReportDetail() {
  const { slug } = useParams();
  const { data, isLoading, error } = useReports();
  const index = (data ?? []).findIndex((r) => r.slug === slug);
  const report = index >= 0 ? data![index] : undefined;
  useDocumentTitle(report ? report.title : "Report");

  if (isLoading) {
    return (
      <div className="container py-16">
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }
  if (error) {
    return (
      <div className="container py-16">
        <ErrorState message={(error as Error).message} />
      </div>
    );
  }
  if (!report) return <NotFound />;

  const newer = index > 0 ? data![index - 1] : undefined;
  const older = index < data!.length - 1 ? data![index + 1] : undefined;

  return (
    <>
      <PageHeader eyebrow={formatMonth(report.month)} title={report.title} description={report.summary}>
        <Button asChild variant="onDark" size="sm" className="no-print">
          <Link to="/reports">
            <ArrowLeft /> All reports
          </Link>
        </Button>
      </PageHeader>

      <article className="container grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          {report.stats && report.stats.length > 0 && (
            <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {report.stats.map((s) => (
                <div key={s.label} className="rounded-lg border-b-4 border-secondary bg-muted p-5">
                  <p className="font-display text-3xl font-extrabold text-primary">{s.value}</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-8">
            {report.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="mb-2 flex items-center gap-3 text-2xl font-extrabold text-primary-dark">
                  <span className="h-6 w-1.5 rounded bg-secondary" aria-hidden />
                  {s.heading}
                </h2>
                <p className="leading-relaxed text-foreground/85">{s.body}</p>
              </section>
            ))}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-lg border bg-card p-6 shadow-sm lg:sticky lg:top-24">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-accent">Highlights</h3>
            <ul className="space-y-3">
              {report.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  {h}
                </li>
              ))}
            </ul>
            <Button variant="outline" className="no-print mt-6 w-full" onClick={() => window.print()}>
              <Printer /> Print or save as PDF
            </Button>
          </div>
        </aside>
      </article>

      <nav className="no-print container flex justify-between gap-4 border-t py-8" aria-label="Report navigation">
        {older ? (
          <Link to={`/reports/${older.slug}`} className="group flex items-center gap-2 text-sm font-semibold text-primary">
            <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {formatMonth(older.month)}
          </Link>
        ) : (
          <span />
        )}
        {newer && (
          <Link to={`/reports/${newer.slug}`} className="group flex items-center gap-2 text-sm font-semibold text-primary">
            {formatMonth(newer.month)}
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </nav>
    </>
  );
}
