import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const primaryButton =
  "inline-flex min-h-12 items-center justify-center gap-2 bg-primary px-6 py-3 font-bold text-primary-foreground transition-opacity hover:opacity-90";

/** The site's two standard buttons. `onDark` switches the outline button for dark bands. */
export function CtaButtons({ onDark = false, type }: { onDark?: boolean; type?: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link to="/quote" search={type ? { type } : {}} className={primaryButton}>
        Request an estimate <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
      <Link
        to="/projects"
        className={`inline-flex min-h-12 items-center justify-center gap-2 border-2 px-6 py-3 font-bold transition-colors ${onDark ? "border-ink-foreground/60 hover:bg-ink-foreground/10" : "border-foreground hover:bg-foreground hover:text-background"}`}
      >
        View our work
      </Link>
    </div>
  );
}
