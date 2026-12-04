/**
 * TEMPLATE TEXT: this is a structured placeholder, NOT the official FASSA constitution.
 * Replace every article with the text of the ratified constitution.
 */
import type { ConstitutionArticle } from "@/lib/types";

export const constitutionMeta = {
  title: "Constitution of the Faculty of Science Students' Association",
  lastAmended: "Replace with date of last amendment",
  preamble:
    "We, the students of the Faculty of Science, University of Ibadan, resolve to form an association that protects our welfare, advances our academic pursuits and preserves our unity. We therefore adopt and give to ourselves this Constitution.",
};

export const constitution: ConstitutionArticle[] = [
  {
    number: 1,
    title: "Name and Address",
    sections: [
      { number: "1.1", text: "The name of the association shall be the Faculty of Science Students' Association (FASSA), University of Ibadan." },
      { number: "1.2", text: "The secretariat of the association shall be in the Faculty of Science, University of Ibadan." },
    ],
  },
  {
    number: 2,
    title: "Motto and Emblem",
    sections: [
      { number: "2.1", text: "The emblem of the association shall be a blue circle bearing the name of the association, enclosing a rising sun and a graduation cap." },
      { number: "2.2", text: "The colours of the association shall be blue, yellow, red and white." },
    ],
  },
  {
    number: 3,
    title: "Aims and Objectives",
    sections: [
      { number: "3.1", text: "To promote the academic, social and general welfare of students in the Faculty of Science." },
      { number: "3.2", text: "To foster unity and cooperation among the departments of the Faculty." },
      { number: "3.3", text: "To represent the interests of science students before the Faculty and University authorities." },
      { number: "3.4", text: "To encourage research, innovation and the public understanding of science." },
    ],
  },
  {
    number: 4,
    title: "Membership",
    sections: [
      { number: "4.1", text: "Every registered student of the Faculty of Science shall be a member of the association." },
      { number: "4.2", text: "Every member shall pay the dues approved by the General Assembly." },
      { number: "4.3", text: "A member in good standing may vote and be voted for, subject to this Constitution." },
    ],
  },
  {
    number: 5,
    title: "Organs of the Association",
    sections: [
      { number: "5.1", text: "The organs of the association shall be the General Assembly, the Executive Council, the Students' Representative Council (SRC) and the Departmental Associations." },
      { number: "5.2", text: "The General Assembly shall be the highest decision-making body of the association." },
    ],
  },
  {
    number: 6,
    title: "The Executive Council",
    sections: [
      { number: "6.1", text: "The Executive Council shall consist of the President, Vice President, General Secretary, Assistant General Secretary, Financial Secretary, Treasurer, Public Relations Officer, Welfare Director, Director of Academics and Social & Sports Director." },
      { number: "6.2", text: "The Executive Council shall run the day-to-day affairs of the association and carry out the decisions of the General Assembly." },
      { number: "6.3", text: "The Executive Council shall publish a report of its activities every month." },
    ],
  },
  {
    number: 7,
    title: "The Students' Representative Council",
    sections: [
      { number: "7.1", text: "The SRC shall consist of representatives elected from each department of the Faculty." },
      { number: "7.2", text: "The SRC shall make rules for the association, approve its budget and hold the Executive Council to account." },
    ],
  },
  {
    number: 8,
    title: "Elections",
    sections: [
      { number: "8.1", text: "Elections into all offices shall be held once every academic session by secret ballot." },
      { number: "8.2", text: "An Electoral Committee appointed by the SRC shall conduct the elections." },
      { number: "8.3", text: "Candidates must be members in good standing with a minimum CGPA set by the SRC." },
    ],
  },
  {
    number: 9,
    title: "Finance",
    sections: [
      { number: "9.1", text: "The funds of the association shall come from dues, donations, grants and approved fundraising." },
      { number: "9.2", text: "Withdrawals require the signatures of the President, the Treasurer and the Financial Secretary." },
      { number: "9.3", text: "The accounts of the association shall be audited at the end of each tenure." },
    ],
  },
  {
    number: 10,
    title: "Discipline and Impeachment",
    sections: [
      { number: "10.1", text: "Any officer may be removed for gross misconduct by a two-thirds majority vote of the SRC." },
      { number: "10.2", text: "An officer facing removal shall be given a fair hearing." },
    ],
  },
  {
    number: 11,
    title: "Amendment",
    sections: [
      { number: "11.1", text: "This Constitution may be amended by a two-thirds majority of members present and voting at a General Assembly." },
      { number: "11.2", text: "Notice of a proposed amendment shall be given at least two weeks before the General Assembly." },
    ],
  },
];
