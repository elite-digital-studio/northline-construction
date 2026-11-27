import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, head } from "@/components/site/page-hero";
import { projects } from "@/data/projects";

const filters = [
  { id: "all", label: "All" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
] as const;
type Filter = (typeof filters)[number]["id"];

export const Route = createFileRoute("/projects/")({
  validateSearch: (search: Record<string, unknown>): { sector?: Filter } => {
    const v = search["sector"];
    return v === "residential" || v === "commercial" ? { sector: v } : {};
  },
  head: () => head("Projects — Northline Construction (Concept Demo)", "A filterable gallery of fictional residential and commercial construction projects."),
  component: Projects,
});

function Projects() {
  const { sector } = Route.useSearch();
  const active: Filter = sector ?? "all";
  const list = active === "all" ? projects : projects.filter((p) => p.sector === active);
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Sample projects">
        Every project below is a fictional concept with illustrative details.
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div role="group" aria-label="Filter projects by sector" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <Link
              key={f.id}
              to="/projects"
              search={f.id === "all" ? {} : { sector: f.id }}
              aria-pressed={active === f.id}
              className={`rounded-sm border px-4 py-2 text-sm font-bold transition-colors ${active === f.id ? "border-ink bg-ink text-ink-foreground" : "border-border hover:border-primary"}`}
            >
              {f.label}
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">Showing {list.length} {list.length === 1 ? "project" : "projects"}</p>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.slug}>
              <Link to="/projects/$slug" params={{ slug: p.slug }} className="group block h-full border border-border bg-card transition-colors hover:border-primary">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
                    <span className="text-primary">{p.type}</span>
                    <span className="text-muted-foreground">{p.year}</span>
                  </div>
                  <h2 className="mt-2 text-xl font-bold">{p.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
