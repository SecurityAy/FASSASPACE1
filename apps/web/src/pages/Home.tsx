import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, MapPin, Megaphone, Pin, Sparkles } from "lucide-react";
import fassaLogo from "@/assets/fssa-logo.jpg";
import { Button } from "@/components/ui/button";
import { Badge, Skeleton } from "@/components/ui/misc";
import { FadeIn, SectionHeading } from "@/components/shared";
import { PersonCard } from "@/components/PersonCard";
import { departments } from "@/data/departments";
import { useAnnouncements, useEvents, useFacultyExecutives, useReports } from "@/hooks/useFacultyData";
import { useAuth } from "@/hooks/useAuth";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { quickLinks } from "@/lib/navigation";
import { site } from "@/lib/site";
import { formatDate, formatMonth } from "@/lib/utils";

function Hero() {
  const { user, profile } = useAuth();
  return (
    <section className="relative overflow-hidden bg-brand-gradient text-white">
      <div className="pointer-events-none absolute inset-0 bg-sunburst" aria-hidden />
      <div
        className="pointer-events-none absolute -right-40 top-1/2 hidden h-[640px] w-[640px] -translate-y-1/2 rounded-full border-[56px] border-white/5 lg:block"
        aria-hidden
      />
      <div className="container relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-secondary ring-1 ring-white/20"
          >
            <Sparkles className="h-3.5 w-3.5" /> {site.currentSession} session · {site.university}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-balance text-4xl font-extrabold leading-[1.05] md:text-6xl"
          >
            {user ? (
              <>
                Welcome back, <span className="text-secondary">{profile?.full_name.split(" ")[0]}</span>.
              </>
            ) : (
              <>
                Your faculty, <span className="text-secondary">in one space.</span>
              </>
            )}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-6 max-w-xl text-lg text-white/80"
          >
            FASSA Space connects every science student to their leaders, course materials, timetables and the
            latest from the {site.association}.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button asChild variant="secondary" size="lg">
              <Link to="/academics/materials">
                Explore resources <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="onDark" size="lg">
              <Link to="/leadership/executives">Meet your leaders</Link>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="relative mx-auto hidden aspect-square w-full max-w-sm md:block"
        >
          <div
            className="absolute inset-0 animate-spin-slow rounded-full"
            style={{
              background:
                "repeating-conic-gradient(from 0deg, rgba(245,217,10,0.35) 0deg 6deg, transparent 6deg 15deg)",
            }}
            aria-hidden
          />
          <div className="absolute inset-10 flex items-center justify-center rounded-full bg-white p-4 shadow-2xl ring-8 ring-secondary/80">
            <img src={fassaLogo} alt="FASSA logo" className="h-full w-full rounded-full object-contain" />
          </div>
        </motion.div>
      </div>
      <div className="h-1.5 bg-gradient-to-r from-secondary via-secondary to-accent" aria-hidden />
    </section>
  );
}

