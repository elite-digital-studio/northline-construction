import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Home, MapPin, MessageSquareText, ShieldCheck, Wallet } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { projects } from "@/data/projects";
import { CtaButtons, primaryButton } from "@/components/site/cta-buttons";
import { head } from "@/components/site/page-hero";
import { processSteps, site } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => head("Northline Construction — Residential & Commercial Builder in Edmonton", "Kitchens, basements, additions, new homes and commercial fit-outs in Edmonton and area. See our work and request an estimate."),
  component: Index,
});

const sectors = [
  { icon: Home, sector: "residential" as const, title: "Residential", text: "New homes, additions, kitchens, bathrooms and basements." },
  { icon: Building2, sector: "commercial" as const, title: "Commercial", text: "Office, retail, restaurant and industrial fit-outs." },
];

const reviews = [
  { text: "They showed up when they said they would, and the site was swept at the end of every day.", project: "Kitchen renovation" },
  { text: "The written estimate was clear enough that we knew exactly what we were paying for before work started.", project: "Basement development" },
  { text: "The noisy work happened after hours, so our staff kept working through the whole fit-out.", project: "Office fit-out" },
];

function Index() {
  const featured = projects.slice(0, 3);
  return (
    <>
      <section className="relative isolate overflow-hidden border-b-4 border-primary bg-ink text-ink-foreground">
        <img src={hero} alt="Steel-frame building under construction at dusk with cranes" className="absolute inset-0 -z-10 size-full object-cover opacity-45" fetchPriority="high" width={1672} height={940} />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/85 to-ink/30" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-32">
          <p className="eyebrow text-primary">Residential · Commercial · Edmonton</p>
          <h1 className="mt-6 max-w-3xl text-5xl leading-none md:text-7xl">
            Built straight.<br />Built to last.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-muted">
            Homes, renovations and commercial spaces built by one accountable crew, with a written estimate before any work starts.
          </p>
          <div className="mt-8">
            <CtaButtons onDark />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20">
        {sectors.map((c) => (
          <Link key={c.title} to="/services" hash={c.sector} className="group border border-border border-t-4 border-t-primary bg-card p-8 transition-colors hover:border-foreground hover:border-t-primary">
            <c.icon className="size-10" aria-hidden="true" />
            <h2 className="mt-5 text-3xl">{c.title}</h2>
            <p className="mt-2 text-muted-foreground">{c.text}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-bold underline decoration-primary decoration-2 underline-offset-4">Explore services <ArrowRight className="size-4" aria-hidden="true" /></span>
          </Link>
        ))}
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Our work</p>
              <h2 className="mt-3 text-4xl">Featured projects</h2>
            </div>
            <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 font-bold underline decoration-primary decoration-2 underline-offset-4">All projects <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((p) => (
              <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }} className="group bg-card">
                <div className="aspect-[4/3] overflow-hidden bg-ink">
                  <img src={p.image} alt={p.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="border-t-4 border-primary p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{p.type} · {p.neighbourhood}</p>
                  <h3 className="mt-2 text-xl">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">From first call to final walkthrough</p>
            <h2 className="mt-3 text-4xl">How we work</h2>
          </div>
          <Link to="/process" className="inline-flex min-h-11 items-center gap-2 font-bold underline decoration-primary decoration-2 underline-offset-4">Our process in detail <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((s, i) => (
            <li key={s.title} className="border-t-4 border-primary pt-5">
              <span className="font-display text-4xl font-bold text-muted-foreground" aria-hidden="true">0{i + 1}</span>
              <h3 className="mt-2 text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.summary}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="blueprint-grid bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center">
          <div className="flex gap-5">
            <MessageSquareText className="mt-1 hidden size-12 shrink-0 text-primary sm:block" aria-hidden="true" />
            <div>
              <h2 className="text-3xl md:text-4xl">Missed our call? We'll text you back.</h2>
              <p className="mt-2 max-w-xl text-ink-muted">When we're on a job site and can't pick up, you get a text within seconds so your project doesn't wait.</p>
            </div>
          </div>
          <Link to="/text-back" className={`${primaryButton} shrink-0`}>
            See how it works <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <p className="eyebrow">Reviews</p>
        <h2 className="mt-3 text-4xl">What working with us is like</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.project} className="flex flex-col border border-border bg-card p-6">
              <span className="self-start bg-ink px-2 py-1 text-xs font-bold uppercase tracking-wider text-ink-foreground">Sample review</span>
              <p className="mt-4 grow text-lg">“{r.text}”</p>
              <p className="mt-5 border-t-4 border-primary pt-3 text-sm font-semibold text-muted-foreground">{r.project}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-muted">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Service area</p>
            <h2 className="mt-3 text-3xl">Edmonton and area</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {site.serviceAreas.map((a) => (
                <li key={a} className="inline-flex items-center gap-2 border border-border bg-card px-4 py-2 font-semibold">
                  <MapPin className="size-4" aria-hidden="true" /> {a}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Warranty and financing</p>
            <ul className="mt-5 space-y-4">
              <li className="flex gap-4 border-l-4 border-primary bg-card p-5">
                <ShieldCheck className="size-6 shrink-0" aria-hidden="true" />
                <span className="font-semibold">{site.warranty}</span>
              </li>
              <li className="flex gap-4 border-l-4 border-primary bg-card p-5">
                <Wallet className="size-6 shrink-0" aria-hidden="true" />
                <span className="font-semibold">{site.financing}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <aside className="border-t border-border bg-card px-4 py-4 text-center text-sm">
        Want a site like this?{" "}
        <a href={site.studioUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-bold underline decoration-primary decoration-2 underline-offset-4">{site.studioLabel}</a>
      </aside>
    </>
  );
}
