import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Download, FileQuestion, FlaskConical, Loader2, Lock, NotebookPen, Search } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, EmptyState, ErrorState, Notice } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/form-controls";
import { Badge, Skeleton } from "@/components/ui/misc";
import { departments, departmentName, getDepartment, levels } from "@/data/departments";
import { useAuth } from "@/hooks/useAuth";
import { useCourseMaterials } from "@/hooks/useFacultyData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { COURSE_MATERIALS_BUCKET, supabase } from "@/integrations/supabase/client";
import type { CourseMaterial, MaterialType } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const typeIcons: Record<MaterialType, typeof BookOpen> = {
  "Lecture Note": NotebookPen,
  "Past Question": FileQuestion,
  "Study Guide": BookOpen,
  "Lab Manual": FlaskConical,
};

const types: MaterialType[] = ["Lecture Note", "Past Question", "Study Guide", "Lab Manual"];

function DownloadButton({ material }: { material: CourseMaterial }) {
  const { user } = useAuth();
  const location = useLocation();
  const [busy, setBusy] = useState(false);

  if (!user) {
    return (
      <Button asChild variant="outline" size="sm">
        <Link to={`/sign-in?redirect=${encodeURIComponent(location.pathname)}`}>
          <Lock /> Sign in to download
        </Link>
      </Button>
    );
  }

  if (!material.file_path || !supabase) {
    return (
      <Button variant="outline" size="sm" disabled>
        Not uploaded yet
      </Button>
    );
  }

  const download = async () => {
    setBusy(true);
    const { data, error } = await supabase!.storage
      .from(COURSE_MATERIALS_BUCKET)
      .createSignedUrl(material.file_path!, 60);
    setBusy(false);
    if (error || !data) {
      toast.error("Couldn't get the file. Please try again.");
      return;
    }
    window.open(data.signedUrl, "_blank", "noopener");
  };

  return (
    <Button size="sm" onClick={download} disabled={busy}>
      {busy ? <Loader2 className="animate-spin" /> : <Download />} Download
    </Button>
  );
}

export default function CourseMaterials() {
  useDocumentTitle("Course Materials");
  const { user, profile } = useAuth();
  const { data, isLoading, error } = useCourseMaterials();

  const [query, setQuery] = useState("");
  const [dept, setDept] = useState(getDepartment(profile?.department_slug ?? "")?.slug ?? "all");
  const [level, setLevel] = useState("all");
  const [type, setType] = useState<"all" | MaterialType>("all");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data ?? []).filter(
      (m) =>
        (dept === "all" || m.department_slug === dept) &&
        (level === "all" || m.level === level) &&
        (type === "all" || m.type === type) &&
        (!q || m.title.toLowerCase().includes(q) || m.course_code.toLowerCase().replace(/\s/g, "").includes(q.replace(/\s/g, ""))),
    );
  }, [data, query, dept, level, type]);

  const reset = () => {
    setQuery("");
    setDept("all");
    setLevel("all");
    setType("all");
  };

  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="Course Materials"
        description="Lecture notes, past questions, study guides and lab manuals, organised by department, level and course code."
      />

      <section className="container py-10 md:py-14">
        {!user && (
          <Notice className="mb-6">
            Anyone can browse the library. <Link to="/sign-in" className="font-semibold underline">Sign in</Link> or{" "}
            <Link to="/sign-up" className="font-semibold underline">create a student account</Link> to download files.
          </Notice>
        )}

        <div className="mb-8 grid gap-4 rounded-lg border bg-card p-5 shadow-sm md:grid-cols-2 lg:grid-cols-[2fr_1.3fr_1fr_1.2fr]">
          <div className="grid gap-1.5">
            <Label htmlFor="cm-search">Search</Label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="cm-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Course code or title, e.g. CHM 101"
                className="pl-10"
              />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="cm-dept">Department</Label>
            <Select id="cm-dept" value={dept} onChange={(e) => setDept(e.target.value)}>
              <option value="all">All departments</option>
              {departments.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="cm-level">Level</Label>
            <Select id="cm-level" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="all">All levels</option>
              {levels.map((l) => (
                <option key={l} value={l}>
                  {l} Level
                </option>
              ))}
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="cm-type">Type</Label>
            <Select id="cm-type" value={type} onChange={(e) => setType(e.target.value as "all" | MaterialType)}>
              <option value="all">All types</option>
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}s
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{results.length}</span> resource
            {results.length === 1 ? "" : "s"} found
          </p>
          <Button variant="link" size="sm" onClick={reset}>
            Clear filters
          </Button>
        </div>

        {error && <ErrorState message={(error as Error).message} />}
        {isLoading && (
          <div className="grid gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-20" />
            ))}
          </div>
        )}
        {!isLoading && !error && results.length === 0 && (
          <EmptyState title="No materials match your filters" description="Try another course code or clear the filters." />
        )}

        <ul className="grid gap-3">
          <AnimatePresence initial={false}>
            {results.map((m) => {
              const Icon = typeIcons[m.type] ?? BookOpen;
              return (
                <motion.li
                  key={m.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4 rounded-lg border bg-card p-4 shadow-sm transition-shadow hover:shadow-brand sm:flex-row sm:items-center"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="solid">{m.course_code}</Badge>
                      <Badge variant={m.type === "Past Question" ? "yellow" : "default"}>{m.type}</Badge>
                    </div>
                    <p className="mt-1.5 font-semibold text-primary-dark">{m.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {departmentName(m.department_slug)} · {m.level} Level
                      {m.file_size && ` · ${m.file_size}`} · Added {formatDate(m.uploaded_at)}
                    </p>
                  </div>
                  <DownloadButton material={m} />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </section>
    </>
  );
}
