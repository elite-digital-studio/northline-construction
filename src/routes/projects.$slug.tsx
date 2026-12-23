import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { primaryButton } from "@/components/site/cta-buttons";
import { getProject } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.project.title} — Northline Construction` : "Project — Northline Construction";
    const description = loaderData ? `${loaderData.project.result} ${loaderData.project.type} in ${loaderData.project.neighbourhood}, ${loaderData.project.weeks} weeks.` : "Project case study.";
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
      <h1 className="text-3xl">Project not found</h1>
      <Link to="/projects" className="mt-6 inline-flex min-h-11 items-center font-bold underline decoration-primary decoration-2 underline-offset-4">Back to projects</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl">This project didn't load</h1>
      <Link to="/projects" className="mt-6 inline-flex min-h-11 items-center font-bold underline decoration-primary decoration-2 underline-offset-4">Back to projects</Link>
    </div>
  ),
  component: ProjectDetail,
});

// Each project has one photo; the gallery shows it whole plus two closer crops.
const views = [
  { label: "Full view", position: "center", scale: 1 },
  { label: "Detail, left", position: "left center", scale: 1.8 },
  { label: "Detail, right", position: "right center", scale: 1.8 },
] as const;

function ProjectDetail() {
  const { project: p } = Route.useLoaderData();
  const [viewIndex, setViewIndex] = useState(0);
  const view = views[viewIndex] ?? views[0];
  const crop = (v: (typeof views)[number]) => ({ transform: `scale(${v.scale})`, transformOrigin: v.position });

  return (
    <article>
      <header className="blueprint-grid border-b-4 border-primary bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14">
          <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink-muted hover:text-ink-foreground"><ArrowLeft className="size-4" aria-hidden="true" /> All projects</Link>
          <p className="eyebrow mt-4 text-primary">{p.type} · {p.neighbourhood}</p>
          <h1 className="mt-4 text-4xl md:text-6xl">{p.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-ink-muted">{p.result}</p>
          <dl className="mt-8 grid max-w-4xl gap-6 border-t border-ink-foreground/20 pt-6 sm:grid-cols-[1fr_2fr_1fr]">
            {[
              { label: "Type of build", value: p.type },
              { label: "Scope", value: p.summary },
              { label: "Timeline", value: `${p.weeks} weeks` },
            ].map((f) => (
              <div key={f.label}>
                <dt className="text-xs font-bold uppercase tracking-widest text-ink-muted">{f.label}</dt>
                <dd className="mt-1 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section aria-label="Photo gallery" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <div className="aspect-[16/10] overflow-hidden bg-ink md:aspect-[16/8]">
          <img src={p.image} alt={`${p.title}: ${view.label.toLowerCase()}`} fetchPriority="high" decoding="async" className="size-full object-cover transition-transform duration-300 motion-reduce:transition-none" style={crop(view)} />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3 sm:max-w-md">
          {views.map((v, i) => (
            <button key={v.label} type="button" onClick={() => setViewIndex(i)} aria-pressed={i === viewIndex} aria-label={`Show ${v.label.toLowerCase()}`} className={`aspect-[4/3] overflow-hidden border-4 bg-ink ${i === viewIndex ? "border-primary" : "border-transparent hover:border-foreground"}`}>
              <img src={p.image} alt="" loading="lazy" className="size-full object-cover" style={crop(v)} />
            </button>
          ))}
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="text-2xl md:text-3xl">The brief</h2>
          <p className="mt-3 text-lg">{p.brief}</p>
          <h2 className="mt-10 text-2xl md:text-3xl">What we built</h2>
          <p className="mt-3 text-lg">{p.built}</p>
          <h2 className="mt-10 text-2xl md:text-3xl">Scope</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {p.scope.map((s) => (
              <li key={s} className="flex gap-2 border border-border bg-card p-4"><Check className="size-5 shrink-0" aria-hidden="true" />{s}</li>
            ))}
          </ul>
        </div>
        <aside className="h-fit border-t-4 border-primary bg-card p-6">
          <h2 className="text-xl">Timeline</h2>
          <p className="mt-1 font-display text-4xl font-bold">{p.weeks} weeks</p>
          <ol className="mt-4 divide-y divide-border">
            {p.timeline.map((t) => (
              <li key={t.phase} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-3 text-sm">
                <span>{t.phase}</span>
                <span className="font-semibold">{t.weeks} {t.weeks === 1 ? "week" : "weeks"}</span>
              </li>
            ))}
          </ol>
          <Link to="/quote" search={{ type: p.quoteType }} className={`${primaryButton} mt-6 w-full`}>
            Start a project like this <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </article>
  );
}
