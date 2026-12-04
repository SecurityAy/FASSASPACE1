import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { departments } from "@/data/departments";
import type {
  Announcement,
  CourseMaterial,
  DepartmentExecutive,
  Executive,
  FacultyEvent,
  Report,
  SrcRepresentative,
  TimetableEntry,
} from "@/lib/types";
import { departmentExecutives, facultyExecutives, srcRepresentatives } from "@/data/leadership";
import { courseMaterials, timetable } from "@/data/academics";
import { announcements, events, reports } from "@/data/updates";

const activeDepartmentSlugs = new Set<string>(departments.map(({ slug }) => slug));
const activeDepartmentNames = new Set(departments.map(({ name }) => name.toLocaleLowerCase()));

/**
 * Reads a table from Supabase when it is configured.
 * Otherwise returns the bundled sample data so the site works out of the box.
 */
async function fromTable<T>(
  table: string,
  fallback: T[],
  order?: { column: string; ascending?: boolean },
): Promise<T[]> {
  if (!supabase) return fallback;
  const base = supabase.from(table).select("*");
  const { data, error } = order
    ? await base.order(order.column, { ascending: order.ascending ?? true })
    : await base;
  if (error) throw error;
  return (data ?? []) as T[];
}

async function fromActiveDepartments<T extends { department_slug: string }>(
  table: string,
  fallback: T[],
  order?: { column: string; ascending?: boolean },
  includeFacultyWide = false,
): Promise<T[]> {
  const rows = await fromTable(table, fallback, order);
  return rows.filter(
    ({ department_slug }) =>
      activeDepartmentSlugs.has(department_slug) || (includeFacultyWide && department_slug === "general"),
  );
}

const STALE = 5 * 60 * 1000;

export function useFacultyExecutives() {
  return useQuery({
    queryKey: ["executives"],
    queryFn: async () => {
      const rows = await fromTable<Executive>("executives", facultyExecutives, { column: "sort_order" });
      return rows.map((executive) => {
        const department = executive.department?.trim().toLocaleLowerCase();
        return department && !activeDepartmentNames.has(department) ? { ...executive, department: null } : executive;
      });
    },
    staleTime: STALE,
  });
}

export function useDepartmentExecutives() {
  return useQuery({
    queryKey: ["department_executives"],
    queryFn: () =>
      fromActiveDepartments<DepartmentExecutive>("department_executives", departmentExecutives, {
        column: "sort_order",
      }),
    staleTime: STALE,
  });
}

export function useSrcRepresentatives() {
  return useQuery({
    queryKey: ["src_representatives"],
    queryFn: () =>
      fromActiveDepartments<SrcRepresentative>("src_representatives", srcRepresentatives, {
        column: "sort_order",
      }),
    staleTime: STALE,
  });
}

export function useTimetable() {
  return useQuery({
    queryKey: ["timetable_entries"],
    queryFn: () =>
      fromActiveDepartments<TimetableEntry>("timetable_entries", timetable, { column: "start_time" }, true),
    staleTime: STALE,
  });
}

export function useCourseMaterials() {
  return useQuery({
    queryKey: ["course_materials"],
    queryFn: () =>
      fromActiveDepartments<CourseMaterial>("course_materials", courseMaterials, {
        column: "uploaded_at",
        ascending: false,
      }),
    staleTime: STALE,
  });
}

export function useReports() {
  return useQuery({
    queryKey: ["reports"],
    queryFn: async () => {
      const rows = await fromTable<Report>("reports", reports);
      return [...rows].sort((a, b) => b.month.localeCompare(a.month));
    },
    staleTime: STALE,
  });
}

export function useAnnouncements() {
  return useQuery({
    queryKey: ["announcements"],
    queryFn: async () => {
      const rows = await fromTable<Announcement>("announcements", announcements);
      return [...rows].sort(
        (a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.date.localeCompare(a.date),
      );
    },
    staleTime: STALE,
  });
}

export function useEvents() {
  return useQuery({
    queryKey: ["events"],
    queryFn: async () => {
      const rows = await fromTable<FacultyEvent>("events", events);
      return [...rows].sort((a, b) => a.date.localeCompare(b.date));
    },
    staleTime: STALE,
  });
}
