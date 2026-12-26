import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Building2, CalendarCheck, Calculator, ChevronDown, Home, MapPin, MessageSquareText, ShieldCheck, Wallet } from "lucide-react";
import { BuildTimeline } from "@/components/site/build-timeline";
import { MaterialLab } from "@/components/site/material-lab";
import { RevealCompare } from "@/components/site/reveal-compare";
import { faqs } from "@/data/faqs";
import { projects, WORKSHOP_SLUG } from "@/data/projects";
import { serviceDetails } from "@/data/services";
import { primaryButton } from "@/components/site/cta-buttons";
import { head } from "@/components/site/page-hero";
import { projectTypes } from "@/lib/quote";
import { processSteps, site } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => head("Northline Construction — From Plan to Built in Edmonton", "Residential and commercial construction in Edmonton and area. Follow one workshop from blueprint to handover, explore its materials and estimate your own project."),
  component: Index,
});

const sectors = [
  { icon: Home, sector: "residential" as const, title: "Residential", text: "A home that fits how you live, built or renovated by one accountable crew." },
  { icon: Building2, sector: "commercial" as const, title: "Commercial", text: "Spaces that open on schedule, built around your operations." },
];

const trust = [
  { icon: BadgeCheck, title: "Licensed & insured", note: "Liability and WCB coverage" },
  { icon: CalendarCheck, title: `${site.yearsInBusiness} years in business`, note: `Building in ${site.city} and area` },
  { icon: ShieldCheck, title: "2-year warranty", note: "On workmanship, in writing" },
  { icon: MapPin, title: `${site.city} & area`, note: site.serviceAreas.slice(1).join(", ") },
];

const reviews = [
  { text: "They showed up when they said they would, and the site was swept at the end of every day.", who: "Homeowner", project: "Kitchen renovation" },
  { text: "The written estimate was clear enough that we knew exactly what we were paying for before work started.", who: "Homeowner", project: "Basement development" },
  { text: "The noisy work happened after hours, so our staff kept working through the whole fit-out.", who: "Office manager", project: "Office fit-out" },
];

const sampleTag = "self-start bg-ink px-2 py-1 text-xs font-bold uppercase tracking-wider text-ink-foreground";
const textLink = "inline-flex min-h-11 items-center gap-2 font-bold underline decoration-primary decoration-2 underline-offset-4";
const section = "mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24";

