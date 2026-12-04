/**
 * SAMPLE DATA: replace with the current FASSA executives, departmental executives
 * and SRC representatives (or load them from Supabase; see supabase/schema.sql).
 * The names below are placeholders, not real office holders.
 */
import type { DepartmentExecutive, Executive, SrcRepresentative } from "@/lib/types";
import { departments } from "./departments";

export const facultyExecutives: Executive[] = [
  {
    id: "fe-1",
    name: "Adebayo Oluwaseun",
    position: "President",
    portfolio: "Leadership & External Relations",
    responsibilities: [
      "Chairs the Executive Council and the General Assembly",
      "Represents science students before faculty and university management",
      "Oversees how the association's programmes are carried out",
    ],
    email: "president@fassa.example.com",
    phone: "+234 800 000 0001",
    department: "Physics",
    level: "400",
  },
  {
    id: "fe-2",
    name: "Chiamaka Eze",
    position: "Vice President",
    portfolio: "Internal Affairs",
    responsibilities: [
      "Assists the President and acts in their absence",
      "Coordinates the work of departmental associations",
      "Oversees standing committees",
    ],
    email: "vp@fassa.example.com",
    department: "Microbiology",
    level: "400",
  },
  {
    id: "fe-3",
    name: "Ibrahim Musa",
    position: "General Secretary",
    portfolio: "Administration & Records",
    responsibilities: [
      "Keeps minutes and official records of the association",
      "Handles official correspondence",
      "Prepares the monthly activity reports",
    ],
    email: "gensec@fassa.example.com",
    level: "300",
  },
  {
    id: "fe-4",
    name: "Funmilayo Adeyemi",
    position: "Assistant General Secretary",
    portfolio: "Administration",
    responsibilities: ["Assists the General Secretary", "Manages the secretariat schedule"],
    department: "Statistics",
    level: "200",
  },
  {
    id: "fe-5",
    name: "Tobiloba Akinola",
    position: "Financial Secretary",
    portfolio: "Finance",
    responsibilities: ["Collects and records association dues", "Prepares financial statements"],
    email: "finsec@fassa.example.com",
    department: "Mathematics",
    level: "300",
  },
  {
    id: "fe-6",
    name: "Grace Okonkwo",
    position: "Treasurer",
    portfolio: "Finance",
    responsibilities: ["Keeps custody of association funds", "Co-signs disbursements with the President"],
    department: "Chemistry",
    level: "300",
  },
  {
    id: "fe-7",
    name: "Daniel Ogunleye",
    position: "Public Relations Officer",
    portfolio: "Communications",
    responsibilities: [
      "Publicises association activities and announcements",
      "Manages FASSA Space and official social media",
    ],
    email: "pro@fassa.example.com",
    department: "Geology",
    level: "300",
  },
  {
    id: "fe-8",
    name: "Aisha Bello",
    position: "Welfare Director",
    portfolio: "Student Welfare",
    responsibilities: ["Attends to student welfare concerns", "Liaises with hall and health services"],
    email: "welfare@fassa.example.com",
    department: "Zoology",
    level: "300",
  },
  {
    id: "fe-9",
    name: "Samuel Olatunji",
    position: "Director of Academics",
    portfolio: "Academic Affairs",
    responsibilities: [
      "Coordinates tutorials and the course materials library",
      "Publishes timetables on FASSA Space",
    ],
    email: "academics@fassa.example.com",
    department: "Botany",
    level: "400",
  },
  {
    id: "fe-10",
    name: "Esther Babatunde",
    position: "Social & Sports Director",
    portfolio: "Social & Sports",
    responsibilities: ["Organises Science Week, socials and inter-departmental sports"],
    department: "Archaeology & Anthropology",
    level: "200",
  },
];

const firstNames = [
  "Tolu", "Ngozi", "Emeka", "Kemi", "Yusuf", "Bisola", "Chidi", "Halima", "Femi", "Ifeoma",
  "Segun", "Zainab", "Uche", "Bukola", "Kunle", "Amaka", "Sodiq", "Nneka", "Dapo", "Ruth",
];
const lastNames = [
  "Adewale", "Okafor", "Lawal", "Nwosu", "Ojo", "Abubakar", "Okeke", "Salami", "Afolabi", "Obi",
  "Ishola", "Danjuma", "Oyelaran", "Uzor", "Ogunbiyi", "Eze", "Bankole", "Ibekwe", "Adeniyi", "Yakubu",
];

function sampleName(seed: number) {
  return `${firstNames[seed % firstNames.length]} ${lastNames[(seed * 7 + 3) % lastNames.length]}`;
}

const deptPositions: { position: string; responsibilities: string[] }[] = [
  { position: "President", responsibilities: ["Leads the departmental association", "Represents the department at FASSA Executive Council meetings"] },
  { position: "Vice President", responsibilities: ["Assists the President", "Coordinates level representatives"] },
  { position: "General Secretary", responsibilities: ["Keeps departmental records and minutes"] },
  { position: "Financial Secretary", responsibilities: ["Manages departmental dues and accounts"] },
  { position: "Public Relations Officer", responsibilities: ["Shares departmental news and updates"] },
  { position: "Academic Director", responsibilities: ["Organises tutorials and gathers course materials"] },
];

export const departmentExecutives: DepartmentExecutive[] = departments.flatMap((d, di) =>
  deptPositions.map((p, pi) => ({
    id: `de-${d.slug}-${pi}`,
    department_slug: d.slug,
    name: sampleName(di * 6 + pi + 1),
    position: p.position,
    responsibilities: p.responsibilities,
    level: pi < 2 ? "400" : "300",
    email: pi === 0 ? `${d.code.toLowerCase()}.president@fassa.example.com` : null,
    sort_order: pi,
  })),
);

export const srcRepresentatives: SrcRepresentative[] = departments.flatMap((d, di) => [
  {
    id: `src-${d.slug}-1`,
    name: sampleName(di * 3 + 41),
    role: di === 0 ? "Faculty SRC Leader" : "SRC Representative",
    department_slug: d.slug,
    level: "300",
    email: `${d.code.toLowerCase()}.src@fassa.example.com`,
  },
  {
    id: `src-${d.slug}-2`,
    name: sampleName(di * 3 + 59),
    role: "SRC Representative",
    department_slug: d.slug,
    level: "200",
  },
]);
