import {
  BarChart3,
  BookOpen,
  CalendarDays,
  Landmark,
  Mail,
  ScrollText,
  ShieldCheck,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
  icon?: LucideIcon;
}

export interface NavGroup {
  label: string;
  to?: string;
  children?: NavLinkItem[];
}

export const leadershipLinks: NavLinkItem[] = [
  { label: "Faculty Executives", to: "/leadership/executives", description: "The FASSA Executive Council", icon: Users },
  { label: "Department Executives", to: "/leadership/departments", description: "Leaders of each departmental association", icon: UsersRound },
  { label: "SRC Representatives", to: "/leadership/src", description: "Your voice in the Students' Representative Council", icon: ShieldCheck },
  { label: "Governance", to: "/leadership/governance", description: "How the association is structured and run", icon: Landmark },
];

export const academicLinks: NavLinkItem[] = [
  { label: "Timetable", to: "/academics/timetable", description: "Lecture schedules by department and level", icon: CalendarDays },
  { label: "Course Materials", to: "/academics/materials", description: "Notes, past questions and study guides", icon: BookOpen },
];

export const mainNav: NavGroup[] = [
  { label: "Home", to: "/" },
  { label: "Leadership", children: leadershipLinks },
  { label: "Academics", children: academicLinks },
  { label: "Reports", to: "/reports" },
  { label: "Constitution", to: "/constitution" },
  { label: "Contact", to: "/contact" },
];

export const quickLinks: NavLinkItem[] = [
  academicLinks[0],
  academicLinks[1],
  { label: "Leadership", to: "/leadership/executives", description: "Meet your faculty and departmental leaders", icon: Users },
  { label: "Monthly Reports", to: "/reports", description: "What the association did this month", icon: BarChart3 },
  { label: "Constitution", to: "/constitution", description: "The rules that govern FASSA", icon: ScrollText },
  { label: "Contact FASSA", to: "/contact", description: "Send an enquiry, feedback or suggestion", icon: Mail },
];
