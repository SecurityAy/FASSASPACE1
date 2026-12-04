import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Mail, Phone } from "lucide-react";
import { Badge } from "@/components/ui/misc";
import { cn, initials } from "@/lib/utils";

export interface PersonCardProps {
  name: string;
  position: string;
  portfolio?: string | null;
  subtitle?: string | null;
  responsibilities?: string[] | null;
  email?: string | null;
  phone?: string | null;
  imageUrl?: string | null;
  featured?: boolean;
}

export function Avatar({ name, imageUrl, size = "md" }: { name: string; imageUrl?: string | null; size?: "md" | "lg" }) {
  const dims = size === "lg" ? "h-24 w-24 text-2xl" : "h-16 w-16 text-lg";
  return imageUrl ? (
    <img src={imageUrl} alt={name} className={cn(dims, "rounded-full object-cover ring-4 ring-secondary")} />
  ) : (
    <div
      className={cn(
        dims,
        "flex items-center justify-center rounded-full bg-brand-gradient font-display font-bold text-white ring-4 ring-secondary",
      )}
      aria-hidden
    >
      {initials(name)}
    </div>
  );
}

export function PersonCard({
  name,
  position,
  portfolio,
  subtitle,
  responsibilities,
  email,
  phone,
  imageUrl,
  featured,
}: PersonCardProps) {
  const [open, setOpen] = useState(false);
  const hasDetails = Boolean(responsibilities && responsibilities.length);

  return (
    <motion.article
      layout
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-lg border bg-card p-6 shadow-sm transition-shadow hover:shadow-brand",
        featured && "border-primary/20",
      )}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary to-secondary opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="flex items-start gap-4">
        <Avatar name={name} imageUrl={imageUrl} size={featured ? "lg" : "md"} />
        <div className="min-w-0 flex-1">
          <Badge variant={featured ? "yellow" : "default"}>{position}</Badge>
          <h3 className="mt-2 text-lg font-bold leading-tight text-primary-dark">{name}</h3>
          {portfolio && <p className="text-sm font-medium text-primary">{portfolio}</p>}
          {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
        </div>
      </div>

      {hasDetails && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            aria-expanded={open}
          >
            Responsibilities
            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-2 space-y-1.5 overflow-hidden text-sm text-muted-foreground"
              >
                {responsibilities!.map((r) => (
                  <li key={r} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                    {r}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      )}

      {(email || phone) && (
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {email && (
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-primary-dark hover:bg-primary hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" /> Email
            </a>
          )}
          {phone && (
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-primary-dark hover:bg-primary hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" /> Call
            </a>
          )}
        </div>
      )}
    </motion.article>
  );
}
