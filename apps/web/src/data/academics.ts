/**
 * SAMPLE DATA: timetable and course materials.
 * Replace with the official timetable, or load from Supabase.
 */
import type { CourseMaterial, MaterialType, TimetableEntry, Weekday } from "@/lib/types";
import { site } from "@/lib/site";
import { departments } from "./departments";

const days: Weekday[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const slots: [string, string][] = [
  ["08:00", "10:00"],
  ["10:00", "12:00"],
  ["12:00", "14:00"],
  ["14:00", "16:00"],
];

const courseTitles: Record<string, string[]> = {
  ARC: ["Introduction to Archaeology", "Field Methods in Archaeology", "Cultural Anthropology", "African Prehistory"],
  BOT: ["General Botany", "Plant Anatomy", "Plant Physiology", "Plant Ecology"],
  CHM: ["General Chemistry I", "Organic Chemistry", "Physical Chemistry", "Inorganic Chemistry"],
  CSC: ["Introduction to Computing", "Data Structures", "Operating Systems", "Software Engineering"],
  GLY: ["Physical Geology", "Mineralogy", "Structural Geology", "Petroleum Geology"],
  MAT: ["Elementary Mathematics I", "Linear Algebra", "Real Analysis", "Complex Analysis"],
  MCB: ["General Microbiology", "Microbial Physiology", "Food Microbiology", "Medical Microbiology"],
  PHY: ["General Physics I", "Electromagnetism", "Quantum Mechanics", "Solid State Physics"],
  STA: ["Introduction to Statistics", "Probability Theory", "Statistical Inference", "Regression Analysis"],
  ZOO: ["General Zoology", "Invertebrate Zoology", "Animal Physiology", "Parasitology"],
};

const levelsList = ["100", "200", "300", "400"];

export const timetable: TimetableEntry[] = [];

departments.forEach((d, di) => {
  levelsList.forEach((level, li) => {
    const titles = courseTitles[d.code] ?? [];
    titles.forEach((title, ci) => {
      const code = `${d.code} ${level[0]}${ci + 1}${(ci % 2) + 1}`;
      timetable.push({
        id: `tt-${d.slug}-${level}-${ci}`,
        session: site.currentSession,
        semester: ci % 3 === 2 ? "second" : "first",
        department_slug: d.slug,
        level,
        day: days[(di + li + ci) % days.length],
        start_time: slots[(ci + li) % slots.length][0],
        end_time: slots[(ci + li) % slots.length][1],
        course_code: code,
        course_title: li === 0 ? title : `${title} ${["", "", "II", "III"][li]}`.trim(),
        venue: ci % 2 === 0 ? "Faculty of Science Lecture Theatre" : `${d.name} Lecture Room ${li + 1}`,
      });
    });
  });
});

// Faculty-wide general studies courses
[
  ["GES 101", "Use of English", "Monday", "16:00", "18:00", "Trenchard Hall"],
  ["GES 103", "Nigerian Peoples and Culture", "Wednesday", "16:00", "18:00", "Trenchard Hall"],
  ["GES 105", "Introduction to Philosophy of Science", "Friday", "14:00", "16:00", "Faculty of Science Lecture Theatre"],
].forEach(([code, title, day, start, end, venue], i) => {
  timetable.push({
    id: `tt-general-${i}`,
    session: site.currentSession,
    semester: "first",
    department_slug: "general",
    level: "100",
    day: day as Weekday,
    start_time: start,
    end_time: end,
    course_code: code,
    course_title: title,
    venue,
  });
});

const materialTypes: MaterialType[] = ["Lecture Note", "Past Question", "Study Guide", "Lab Manual"];

export const courseMaterials: CourseMaterial[] = departments.flatMap((d, di) =>
  levelsList.slice(0, 3).flatMap((level, li) =>
    materialTypes.slice(0, 3 - (li === 2 ? 1 : 0)).map((type, ti) => {
      const title = courseTitles[d.code]?.[ti] ?? d.name;
      const code = `${d.code} ${level[0]}${ti + 1}${(ti % 2) + 1}`;
      const material: CourseMaterial = {
        id: `cm-${d.slug}-${level}-${ti}`,
        title:
          type === "Past Question"
            ? `${code} Past Questions (2021–2025)`
            : type === "Study Guide"
              ? `${title}: Study Guide`
              : `${title}: ${type}s`,
        course_code: code,
        department_slug: d.slug,
        level,
        semester: ti % 2 === 0 ? "first" : "second",
        type,
        file_path: null,
        file_size: `${((di + 2) * 0.7 + ti + li).toFixed(1)} MB`,
        uploaded_at: new Date(2026, 9 - ((di + ti) % 4), 3 + di).toISOString(),
      };
      return material;
    }),
  ),
);
