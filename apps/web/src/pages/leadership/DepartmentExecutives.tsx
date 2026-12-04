import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Building2 } from "lucide-react";
import { PageHeader, EmptyState, ErrorState } from "@/components/shared";
import { PersonCard } from "@/components/PersonCard";
import { Skeleton } from "@/components/ui/misc";
import { departments, getDepartment } from "@/data/departments";
import { useDepartmentExecutives } from "@/hooks/useFacultyData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { cn } from "@/lib/utils";
import { LeadershipNav } from "./LeadershipNav";

export default function DepartmentExecutives() {
  useDocumentTitle("Department Executives");
  const [params, setParams] = useSearchParams();
  const selected = getDepartment(params.get("d") ?? "") ?? departments[0];
  const { data, isLoading, error } = useDepartmentExecutives();

  const execs = useMemo(
    () =>
      (data ?? [])
        .filter((e) => e.department_slug === selected.slug)
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    [data, selected.slug],
  );

  return (
    <>
      <PageHeader
        eyebrow="Leadership"
        title="Department Executives"
        description="Every department in the Faculty of Science has its own student association. Choose a department to see its leaders."
      />
      <LeadershipNav />
      <section className="container grid min-w-0 grid-cols-1 gap-8 py-12 md:py-16 lg:grid-cols-[280px_1fr]">
        <aside className="min-w-0">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Departments</p>
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {departments.map((d) => (
              <button
                key={d.slug}
                type="button"
                onClick={() => setParams({ d: d.slug }, { replace: true })}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-colors",
                  d.slug === selected.slug
                    ? "border-primary bg-primary text-white shadow-brand"
                    : "bg-card hover:border-primary/40 hover:text-primary",
                )}
              >
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 text-[11px] font-bold",
                    d.slug === selected.slug ? "bg-secondary text-primary-dark" : "bg-primary/10 text-primary",
                  )}
                >
                  {d.code}
                </span>
                {d.name}
              </button>
            ))}
          </div>
        </aside>

        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="mb-8 flex items-start gap-4 rounded-lg bg-muted p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                  <Building2 className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <h2 className="break-words text-xl font-extrabold text-primary-dark sm:text-2xl">Department of {selected.name}</h2>
                  <p className="mt-1 text-muted-foreground">{selected.description}</p>
                </div>
              </div>

              {error && <ErrorState message={(error as Error).message} />}
              {isLoading && (
                <div className="grid gap-5 md:grid-cols-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-40" />
                  ))}
                </div>
              )}
              {!isLoading && !error && execs.length === 0 && (
                <EmptyState
                  title="No executives listed for this department yet"
                  description="The departmental association will publish its executives soon."
                />
              )}
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {execs.map((e, i) => (
                  <PersonCard
                    key={e.id}
                    name={e.name}
                    position={e.position}
                    portfolio={e.portfolio}
                    subtitle={e.level ? `${e.level} Level` : null}
                    responsibilities={e.responsibilities}
                    email={e.email}
                    phone={e.phone}
                    imageUrl={e.image_url}
                    featured={i === 0}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
