import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, head } from "@/components/site/page-hero";
import { filterProjects, projectFilters, type ProjectFilter } from "@/data/projects";

export const Route = createFileRoute("/projects/")({
  validateSearch: (search: Record<string, unknown>): { filter?: ProjectFilter } => {
    // "sector" is the older name of this parameter; keep old links working.
    const v = search["filter"] ?? search["sector"];
    const match = projectFilters.find((f) => f.id === v);
    return match && match.id !== "all" ? { filter: match.id } : {};
  },
  head: () => head("Projects — Northline Construction, Edmonton", "Residential and commercial projects in Edmonton and area, each with its scope, build type and timeline: kitchens, additions, new homes, office, retail and industrial."),
  component: Projects,
});

function Projects() {
  const { filter } = Route.useSearch();
  const active: ProjectFilter = filter ?? "all";
  const list = filterProjects(active);
  return (
    <>
      <PageHero eyebrow="Our work" title="Projects">
        Homes, renovations and commercial spaces across Edmonton and area.
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div role="group" aria-label="Filter projects" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {projectFilters.map((f) => (
            <Link
              key={f.id}
              to="/projects"
              search={f.id === "all" ? {} : { filter: f.id }}
              resetScroll={false}
              aria-pressed={active === f.id}
              className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap border-2 px-4 text-sm font-bold transition-colors ${active === f.id ? "border-ink bg-ink text-ink-foreground" : "border-border bg-card hover:border-foreground"}`}
            >
              {f.label}
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">Showing {list.length} {list.length === 1 ? "project" : "projects"}</p>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.slug}>
              <Link to="/projects/$slug" params={{ slug: p.slug }} className="group block h-full border border-border bg-card transition-colors hover:border-foreground">
                <div className="aspect-[4/3] overflow-hidden bg-ink">
                  <img src={p.image} alt={p.title} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="border-t-4 border-primary p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{p.neighbourhood}</p>
                  <h2 className="mt-2 text-xl">{p.title}</h2>
                  <p className="mt-2">{p.result}</p>
                  <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 border-t border-border pt-4 text-sm">
                    <dt className="font-bold">Build</dt>
                    <dd className="text-muted-foreground">{p.type}</dd>
                    <dt className="font-bold">Scope</dt>
                    <dd className="text-muted-foreground">{p.summary}</dd>
                    <dt className="font-bold">Timeline</dt>
                    <dd className="text-muted-foreground">{p.weeks} weeks</dd>
                  </dl>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
