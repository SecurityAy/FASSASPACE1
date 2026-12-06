import { useQuery } from "@tanstack/react-query";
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
const STALE = 5 * 60 * 1000;

function fromActiveDepartments<T extends { department_slug: string }>(rows: T[], includeFacultyWide = false) {
  return rows.filter(
    ({ department_slug }) =>
      activeDepartmentSlugs.has(department_slug) || (includeFacultyWide && department_slug === "general"),
  );
}

export function useFacultyExecutives() {
  return useQuery({
    queryKey: ["executives"],
    queryFn: () =>
      facultyExecutives.map((executive) => {
        const department = executive.department?.trim().toLocaleLowerCase();
        return department && !activeDepartmentNames.has(department) ? { ...executive, department: null } : executive;
      }),
    staleTime: STALE,
  });
}

export function useDepartmentExecutives() {
  return useQuery({
    queryKey: ["department_executives"],
    queryFn: () => fromActiveDepartments<DepartmentExecutive>(departmentExecutives),
    staleTime: STALE,
  });
}

export function useSrcRepresentatives() {
  return useQuery({
    queryKey: ["src_representatives"],
    queryFn: () => fromActiveDepartments<SrcRepresentative>(srcRepresentatives),
    staleTime: STALE,
  });
}

export function useTimetable() {
  return useQuery({
    queryKey: ["timetable_entries"],
    queryFn: () => fromActiveDepartments<TimetableEntry>(timetable, true),
    staleTime: STALE,
  });
}

export function useCourseMaterials() {
  return useQuery({
    queryKey: ["course_materials"],
    queryFn: () => fromActiveDepartments<CourseMaterial>(courseMaterials),
    staleTime: STALE,
  });
}

export function useReports() {
  return useQuery({
    queryKey: ["reports"],
    queryFn: () => [...reports].sort((a, b) => b.month.localeCompare(a.month)),
    staleTime: STALE,
  });
}

export function useAnnouncements() {
  return useQuery({
    queryKey: ["announcements"],
    queryFn: () =>
      [...announcements].sort(
        (a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.date.localeCompare(a.date),
      ),
    staleTime: STALE,
  });
}

export function useEvents() {
  return useQuery({
    queryKey: ["events"],
    queryFn: () => [...events].sort((a, b) => a.date.localeCompare(b.date)),
    staleTime: STALE,
  });
}
