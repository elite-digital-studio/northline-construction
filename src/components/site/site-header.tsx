import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./logo";

export const navItems = [
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/estimate", label: "Estimate" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground underline decoration-primary decoration-2 underline-offset-8", "aria-current": "page" }}>
              {n.label}
            </Link>
          ))}
          <Link to="/quote" className="rounded-sm bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90">
            Request a quote
          </Link>
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="inline-flex size-10 items-center justify-center rounded-sm border border-border md:hidden" aria-label="Open menu">
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetHeader><SheetTitle>Menu</SheetTitle></SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
              {[{ to: "/", label: "Home" } as const, ...navItems, { to: "/quote", label: "Request a quote" } as const].map((n) => (
                <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-sm px-3 py-3 font-semibold hover:bg-muted" activeOptions={{ exact: n.to === "/" }} activeProps={{ className: "bg-accent text-foreground" }}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
