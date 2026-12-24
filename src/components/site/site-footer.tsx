import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";
import { Logo } from "./logo";

const links = [
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/process", label: "Our process" },
  { to: "/materials", label: "Material lab" },
  { to: "/estimate", label: "Estimate calculator" },
  { to: "/text-back", label: "Text-back demo" },
  { to: "/quote", label: "Request an estimate" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground print:hidden">
      <div className="h-2 bg-primary" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm text-ink-muted">
            Residential and commercial construction in {site.city} and area.
          </p>
          <p className="mt-4 text-sm text-ink-muted">Serving {site.serviceAreas.join(", ")}.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col text-sm">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="inline-flex min-h-11 items-center hover:text-primary">{l.label}</Link>
          ))}
        </nav>
        <div className="text-sm">
          <p className="font-display text-base font-bold uppercase tracking-wide">Get in touch</p>
          <a href={site.phoneHref} className="mt-2 flex min-h-11 items-center font-display text-2xl font-bold hover:text-primary">{site.phoneDisplay}</a>
          <a href={`mailto:${site.email}`} className="flex min-h-11 items-center break-all underline decoration-primary decoration-2 underline-offset-4 hover:text-primary">{site.email}</a>
        </div>
      </div>
      <div className="border-t border-sidebar-border px-4 py-4 text-center text-xs text-ink-muted">
        Portfolio demo by{" "}
        <a href={site.studioUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-bold text-ink-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary">Elite Digital Studio</a>
        . Northline Construction is not a real business.
      </div>
      <div className="h-16 md:hidden" aria-hidden="true" />
    </footer>
  );
}
