import { Link } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { site } from "@/lib/site";
import { Logo } from "./logo";

export const navItems = [
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/process", label: "Our process" },
  { to: "/materials", label: "Material lab" },
  { to: "/estimate", label: "Estimate calculator" },
] as const;

const mobileItems = [
  { to: "/", label: "Home" },
  ...navItems,
  { to: "/text-back", label: "Text-back demo" },
  { to: "/quote", label: "Request an estimate" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card print:hidden">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2 sm:h-16 sm:flex-nowrap sm:px-6 sm:py-0">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} className="inline-flex min-h-11 items-center text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground underline decoration-primary decoration-4 underline-offset-8", "aria-current": "page" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/estimate" className="order-last inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap bg-primary px-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 sm:order-none sm:w-auto sm:px-4">
          Get an estimate
        </Link>
        <div className="ml-auto flex items-center gap-2 sm:ml-0 sm:gap-4">
          <a href={site.phoneHref} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 px-1 text-sm font-bold sm:text-base" aria-label={`Call ${site.phoneDisplay}`}>
            <Phone className="size-4 shrink-0" aria-hidden="true" />
            <span className="hidden whitespace-nowrap sm:inline">{site.phoneDisplay}</span>
          </a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="inline-flex size-11 items-center justify-center border border-foreground xl:hidden" aria-label="Open menu">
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
