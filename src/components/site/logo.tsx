import { Link } from "@tanstack/react-router";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link to="/" className="flex min-h-11 items-center gap-2.5" aria-label="Northline Construction, home">
      <svg viewBox="0 0 32 32" className="size-9 shrink-0" aria-hidden="true">
        <rect width="32" height="32" className={inverted ? "fill-ink-foreground/10" : "fill-ink"} />
        <path d="M7 25V7l9 11V7h3v18l-9-11v11z" className="fill-primary" />
        <rect x="21" y="7" width="4" height="18" className="fill-ink-foreground" />
      </svg>
      <span className={`font-display text-lg font-bold uppercase leading-none tracking-wide ${inverted ? "text-ink-foreground" : "text-foreground"}`}>
        Northline
        <span className={`mt-0.5 block font-sans text-[0.6rem] font-semibold tracking-[0.3em] ${inverted ? "text-primary" : "text-muted-foreground"}`}>Construction</span>
      </span>
    </Link>
  );
}
