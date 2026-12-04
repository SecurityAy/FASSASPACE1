import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertTriangle, Inbox } from "lucide-react";
import fassaLogo from "@/assets/fssa-logo.jpg";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/** FASSA logo mark + wordmark */
export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link to="/" className={cn("flex min-w-0 items-center gap-2 sm:gap-3", className)} aria-label={`${site.name} home`}>
      <img
        src={fassaLogo}
        alt="Faculty of Science Students' Association logo"
        className="h-10 w-10 shrink-0 rounded-full bg-white object-contain ring-2 ring-secondary sm:h-11 sm:w-11"
      />
      <span className="min-w-0 leading-tight">
        <span className={cn("block font-display text-base font-extrabold sm:text-lg", light ? "text-white" : "text-primary")}>
          FASSA <span className={light ? "text-secondary" : "text-accent"}>Space</span>
        </span>
        <span className={cn("block text-[10px] font-medium sm:text-[11px]", light ? "text-white/70" : "text-muted-foreground")}>
          Faculty of Science · UI
        </span>
      </span>
    </Link>
  );
}

/** Fade + rise when scrolled into view */
export function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Blue banner at the top of inner pages */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-brand-gradient text-white">
      <div className="pointer-events-none absolute inset-0 bg-sunburst opacity-70" aria-hidden />
      <div className="container relative py-14 md:py-20">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          {eyebrow && (
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-secondary">{eyebrow}</p>
          )}
          <h1 className="max-w-3xl break-words text-balance text-3xl font-extrabold sm:text-4xl md:text-5xl">{title}</h1>
          {description && <p className="mt-4 max-w-2xl break-words text-base text-white/80 md:text-lg">{description}</p>}
          {children && <div className="mt-6">{children}</div>}
        </motion.div>
      </div>
      <div className="h-1.5 bg-gradient-to-r from-secondary via-secondary to-accent" aria-hidden />
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-accent">
            <span className="h-0.5 w-6 rounded bg-secondary" aria-hidden />
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-extrabold text-primary-dark md:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed bg-muted/50 px-6 py-14 text-center">
      <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary">
        <Inbox className="h-6 w-6" />
      </div>
      <p className="font-semibold text-primary-dark">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
    </div>
  );
}

export function ErrorState({ message }: { message?: string }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-accent/30 bg-accent/5 p-4 text-sm">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
      <div>
        <p className="font-semibold text-foreground">We couldn't load this right now.</p>
        <p className="text-muted-foreground">{message ?? "Please check your connection and try again."}</p>
      </div>
    </div>
  );
}

export function Notice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-lg border border-secondary bg-secondary/15 px-4 py-3 text-sm text-primary-dark", className)}>
      {children}
    </div>
  );
}
