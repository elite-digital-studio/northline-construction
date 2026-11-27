import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { getProject } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.project.title} — Northline (Concept Demo)` : "Project — Northline (Concept Demo)";
    const description = loaderData?.project.summary ?? "Fictional sample project.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold uppercase">Project not found</h1>
      <Link to="/projects" className="mt-6 inline-block font-bold text-primary">Back to projects</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold uppercase">This project didn't load</h1>
      <Link to="/projects" className="mt-6 inline-block font-bold text-primary">Back to projects</Link>
    </div>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project: p } = Route.useLoaderData();
  const facts = [
    ["Sector", p.sector === "residential" ? "Residential" : "Commercial"],
    ["Type", p.type],
    ["Location", p.location],
    ["Completed", String(p.year)],
    ["Size", p.size],
    ["Duration", p.duration],
    ["Budget", p.budget],
  ];
  return (
    <article>
      <div className="relative bg-ink">
        <img src={p.image} alt={p.title} fetchPriority="high" className="h-[45vh] min-h-72 w-full object-cover opacity-80" />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink to-transparent">
          <div className="mx-auto max-w-7xl px-4 pb-8 pt-24 text-ink-foreground sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Fictional concept project</p>
            <h1 className="mt-2 text-4xl font-extrabold uppercase md:text-6xl">{p.title}</h1>
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[2fr_1fr]">
        <div>
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> All projects</Link>
          <p className="mt-6 text-xl">{p.summary}</p>
          <h2 className="mt-10 text-2xl font-extrabold uppercase">Scope of work</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {p.scope.map((s) => (
              <li key={s} className="flex gap-2 border border-border bg-card p-4"><Check className="size-5 shrink-0 text-primary" aria-hidden="true" />{s}</li>
            ))}
          </ul>
          <h2 className="mt-10 text-2xl font-extrabold uppercase">Key challenge</h2>
          <p className="mt-3 text-muted-foreground">{p.challenge}</p>
        </div>
        <aside className="h-fit border-t-4 border-primary bg-muted p-6">
          <h2 className="text-lg font-extrabold uppercase">Project facts</h2>
          <dl className="mt-4 divide-y divide-border">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-3 text-sm">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="text-right font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <Link to="/estimate" className="mt-6 block rounded-sm bg-primary px-4 py-3 text-center font-bold text-primary-foreground hover:opacity-90">Estimate a similar project</Link>
        </aside>
      </div>
    </article>
  );
}
