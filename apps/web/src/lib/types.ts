import type { DepartmentSlug } from "@fassa/shared";

export type Level = "100" | "200" | "300" | "400" | "500";
export type Semester = "first" | "second";

export interface Department {
  slug: DepartmentSlug;
  name: string;
  code: string;
  description: string;
}

export interface Executive {
  id: string;
  name: string;
  position: string;
  portfolio?: string | null;
  responsibilities?: string[] | null;
  email?: string | null;
  phone?: string | null;
  department?: string | null;
  level?: string | null;
  image_url?: string | null;
  sort_order?: number | null;
}

export interface DepartmentExecutive extends Executive {
  department_slug: string;
}

export interface SrcRepresentative {
  id: string;
  name: string;
  role?: string | null;
  department_slug: string;
  level?: string | null;
  email?: string | null;
  phone?: string | null;
  image_url?: string | null;
  sort_order?: number | null;
}

export type Weekday = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";

export interface TimetableEntry {
  id: string;
  session: string;
  semester: Semester;
  department_slug: string; // 'general' for faculty-wide
  level: string;
  day: Weekday;
  start_time: string;
  end_time: string;
  course_code: string;
  course_title: string;
  venue: string;
}

export type MaterialType = "Lecture Note" | "Past Question" | "Study Guide" | "Lab Manual";

export interface CourseMaterial {
  id: string;
  title: string;
  course_code: string;
  department_slug: string;
  level: string;
  semester?: Semester | null;
  type: MaterialType;
  file_path?: string | null;
  file_size?: string | null;
  uploaded_at: string;
}

export interface ReportSection {
  heading: string;
  body: string;
}

export interface ReportStat {
  label: string;
  value: string;
}

export interface Report {
  id: string;
  slug: string;
  title: string;
  month: string; // YYYY-MM
  summary: string;
  highlights: string[];
  sections: ReportSection[];
  stats?: ReportStat[];
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  category: string;
  date: string;
  pinned?: boolean;
}

export interface FacultyEvent {
  id: string;
  title: string;
  description?: string | null;
  date: string;
  venue?: string | null;
}

export interface ConstitutionSection {
  number: string;
  text: string;
}

export interface ConstitutionArticle {
  number: number;
  title: string;
  sections: ConstitutionSection[];
}
