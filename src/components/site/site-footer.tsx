import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="hazard-stripe h-2" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm text-ink-muted">
            A fictional construction brand created as a portfolio concept by Elite Digital Studio.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <Link to="/services" className="hover:text-primary">Services</Link>
          <Link to="/projects" className="hover:text-primary">Projects</Link>
          <Link to="/estimate" className="hover:text-primary">Estimate calculator</Link>
          <Link to="/quote" className="hover:text-primary">Quote request</Link>
        </nav>
        <div className="text-sm text-ink-muted">
          <p className="font-semibold text-ink-foreground">Demo notice</p>
          <p className="mt-2">
            Northline Construction is not a real company. Prices are sample figures in CAD. No bookings, payments or personal information are collected, and nothing you enter leaves your browser.
          </p>
        </div>
      </div>
      <div className="border-t border-sidebar-border px-4 py-4 text-center text-xs text-ink-muted">
        Concept design · Portfolio demo by Elite Digital Studio
      </div>
    </footer>
  );
}
