import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-sidebar-border bg-ink p-2 md:hidden print:hidden">
      <a href={site.phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 border-2 border-ink-foreground font-bold text-ink-foreground" aria-label={`Call ${site.phoneDisplay}`}>
        <Phone className="size-4" aria-hidden="true" /> Call
      </a>
      <Link to="/quote" className="inline-flex min-h-12 items-center justify-center bg-primary font-bold text-primary-foreground">
        Request estimate
      </Link>
    </div>
  );
}
