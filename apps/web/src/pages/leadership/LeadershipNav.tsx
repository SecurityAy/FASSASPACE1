import { NavLink } from "react-router-dom";
import { leadershipLinks } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/** Sub-navigation shared by the leadership pages */
export function LeadershipNav() {
  return (
    <div className="sticky top-[72px] z-30 border-b bg-background/95 backdrop-blur">
      <nav className="container flex gap-1 overflow-x-auto py-2" aria-label="Leadership sections">
        {leadershipLinks.map((l) => {
          const Icon = l.icon;
          return (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "flex shrink-0 items-center gap-2 rounded-md px-3.5 py-2 text-sm font-semibold transition-colors",
                  isActive ? "bg-primary text-white" : "text-foreground/75 hover:bg-muted hover:text-primary",
                )
              }
            >
              {Icon && <Icon className="h-4 w-4" />}
              {l.label}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