function Index() {
  const featured = projects.slice(0, 3);
  return (
    <>
      <section className="blueprint-grid border-b-4 border-primary bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:pb-16 md:pt-14">
          <p className="eyebrow text-primary">Residential · Commercial · Edmonton</p>
          <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-10">
            <h1 className="display-hero whitespace-nowrap">From plan<br />to built.</h1>
            <div className="lg:pb-3">
              <p className="max-w-md text-lg text-ink-muted">
                One accountable crew takes your project from the first drawing to the final walkthrough. Drag the line to see a workshop we built go from blueprint to finished.
              </p>
              <Link to="/projects" className={`${primaryButton} mt-6`}>
                Explore the projects <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <p className="mt-5 text-ink-muted">
                Just want a ballpark?{" "}
                <Link to="/estimate" className="inline-flex min-h-11 items-center gap-2 font-bold text-ink-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary">
                  Try the instant estimate calculator <Calculator className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </p>
            </div>
          </div>
          <div className="mt-8 md:mt-10">
            <RevealCompare />
          </div>
        </div>
      </section>

      <section aria-label="Why Northline" className="border-b-4 border-primary bg-card">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {trust.map((t) => (
              <li key={t.title} className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <t.icon className="size-8 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold uppercase leading-tight">{t.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{t.note}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Sample details for this demo</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">The build story</p>
            <h2 className="mt-3 text-4xl md:text-5xl">Four phases, one building</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">The same workshop at each phase of its build, and the decision that shaped it.</p>
          </div>
          <Link to="/process" className={textLink}>How a project runs <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <div className="mt-10"><BuildTimeline /></div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Material lab</p>
              <h2 className="mt-3 text-4xl md:text-5xl">Timber, steel and glass</h2>
            </div>
            <Link to="/projects/$slug" params={{ slug: WORKSHOP_SLUG }} className={textLink}>The workshop case study <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
          <div className="mt-10"><MaterialLab headingLevel={3} /></div>
        </div>
      </section>

      <section className={section}>
        <p className="eyebrow">What we build</p>
        <h2 className="mt-3 text-4xl">Services</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {sectors.map((c) => (
            <Link key={c.title} to="/services" hash={c.sector} className="group flex flex-col border border-border border-t-4 border-t-primary bg-card p-6 transition-colors hover:border-foreground hover:border-t-primary sm:p-8">
              <c.icon className="size-10" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-5 text-3xl">{c.title}</h3>
              <p className="mt-2 text-muted-foreground">{c.text}</p>
              <ul className="mt-6 grid grow grid-cols-2 content-start gap-x-4 gap-y-3 border-t border-border pt-6 text-sm font-semibold">
                {projectTypes[c.sector].map((t) => {
                  const Icon = serviceDetails[t.id].icon;
                  return (
                    <li key={t.id} className="flex items-center gap-2">
                      <Icon className="size-5 shrink-0" strokeWidth={1.5} aria-hidden="true" /> {t.label}
                    </li>
                  );
                })}
              </ul>
              <span className="mt-6 inline-flex items-center gap-2 font-bold underline decoration-primary decoration-2 underline-offset-4">Explore {c.title.toLowerCase()} services <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-muted">
        <div className={section}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Our work</p>
              <h2 className="mt-3 text-4xl">Featured projects</h2>
            </div>
            <Link to="/projects" className={textLink}>All projects <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((p) => (
              <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }} className="group flex flex-col bg-card">
                <div className="aspect-[4/3] overflow-hidden bg-ink">
                  <img src={p.image} alt={p.title} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                </div>
                <div className="grow border-t-4 border-primary p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{p.type} · {p.weeks} weeks</p>
                  <h3 className="mt-2 text-xl">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.result}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">From first call to handover</p>
            <h2 className="mt-3 text-4xl">How we work</h2>
          </div>
          <Link to="/process" className={textLink}>Our process in detail <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <ol className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((s, i) => (
            <li key={s.title} className="border-t-4 border-primary pt-5">
              <span className="font-display text-4xl font-bold text-muted-foreground" aria-hidden="true">0{i + 1}</span>
              <h3 className="mt-2 text-2xl">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.summary}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="blueprint-grid bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center">
          <div className="flex gap-5">
            <Calculator className="mt-1 hidden size-12 shrink-0 text-primary sm:block" aria-hidden="true" />
            <div>
              <h2 className="text-3xl md:text-4xl">What would yours cost?</h2>
              <p className="mt-2 max-w-xl text-ink-muted">Pick a project type, size and finish to see a price range straight away, with the maths shown.</p>
            </div>
          </div>
          <Link to="/estimate" className={`${primaryButton} shrink-0`}>
            Open the estimate calculator <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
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

      <section className={section}>
        <p className="eyebrow">Sample reviews</p>
        <h2 className="mt-3 text-4xl">What working with us is like</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.project} className="flex flex-col border border-border bg-card p-6">
              <span className={sampleTag}>Sample review</span>
              <blockquote className="mt-4 grow text-lg">“{r.text}”</blockquote>
              <p className="mt-5 border-t-4 border-primary pt-3 text-sm">
                <span className="font-bold">{r.who}</span> <span className="text-muted-foreground">· {r.project}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-card">
        <div className={`${section} grid gap-10 lg:grid-cols-[1fr_2fr]`}>
          <div className="flex flex-col items-start">
            <p className="eyebrow">Questions</p>
            <h2 className="mt-3 text-4xl">Before you start</h2>
            <p className="mt-3 text-muted-foreground">Straight answers on cost, timing, permits and warranty.</p>
            <span className={`${sampleTag} mt-5`}>Sample answers</span>
          </div>
          <div className="border-t border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-border">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg md:text-xl">{f.q}</h3>
                  <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                </summary>
                <p className="max-w-2xl pb-6 text-muted-foreground">{f.a}</p>
              </details>
            ))}
            <Link to="/estimate" className={`${textLink} mt-6`}>Get a ballpark with the estimate calculator <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2">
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
