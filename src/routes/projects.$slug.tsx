import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { primaryButton } from "@/components/site/cta-buttons";
import { getProject, WORKSHOP_SLUG } from "@/data/projects";

const outlineButton = "inline-flex min-h-12 items-center justify-center gap-2 border-2 border-foreground px-5 py-3 font-bold transition-colors hover:bg-foreground hover:text-background";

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
  const crop = (v: (typeof views)[number]) => ({ transform: `scale(${v.scale})`, transformOrigin: v.position });
  const shots = p.gallery
    ? p.gallery.map((g) => ({ src: g.src, label: g.label, style: {} }))
    : views.map((v) => ({ src: p.image, label: v.label, style: crop(v) }));
  const shot = shots[viewIndex] ?? shots[0];
  const isWorkshop = p.slug === WORKSHOP_SLUG;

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
          {shot && <img src={shot.src} alt={`${p.title}: ${shot.label.toLowerCase()}`} fetchPriority="high" decoding="async" data-testid="gallery-main" className="size-full object-cover transition-transform duration-300 motion-reduce:transition-none" style={shot.style} />}
        </div>
        <div className={`mt-3 grid gap-3 ${shots.length > 3 ? "grid-cols-3 sm:max-w-2xl sm:grid-cols-5" : "grid-cols-3 sm:max-w-md"}`}>
          {shots.map((v, i) => (
            <button key={v.label} type="button" onClick={() => setViewIndex(i)} aria-pressed={i === viewIndex} aria-label={`Show ${v.label.toLowerCase()}`} className={`aspect-[4/3] overflow-hidden border-4 bg-ink ${i === viewIndex ? "border-primary" : "border-transparent hover:border-foreground"}`}>
              <img src={v.src} alt="" loading="lazy" className="size-full object-cover" style={v.style} />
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
          <h2 className="mt-10 text-2xl md:text-3xl">Materials</h2>
          <ul className="mt-4 flex flex-wrap gap-2" data-testid="project-materials">
            {p.materials.map((m) => (
              <li key={m} className="border border-border border-l-4 border-l-timber bg-card px-3 py-2 text-sm font-semibold">{m}</li>
            ))}
          </ul>
          {isWorkshop && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/process" className={outlineButton}>See the build phases <ArrowRight className="size-4" aria-hidden="true" /></Link>
              <Link to="/materials" className={outlineButton}>Open the material lab <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          )}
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
          <Link to="/estimate" search={{ type: p.quoteType, area: p.estimate.area, finish: p.estimate.finish, project: p.slug }} className={`${primaryButton} mt-6 w-full`}>
            Estimate a similar project <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link to="/quote" search={{ type: p.quoteType }} className="mt-2 inline-flex min-h-11 w-full items-center justify-center text-sm font-bold underline decoration-primary decoration-2 underline-offset-4">
            Start a project like this
          </Link>
        </aside>
      </div>
    </article>
  );
}
