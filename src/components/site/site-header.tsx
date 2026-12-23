import { Link } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { site } from "@/lib/site";
import { Logo } from "./logo";

export const navItems = [
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/process", label: "Our process" },
] as const;

const mobileItems = [
  { to: "/", label: "Home" },
  ...navItems,
  { to: "/estimate", label: "Estimate calculator" },
  { to: "/text-back", label: "Text-back demo" },
  { to: "/quote", label: "Request an estimate" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} className="inline-flex min-h-11 items-center text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground underline decoration-primary decoration-4 underline-offset-8", "aria-current": "page" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <a href={site.phoneHref} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 px-1 text-sm font-bold sm:text-base" aria-label={`Call ${site.phoneDisplay}`}>
            <Phone className="size-4 shrink-0" aria-hidden="true" />
            <span className="hidden whitespace-nowrap sm:inline">{site.phoneDisplay}</span>
          </a>
          <Link to="/estimate" className="inline-flex min-h-11 items-center whitespace-nowrap bg-primary px-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 sm:px-4">
            Get an estimate
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="inline-flex size-11 items-center justify-center border border-foreground lg:hidden" aria-label="Open menu">
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader><SheetTitle>Menu</SheetTitle></SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
                {mobileItems.map((n) => (
                  <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="flex min-h-11 items-center px-3 font-semibold hover:bg-muted" activeOptions={{ exact: n.to === "/" }} activeProps={{ className: "bg-accent text-foreground" }}>
                    {n.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
