import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { BookOpen, CalendarDays, Users } from "lucide-react";
import fassaLogo from "@/assets/fssa-logo.jpg";
import { Notice } from "@/components/shared";
import { useAuth } from "@/hooks/useAuth";
import { site } from "@/lib/site";

/** Two-panel layout used by the sign-in and sign-up pages */
export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  const { configured } = useAuth();
  return (
    <section className="container grid min-h-[calc(100vh-72px)] items-stretch gap-0 py-10 lg:grid-cols-2 lg:py-14">
      <div className="relative hidden overflow-hidden rounded-l-xl bg-brand-gradient p-10 text-white lg:flex lg:flex-col">
        <div className="pointer-events-none absolute inset-0 bg-sunburst" aria-hidden />
        <div className="relative flex flex-1 flex-col">
          <img src={fassaLogo} alt="FASSA logo" className="h-20 w-20 rounded-full bg-white ring-4 ring-secondary" />
          <h2 className="mt-8 text-4xl font-extrabold leading-tight">
            One account for your whole <span className="text-secondary">faculty life.</span>
          </h2>
          <ul className="mt-8 space-y-4 text-white/85">
            <li className="flex gap-3">
              <BookOpen className="h-5 w-5 shrink-0 text-secondary" /> Download notes, past questions and study guides
            </li>
            <li className="flex gap-3">
              <CalendarDays className="h-5 w-5 shrink-0 text-secondary" /> See the timetable for your department and level
            </li>
            <li className="flex gap-3">
              <Users className="h-5 w-5 shrink-0 text-secondary" /> Stay close to your faculty and department leaders
            </li>
          </ul>
          <p className="mt-auto pt-10 text-sm text-white/60">{site.association}, {site.university}</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col justify-center rounded-xl border bg-card p-6 shadow-brand sm:p-10 lg:rounded-l-none"
      >
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-3xl font-extrabold text-primary-dark">{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
          {!configured && (
            <Notice className="mt-6">
              <strong>Accounts aren't switched on yet.</strong> Add your Supabase keys to <code>.env</code> to
              enable sign-up and sign-in.
            </Notice>
          )}
          <div className="mt-8">{children}</div>
        </div>
      </motion.div>
    </section>
  );
}
