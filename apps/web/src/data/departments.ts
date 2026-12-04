import type { Department } from "@/lib/types";

/** Departments in the Faculty of Science. Check against the current faculty list. */
export const departments: Department[] = [
  {
    slug: "archaeology-anthropology",
    name: "Archaeology & Anthropology",
    code: "ARC",
    description: "The study of human pasts, cultures and material heritage, from excavation to ethnography.",
  },
  {
    slug: "botany",
    name: "Botany",
    code: "BOT",
    description: "Plant biology, from plant anatomy and physiology to taxonomy and ecology.",
  },
  {
    slug: "chemistry",
    name: "Chemistry",
    code: "CHM",
    description: "Organic, inorganic, physical and industrial chemistry, with intensive laboratory practice.",
  },
  {
    slug: "geology",
    name: "Geology",
    code: "GLY",
    description: "Earth materials, structures and processes, with field mapping and resource exploration.",
  },
  {
    slug: "mathematics",
    name: "Mathematics",
    code: "MAT",
    description: "Pure and applied mathematics: analysis, algebra, differential equations and modelling.",
  },
  {
    slug: "microbiology",
    name: "Microbiology",
    code: "MCB",
    description: "Microorganisms and their roles in health, industry, food and the environment.",
  },
  {
    slug: "physics",
    name: "Physics",
    code: "PHY",
    description: "Matter, energy and the laws of nature, from mechanics to electronics and geophysics.",
  },
  {
    slug: "statistics",
    name: "Statistics",
    code: "STA",
    description: "Probability, inference and data analysis for research, industry and government.",
  },
  {
    slug: "zoology",
    name: "Zoology",
    code: "ZOO",
    description: "Animal biology, including entomology, parasitology, fisheries and wildlife ecology.",
  },
];

export const levels = ["100", "200", "300", "400"] as const;

export function getDepartment(slug: string) {
  return departments.find((d) => d.slug === slug);
}

export function departmentName(slug: string) {
  if (slug === "general") return "Faculty-wide";
  return getDepartment(slug)?.name ?? "Department not listed";
}
