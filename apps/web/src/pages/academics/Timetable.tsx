import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, Printer } from "lucide-react";
import { PageHeader, EmptyState, ErrorState } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Label, Select } from "@/components/ui/form-controls";
import { Badge, ChipGroup, Skeleton } from "@/components/ui/misc";
import { departments, departmentName, getDepartment, levels } from "@/data/departments";
import { useAuth } from "@/hooks/useAuth";
import { useTimetable } from "@/hooks/useFacultyData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import type { Semester, Weekday } from "@/lib/types";
import { site } from "@/lib/site";
import { formatTime } from "@/lib/utils";

const weekdays: Weekday[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function Timetable() {
  useDocumentTitle("Academic Timetable");
  const { profile } = useAuth();
  const { data, isLoading, error } = useTimetable();

  const [dept, setDept] = useState<string>(
    getDepartment(profile?.department_slug ?? "")?.slug ?? departments[0].slug,
  );
  const [level, setLevel] = useState<string>(profile?.level || "100");
  const [semester, setSemester] = useState<Semester>(site.currentSemester);

  const byDay = useMemo(() => {
    const rows = (data ?? []).filter(
      (e) =>
        (e.department_slug === dept || e.department_slug === "general") &&
        e.level === level &&
        e.semester === semester,
    );
    return weekdays
      .map((day) => ({
        day,
        entries: rows.filter((r) => r.day === day).sort((a, b) => a.start_time.localeCompare(b.start_time)),
      }))
      .filter((d) => d.entries.length > 0 || d.day !== "Saturday");
  }, [data, dept, level, semester]);

  const total = byDay.reduce((n, d) => n + d.entries.length, 0);
  const today = new Date().toLocaleDateString("en-GB", { weekday: "long" });

  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="Academic Timetable"
        description={`Lecture schedules for the ${site.currentSession} session by department, level and semester.`}
      />

      <section className="container py-10 md:py-14">
        <div className="no-print mb-8 grid gap-5 rounded-lg border bg-card p-5 shadow-sm md:grid-cols-[1fr_auto_auto] md:items-end">
          <div className="grid gap-1.5">
            <Label htmlFor="tt-dept">Department</Label>
            <Select id="tt-dept" value={dept} onChange={(e) => setDept(e.target.value)}>
              {departments.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid gap-1.5">
            <span className="text-sm font-medium">Level</span>
            <ChipGroup
              label="Level"
              value={level}
              onChange={setLevel}
              options={levels.map((l) => ({ value: l as string, label: l }))}
            />
          </div>
          <div className="grid gap-1.5">
            <span className="text-sm font-medium">Semester</span>
            <ChipGroup
              label="Semester"
              value={semester}
              onChange={setSemester}
              options={[
                { value: "first" as Semester, label: "First" },
                { value: "second" as Semester, label: "Second" },
              ]}
            />
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-primary-dark">
              {departmentName(dept)} · {level} Level
            </h2>
            <p className="text-sm text-muted-foreground">
              {semester === "first" ? "First" : "Second"} semester, {site.currentSession} · {total} lectures per
              week
            </p>
          </div>
          <Button variant="outline" onClick={() => window.print()} className="no-print">
            <Printer /> Print timetable
          </Button>
        </div>

        {error && <ErrorState message={(error as Error).message} />}
        {isLoading && <Skeleton className="h-80 w-full" />}
        {!isLoading && !error && total === 0 && (
          <EmptyState
            title="No lectures found for this selection"
            description="The timetable for this department and level hasn't been published yet."
          />
        )}

        {total > 0 && (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {byDay.map(({ day, entries }, i) => (
              <motion.div
                key={day}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="overflow-hidden rounded-lg border bg-card shadow-sm"
              >
                <div
                  className={
                    day === today
                      ? "flex items-center justify-between bg-secondary px-4 py-3 text-primary-dark"
                      : "flex items-center justify-between bg-primary px-4 py-3 text-white"
                  }
                >
                  <h3 className="font-display font-bold">{day}</h3>
                  {day === today && <Badge variant="solid">Today</Badge>}
                </div>
                <div className="space-y-3 p-3">
                  {entries.length === 0 && <p className="p-2 text-sm text-muted-foreground">No lectures</p>}
                  {entries.map((e) => (
                    <div key={e.id} className="rounded-md border-l-4 border-secondary bg-muted p-3">
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                        <Clock className="h-3.5 w-3.5" />
                        {formatTime(e.start_time)} – {formatTime(e.end_time)}
                      </p>
                      <p className="mt-1 font-display font-bold text-primary-dark">{e.course_code}</p>
                      <p className="text-sm leading-snug">{e.course_title}</p>
                      <p className="mt-1.5 flex items-start gap-1 text-xs text-muted-foreground">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        {e.venue}
                      </p>
                      {e.department_slug === "general" && (
                        <Badge variant="outline" className="mt-2">
                          Faculty-wide
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
        <p className="mt-6 text-xs text-muted-foreground">
          Timetables can change. Always confirm with your department or course lecturer.
        </p>
      </section>
    </>
  );
}
