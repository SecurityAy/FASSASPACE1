/** SAMPLE DATA: announcements, events and monthly reports. */
import type { Announcement, FacultyEvent, Report } from "@/lib/types";

export const announcements: Announcement[] = [
  {
    id: "an-1",
    title: "First semester course registration closes 12 December",
    body: "Complete your course registration on the university portal and have your forms signed by your level adviser before the deadline.",
    category: "Academics",
    date: "2026-11-28",
    pinned: true,
  },
  {
    id: "an-2",
    title: "FASSA dues payment now open for 2026/2027",
    body: "Pay your faculty dues through the Financial Secretary or your departmental association. Receipts are issued on payment.",
    category: "Finance",
    date: "2026-11-24",
  },
  {
    id: "an-3",
    title: "Call for volunteers: Science Week 2027 planning committee",
    body: "Students interested in logistics, publicity, design or the exhibition team can sign up at the FASSA Secretariat.",
    category: "Events",
    date: "2026-11-20",
  },
  {
    id: "an-4",
    title: "Free tutorials for 100 level core courses",
    body: "Tutorials for MAT 111, PHY 101 and CHM 101 hold every Saturday at the Faculty of Science Lecture Theatre from 10am.",
    category: "Academics",
    date: "2026-11-15",
  },
];

export const events: FacultyEvent[] = [
  {
    id: "ev-1",
    title: "FASSA Freshers' Orientation",
    description: "A welcome session for new science students: meet your leaders and learn how the faculty works.",
    date: "2026-12-05T10:00:00",
    venue: "Faculty of Science Lecture Theatre",
  },
  {
    id: "ev-2",
    title: "Inter-departmental Quiz Competition",
    description: "Departments compete in science, maths and general knowledge.",
    date: "2026-12-11T14:00:00",
    venue: "Trenchard Hall",
  },
  {
    id: "ev-3",
    title: "End-of-year Congress (General Assembly)",
    description: "Executive reports, motions and student questions.",
    date: "2026-12-18T12:00:00",
    venue: "Faculty of Science Lecture Theatre",
  },
  {
    id: "ev-4",
    title: "Science Week 2027",
    description: "Exhibitions, lectures, sports and the FASSA dinner.",
    date: "2027-02-22T09:00:00",
    venue: "Faculty of Science",
  },
];

export const reports: Report[] = [
  {
    id: "rp-2026-11",
    slug: "2026-11",
    title: "November 2026 Activity Report",
    month: "2026-11",
    summary:
      "November centred on welfare and academics: free 100 level tutorials began, the dues drive opened and the Executive Council met twice.",
    highlights: [
      "Free Saturday tutorials launched for three core 100 level courses",
      "Two Executive Council meetings and one meeting with the Dean",
      "Welfare desk resolved 23 student complaints",
      "Course materials library expanded to all ten departments",
    ],
    stats: [
      { label: "Tutorial attendees", value: "412" },
      { label: "Council meetings", value: "2" },
      { label: "Welfare cases closed", value: "23" },
      { label: "New materials uploaded", value: "64" },
    ],
    sections: [
      {
        heading: "Academics",
        body: "The Directorate of Academics began weekly tutorials for MAT 111, PHY 101 and CHM 101, led by volunteer 300 and 400 level students. Average attendance passed 130 students per session.",
      },
      {
        heading: "Welfare",
        body: "The welfare desk worked with hall management on water supply complaints and helped students with portal registration problems.",
      },
      {
        heading: "Administration",
        body: "The Executive Council met on 6 and 20 November. Minutes are available at the Secretariat. The President and General Secretary met the Dean to discuss laboratory access hours.",
      },
    ],
  },
  {
    id: "rp-2026-10",
    slug: "2026-10",
    title: "October 2026 Activity Report",
    month: "2026-10",
    summary:
      "The new executive council was inaugurated, departmental associations were briefed and FASSA Space launched.",
    highlights: [
      "Inauguration of the 2026/2027 Executive Council",
      "Launch of FASSA Space, the faculty's digital hub",
      "Orientation briefing for all departmental presidents",
    ],
    stats: [
      { label: "Students on FASSA Space", value: "1,180" },
      { label: "Departments briefed", value: "10" },
      { label: "Council meetings", value: "3" },
    ],
    sections: [
      {
        heading: "Inauguration",
        body: "The 2026/2027 executives were sworn in at the Faculty of Science Lecture Theatre before the Dean, staff advisers and students.",
      },
      {
        heading: "Digital hub",
        body: "FASSA Space went live with the leadership directory, timetables and the constitution. More features will follow through the session.",
      },
    ],
  },
  {
    id: "rp-2026-09",
    slug: "2026-09",
    title: "September 2026 Activity Report",
    month: "2026-09",
    summary: "The transition month: handover from the outgoing council and planning for the new session.",
    highlights: ["Handover of records and accounts", "Session plan drafted and approved by Council"],
    stats: [
      { label: "Handover documents", value: "37" },
      { label: "Planning meetings", value: "4" },
    ],
    sections: [
      {
        heading: "Handover",
        body: "The outgoing executives handed over records, accounts and association property, documented and witnessed by the staff adviser.",
      },
    ],
  },
];
