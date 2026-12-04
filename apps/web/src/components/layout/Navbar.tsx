import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LogIn, Menu, User, X } from "lucide-react";
import { Logo } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { mainNav, type NavGroup } from "@/lib/navigation";
import { cn } from "@/lib/utils";

function Dropdown({ group, active }: { group: NavGroup; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "relative flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:text-primary",
          active ? "text-primary" : "text-foreground/80",
        )}
      >
        {group.label}
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
        {active && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-secondary" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3"
          >
            <div className="rounded-lg border bg-popover p-2 shadow-brand-lg">
              {group.children?.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        "flex gap-3 rounded-md p-3 transition-colors hover:bg-muted",
                        isActive && "bg-primary/5",
                      )
                    }
                  >
                    {Icon && (
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                        <Icon className="h-4 w-4" />
                      </span>
                    )}
                    <span>
                      <span className="block text-sm font-semibold text-primary-dark">{item.label}</span>
                      {item.description && (
                        <span className="block text-xs text-muted-foreground">{item.description}</span>
                      )}
                    </span>
                  </NavLink>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => setMobileOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const isGroupActive = (g: NavGroup) =>
    g.children?.some((c) => location.pathname.startsWith(c.to.split("/").slice(0, 2).join("/"))) ?? false;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-background/90 backdrop-blur transition-shadow",
        scrolled && "shadow-sm",
      )}
    >
      <div className="container flex h-[72px] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {mainNav.map((g) =>
            g.children ? (
              <Dropdown key={g.label} group={g} active={isGroupActive(g)} />
            ) : (
              <NavLink
                key={g.label}
                to={g.to!}
                end={g.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:text-primary",
                    isActive ? "text-primary" : "text-foreground/80",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {g.label}
                    {isActive && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-secondary" />}
                  </>
                )}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <Button asChild variant="outline" size="sm">
              <Link to="/account">
                <User /> My account
              </Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link to="/sign-in">Sign in</Link>
              </Button>
              <Button asChild size="sm">
                <Link to="/sign-up">Create account</Link>
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-primary lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-primary-dark/60 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col bg-background shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between border-b p-4">
                <Logo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md p-2 text-primary"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="min-h-0 flex-1 overflow-y-auto p-4" aria-label="Mobile">
                {mainNav.map((g) =>
                  g.children ? (
                    <div key={g.label} className="mb-2">
                      <p className="px-3 pb-1 pt-3 text-xs font-bold uppercase tracking-widest text-accent">
                        {g.label}
                      </p>
                      {g.children.map((c) => (
                        <NavLink
                          key={c.to}
                          to={c.to}
                          className={({ isActive }) =>
                            cn(
                              "block min-h-11 rounded-md px-3 py-3 text-[15px] font-medium",
                              isActive ? "bg-primary text-white" : "text-foreground hover:bg-muted",
                            )
                          }
                        >
                          {c.label}
                        </NavLink>
                      ))}
                    </div>
                  ) : (
                    <NavLink
                      key={g.label}
                      to={g.to!}
                      end={g.to === "/"}
                      className={({ isActive }) =>
                        cn(
                          "block min-h-11 rounded-md px-3 py-3 text-[15px] font-semibold",
                          isActive ? "bg-primary text-white" : "text-foreground hover:bg-muted",
                        )
                      }
                    >
                      {g.label}
                    </NavLink>
                  ),
                )}
              </nav>
              <div className="grid gap-2 border-t p-4">
                {user ? (
                  <Button asChild>
                    <Link to="/account">
                      <User /> My account
                    </Link>
                  </Button>
                ) : (
                  <>
                    <Button asChild>
                      <Link to="/sign-up">Create account</Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link to="/sign-in">
                        <LogIn /> Sign in
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
