import { useMemo, useState } from "react";
import { Mail, Phone, Search } from "lucide-react";
import { PageHeader, EmptyState, ErrorState, FadeIn } from "@/components/shared";
import { Avatar } from "@/components/PersonCard";
import { Input } from "@/components/ui/form-controls";
import { Badge, Skeleton } from "@/components/ui/misc";
import { departments, departmentName } from "@/data/departments";
import { useSrcRepresentatives } from "@/hooks/useFacultyData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { LeadershipNav } from "./LeadershipNav";

export default function SrcRepresentatives() {
  useDocumentTitle("SRC Representatives");
  const { data, isLoading, error } = useSrcRepresentatives();
  const [query, setQuery] = useState("");

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = (data ?? []).filter(
      (r) =>
        !q ||
        r.name.toLowerCase().includes(q) ||
        departmentName(r.department_slug).toLowerCase().includes(q),
    );
    return departments
      .map((d) => ({ dept: d, reps: filtered.filter((r) => r.department_slug === d.slug) }))
      .filter((g) => g.reps.length > 0);
  }, [data, query]);

  const leader = data?.find((r) => r.role?.toLowerCase().includes("leader"));

  return (
    <>
      <PageHeader
        eyebrow="Leadership"
        title="Faculty SRC Representatives"
        description="Your elected voices in the Students' Representative Council. They make the association's rules, approve its budget and hold the executives to account."
      />
      <LeadershipNav />
      <section className="container py-12 md:py-16">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {leader ? (
            <div className="flex items-center gap-4 rounded-lg border border-secondary bg-secondary/15 p-4">
              <Avatar name={leader.name} imageUrl={leader.image_url} />
              <div>
                <Badge variant="yellow">{leader.role}</Badge>
                <p className="mt-1 font-bold text-primary-dark">{leader.name}</p>
                <p className="text-xs text-muted-foreground">{departmentName(leader.department_slug)}</p>
              </div>
            </div>
          ) : (
            <span />
          )}
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or department"
              className="pl-10"
              aria-label="Search SRC representatives"
            />
          </div>
        </div>

        {error && <ErrorState message={(error as Error).message} />}
        {isLoading && <Skeleton className="h-64 w-full" />}
        {!isLoading && !error && grouped.length === 0 && (
          <EmptyState title="No representatives found" description="Try a different name or department." />
        )}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {grouped.map(({ dept, reps }, i) => (
            <FadeIn key={dept.slug} delay={(i % 3) * 0.05}>
              <div className="h-full overflow-hidden rounded-lg border bg-card shadow-sm">
                <div className="flex items-center justify-between bg-primary px-5 py-3 text-white">
                  <h3 className="font-display font-bold">{dept.name}</h3>
                  <span className="rounded bg-secondary px-1.5 py-0.5 text-[11px] font-bold text-primary-dark">
                    {dept.code}
                  </span>
                </div>
                <ul className="divide-y">
                  {reps.map((r) => (
                    <li key={r.id} className="flex items-center gap-3 px-5 py-4">
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-primary-dark">{r.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {r.role ?? "SRC Representative"}
                          {r.level && ` · ${r.level} Level`}
                        </p>
                      </div>
                      {r.email && (
                        <a
                          href={`mailto:${r.email}`}
                          aria-label={`Email ${r.name}`}
                          className="rounded-full bg-muted p-2 text-primary hover:bg-primary hover:text-white"
                        >
                          <Mail className="h-4 w-4" />
                        </a>
                      )}
                      {r.phone && (
                        <a
                          href={`tel:${r.phone.replace(/\s/g, "")}`}
                          aria-label={`Call ${r.name}`}
                          className="rounded-full bg-muted p-2 text-primary hover:bg-primary hover:text-white"
                        >
                          <Phone className="h-4 w-4" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
