import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin, Twitter } from "lucide-react";
import uiCrest from "@/assets/ui-crest.jpg";
import { Logo } from "@/components/shared";
import { academicLinks, leadershipLinks } from "@/lib/navigation";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-brand-midnight text-white">
      <div className="h-1.5 bg-gradient-to-r from-secondary via-secondary to-accent" aria-hidden />
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm text-white/70">
            The official digital hub of the {site.association}, {site.university}.
          </p>
          <div className="mt-6 flex items-center gap-3 rounded-lg bg-white/5 p-3">
            <img
              src={uiCrest}
              alt="University of Ibadan crest"
              className="h-14 w-12 rounded bg-white object-contain p-0.5"
            />
            <div className="text-xs leading-relaxed text-white/70">
              <p className="font-semibold text-white">University of Ibadan</p>
              <p className="italic">Recte Sapere Fons</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-secondary">Leadership</h4>
          <ul className="space-y-2.5 text-sm">
            {leadershipLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white/75 hover:text-secondary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-secondary">Resources</h4>
          <ul className="space-y-2.5 text-sm">
            {academicLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white/75 hover:text-secondary">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/reports" className="text-white/75 hover:text-secondary">
                Monthly Reports
              </Link>
            </li>
            <li>
              <Link to="/constitution" className="text-white/75 hover:text-secondary">
                FASSA Constitution
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-secondary">Get in touch</h4>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <span className="min-w-0 break-words">{site.contact.office}</span>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="flex gap-2.5 hover:text-secondary">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <span className="min-w-0 break-all">{site.contact.email}</span>
              </a>
            </li>
          </ul>
          <div className="mt-5 flex gap-2">
            {[
              { href: site.socials.instagram, icon: Instagram, label: "Instagram" },
              { href: site.socials.x, icon: Twitter, label: "X (Twitter)" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-secondary hover:text-primary-dark"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-5 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.association}, {site.university}.
          </p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