function QuickAccess() {
  return (
    <section className="container -mt-px py-16 md:py-20">
      <SectionHeading eyebrow="Quick access" title="Everything you need, one tap away" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {quickLinks.map((q, i) => {
          const Icon = q.icon!;
          return (
            <FadeIn key={q.to + q.label} delay={i * 0.05}>
              <Link
                to={q.to}
                className="group flex h-full items-start gap-4 rounded-lg border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-brand"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-white transition-colors group-hover:bg-secondary group-hover:text-primary-dark">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between font-display text-lg font-bold text-primary-dark">
                    {q.label}
                    <ArrowRight className="h-4 w-4 -translate-x-1 text-primary opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">{q.description}</span>
                </span>
              </Link>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}

function UpdatesAndEvents() {
  const { data: news, isLoading: newsLoading } = useAnnouncements();
  const { data: events, isLoading: eventsLoading } = useEvents();
  const now = new Date().toISOString();
  const upcoming = (events ?? []).filter((e) => e.date >= now.slice(0, 10)).slice(0, 4);

  return (
    <section className="bg-muted py-16 md:py-20">
      <div className="container grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <SectionHeading eyebrow="Latest updates" title="Faculty announcements" />
          <div className="space-y-4">
            {newsLoading &&
              Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-28 w-full" />)}
            {news?.slice(0, 4).map((a, i) => (
              <FadeIn key={a.id} delay={i * 0.05}>
                <article className="rounded-lg border bg-card p-5 shadow-sm">
                  <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                    {a.pinned && (
                      <Badge variant="red">
                        <Pin className="h-3 w-3" /> Pinned
                      </Badge>
                    )}
                    <Badge>{a.category}</Badge>
                    <span className="text-muted-foreground">{formatDate(a.date)}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-primary-dark">{a.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{a.body}</p>
                </article>
              </FadeIn>
            ))}
            {!newsLoading && !news?.length && (
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Megaphone className="h-4 w-4" /> No announcements yet.
              </p>
            )}
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="Calendar" title="Upcoming events" />
          <div className="overflow-hidden rounded-lg border bg-card shadow-sm">
            {eventsLoading && <Skeleton className="m-4 h-40" />}
            {upcoming.map((e) => {
              const d = new Date(e.date);
              return (
                <div key={e.id} className="flex gap-4 border-b p-5 last:border-b-0">
                  <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-primary text-white">
                    <span className="text-[11px] font-bold uppercase text-secondary">
                      {d.toLocaleDateString("en-GB", { month: "short" })}
                    </span>
                    <span className="font-display text-2xl font-extrabold leading-none">{d.getDate()}</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-primary-dark">{e.title}</h3>
                    {e.description && <p className="mt-0.5 text-sm text-muted-foreground">{e.description}</p>}
                    <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {d.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" })}
                      </span>
                      {e.venue && (
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {e.venue}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
            {!eventsLoading && upcoming.length === 0 && (
              <p className="p-6 text-sm text-muted-foreground">No upcoming events. Check back soon.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function LeadershipHighlight() {
  const { data, isLoading } = useFacultyExecutives();
  const top = (data ?? []).slice(0, 3);
  return (
    <section className="container py-16 md:py-20">
      <SectionHeading
        eyebrow="Faculty leadership"
        title="The people serving you"
        description="Your Executive Council represents science students across all departments. Reach out to them directly."
        action={
          <Button asChild variant="outline">
            <Link to="/leadership/executives">
              All executives <ArrowRight />
            </Link>
          </Button>
        }
      />
      <div className="grid gap-5 md:grid-cols-3">
        {isLoading && Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-48" />)}
        {top.map((e, i) => (
          <FadeIn key={e.id} delay={i * 0.07}>
            <PersonCard
              name={e.name}
              position={e.position}
              portfolio={e.portfolio}
              subtitle={[e.department, e.level && `${e.level} Level`].filter(Boolean).join(" · ")}
              email={e.email}
              imageUrl={e.image_url}
              featured={i === 0}
            />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function DepartmentsStrip() {
  return (
    <section className="relative overflow-hidden bg-primary-dark py-16 text-white md:py-20">
      <div className="pointer-events-none absolute inset-0 bg-sunburst opacity-60" aria-hidden />
      <div className="container relative">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-secondary">Our community</p>
        <h2 className="text-2xl font-extrabold md:text-4xl">{departments.length} departments. One association.</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {departments.map((d) => (
            <Link
              key={d.slug}
              to={`/leadership/departments?d=${d.slug}`}
              className="group flex items-center gap-2.5 rounded-full bg-white/10 py-2 pl-2 pr-4 text-sm font-medium ring-1 ring-white/15 transition-colors hover:bg-secondary hover:text-primary-dark"
            >
              <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-bold text-primary-dark group-hover:bg-primary group-hover:text-white">
                {d.code}
              </span>
              {d.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function LatestReport() {
  const { data } = useReports();
  const latest = data?.[0];
  if (!latest) return null;
  return (
    <section className="container py-16 md:py-20">
      <FadeIn>
        <div className="grid overflow-hidden rounded-xl border bg-card shadow-brand md:grid-cols-[1fr_1.3fr]">
          <div className="relative bg-secondary p-8 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Latest report</p>
            <h2 className="mt-2 text-3xl font-extrabold text-primary-dark">{formatMonth(latest.month)}</h2>
            {latest.stats && (
              <div className="mt-6 grid grid-cols-2 gap-4">
                {latest.stats.slice(0, 4).map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-3xl font-extrabold text-primary">{s.value}</p>
                    <p className="text-xs font-medium text-primary-dark/80">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col justify-center p-8 md:p-10">
            <p className="text-muted-foreground">{latest.summary}</p>
            <ul className="mt-5 space-y-2">
              {latest.highlights.slice(0, 3).map((h) => (
                <li key={h} className="flex gap-2 text-sm">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link to={`/reports/${latest.slug}`}>
                  Read the report <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <Link to="/reports">All reports</Link>
              </Button>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function JoinCta() {
  const { user } = useAuth();
  if (user) return null;
  return (
    <section className="container pb-20">
      <div className="relative overflow-hidden rounded-xl bg-brand-gradient px-8 py-12 text-center text-white md:py-16">
        <div className="pointer-events-none absolute inset-0 bg-sunburst" aria-hidden />
        <div className="relative">
          <h2 className="text-3xl font-extrabold md:text-4xl">Get the full FASSA Space experience</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            Create your student account to download course materials and get updates for your department and
            level.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild variant="secondary" size="lg">
              <Link to="/sign-up">Create account</Link>
            </Button>
            <Button asChild variant="onDark" size="lg">
              <Link to="/sign-in">I already have one</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useDocumentTitle();
  return (
    <>
      <Hero />
      <QuickAccess />
      <UpdatesAndEvents />
      <LeadershipHighlight />
      <DepartmentsStrip />
      <LatestReport />
      <JoinCta />
    </>
  );
}
