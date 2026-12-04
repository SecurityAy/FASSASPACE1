import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Building2, Gavel, Landmark, ShieldCheck, Users } from "lucide-react";
import uiCrest from "@/assets/ui-crest.jpg";
import { PageHeader, FadeIn, SectionHeading } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { LeadershipNav } from "./LeadershipNav";

const organs = [
  {
    icon: Landmark,
    title: "General Assembly (Congress)",
    body: "Every member of the association. It is the highest decision-making body: it approves dues, amends the constitution and receives reports from the executives.",
  },
  {
    icon: ShieldCheck,
    title: "Students' Representative Council",
    body: "Representatives elected from each department. The SRC makes the association's rules, approves its budget and holds the Executive Council to account.",
  },
  {
    icon: Users,
    title: "Executive Council",
    body: "The elected officers led by the President. They run the association day to day and carry out the decisions of the General Assembly.",
  },
  {
    icon: Building2,
    title: "Departmental Associations",
    body: "Each department's student association, led by its own executives. They work with FASSA on academic and welfare matters in their departments.",
  },
];

const operations = [
  { title: "Monthly reporting", body: "The Executive Council publishes a monthly activity report on FASSA Space." },
  { title: "Financial controls", body: "Withdrawals need three signatories, and accounts are audited at the end of each tenure." },
  { title: "Annual elections", body: "Officers are elected every session by secret ballot, run by an SRC-appointed Electoral Committee." },
  { title: "Committees", body: "Standing committees on academics, welfare, sports, socials and publicity support the executives." },
];

export default function Governance() {
  useDocumentTitle("Governance");
  return (
    <>
      <PageHeader
        eyebrow="Leadership"
        title="How FASSA is governed"
        description="The structure, responsibilities and administration of the Faculty of Science Students' Association."
      />
      <LeadershipNav />

      <section className="container py-12 md:py-16">
        <SectionHeading eyebrow="Structure" title="Organs of the association" />
        <div className="mx-auto max-w-3xl">
          {organs.map((o, i) => {
            const Icon = o.icon;
            return (
              <FadeIn key={o.title} delay={i * 0.06}>
                <div className="flex gap-5 rounded-lg border bg-card p-6 shadow-sm">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-widest text-accent">Tier {i + 1}</p>
                    <h3 className="font-display text-xl font-bold text-primary-dark">{o.title}</h3>
                    <p className="mt-1 text-muted-foreground">{o.body}</p>
                  </div>
                </div>
                {i < organs.length - 1 && (
                  <div className="flex justify-center py-2 text-secondary" aria-hidden>
                    <ArrowDown className="h-6 w-6" />
                  </div>
                )}
              </FadeIn>
            );
          })}
        </div>
      </section>

      <section className="bg-muted py-12 md:py-16">
        <div className="container">
          <SectionHeading eyebrow="Administration" title="How the association operates" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {operations.map((op, i) => (
              <FadeIn key={op.title} delay={i * 0.05}>
                <div className="h-full rounded-lg border-t-4 border-secondary bg-card p-6 shadow-sm">
                  <Gavel className="mb-3 h-5 w-5 text-primary" />
                  <h3 className="font-display text-lg font-bold text-primary-dark">{op.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{op.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="flex flex-col items-center gap-6 rounded-xl border bg-card p-8 text-center md:flex-row md:text-left">
          <img src={uiCrest} alt="University of Ibadan crest" className="h-24 w-20 object-contain" />
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold text-primary-dark">Within the University of Ibadan</h2>
            <p className="mt-1 text-muted-foreground">
              FASSA works under the Faculty of Science and the Students' Union of the University of Ibadan, and
              follows the University's regulations for student associations.
            </p>
          </div>
          <Button asChild>
            <Link to="/constitution">
              Read the constitution <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
