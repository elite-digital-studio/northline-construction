import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Calculator, HardHat, Home, Ruler, ShieldCheck } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { projects } from "@/data/projects";
import { head } from "@/components/site/page-hero";

export const Route = createFileRoute("/")({
  head: () => head("Northline Construction — Fictional Concept Demo", "A portfolio concept for a premium residential and commercial builder. Sample projects, services and a demo estimate calculator."),
  component: Index,
});

const pillars = [
  { icon: ShieldCheck, title: "Safety-first sites", text: "Illustrative process: daily site checks, clear signage and tidy work zones." },
  { icon: Ruler, title: "Precise planning", text: "Sample workflow: drawings, schedules and budgets agreed before ground breaks." },
  { icon: HardHat, title: "One crew lead", text: "Concept service model: a single point of contact from estimate to handover." },
];

function Index() {
  const featured = projects.slice(0, 3);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img src={hero} alt="Steel-frame building under construction at dusk with cranes" className="absolute inset-0 -z-10 size-full object-cover opacity-45" fetchPriority="high" width={1672} height={940} />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/80 to-transparent" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-36">
          <p className="inline-block border border-primary px-3 py-1 text-xs font-bold uppercase tracking-[0.25em] text-primary">Concept brand · Demo</p>
          <h1 className="mt-6 max-w-3xl text-5xl font-black uppercase leading-[0.95] md:text-7xl">
            Built straight.<br /><span className="text-primary">Built to last.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-muted">
            Northline is a fictional residential and commercial builder, designed to show how a premium construction website could look and work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/estimate" className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90">
              <Calculator className="size-5" /> Try the estimate calculator
            </Link>
            <Link to="/projects" className="inline-flex items-center gap-2 rounded-sm border border-ink-foreground/40 px-6 py-3 font-bold hover:bg-ink-foreground/10">
              View sample projects <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-20 sm:px-6 md:grid-cols-2">
        {[
          { icon: Home, sector: "residential" as const, title: "Residential", text: "Custom homes, additions, kitchens, bathrooms and basements." },
          { icon: Building2, sector: "commercial" as const, title: "Commercial", text: "Office, retail, restaurant and industrial fit-outs." },
        ].map((c) => (
          <Link key={c.title} to="/services" hash={c.sector} className="group border border-border bg-card p-8 transition-colors hover:border-primary">
            <c.icon className="size-10 text-primary" aria-hidden="true" />
            <h2 className="mt-5 text-3xl font-extrabold uppercase">{c.title}</h2>
            <p className="mt-2 text-muted-foreground">{c.text}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-bold group-hover:text-primary">Explore services <ArrowRight className="size-4" /></span>
          </Link>
        ))}
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Sample work</p>
              <h2 className="mt-2 text-4xl font-extrabold uppercase">Featured concept projects</h2>
            </div>
            <Link to="/projects" className="inline-flex items-center gap-2 font-bold hover:text-primary">All projects <ArrowRight className="size-4" /></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((p) => (
              <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }} className="group bg-card">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">{p.type}</p>
                  <h3 className="mt-1 text-xl font-bold">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h2 className="text-4xl font-extrabold uppercase">How Northline would work</h2>
        <p className="mt-2 text-muted-foreground">An illustrative service approach for this concept brand.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {pillars.map((p, i) => (
            <div key={p.title} className="border-t-4 border-primary pt-6">
              <span className="font-display text-5xl font-black text-muted-foreground/30">0{i + 1}</span>
              <p.icon className="mt-2 size-7 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-xl font-bold">{p.title}</h3>
              <p className="mt-2 text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="blueprint-grid bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-extrabold uppercase md:text-4xl">Ballpark your project in a minute</h2>
            <p className="mt-2 text-ink-muted">Sample CAD pricing. A demo tool — not a real quote.</p>
          </div>
          <Link to="/estimate" className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90">
            Start estimate <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
