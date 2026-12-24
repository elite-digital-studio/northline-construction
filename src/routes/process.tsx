import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { useState } from "react";
import { BuildTimeline } from "@/components/site/build-timeline";
import { CtaButtons } from "@/components/site/cta-buttons";
import { PageHero, head } from "@/components/site/page-hero";
import { WORKSHOP_SLUG } from "@/data/projects";
import { processSteps } from "@/lib/site";

export const Route = createFileRoute("/process")({
  head: () => head("Our Process — Northline Construction, Edmonton", "How a project runs with Northline: discover, design, prepare, build and deliver, plus the four build phases of a workshop we built."),
  component: Process,
});

function Process() {
  const [active, setActive] = useState(0);
  const step = processSteps[active] ?? processSteps[0];
  return (
    <>
      <PageHero eyebrow="Our process" title="Five steps, no surprises">
        What happens between your first call and the final walkthrough, and how long each step usually takes.
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        <p className="eyebrow">Working with us</p>
        <h2 className="mt-3 text-3xl md:text-4xl">Your five steps</h2>
        <div role="group" aria-label="Process step" className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {processSteps.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`flex min-h-14 flex-col justify-center border-2 px-3 py-2 text-left transition-colors last:col-span-2 sm:last:col-span-1 ${i === active ? "border-ink bg-ink text-ink-foreground" : "border-border bg-card hover:border-foreground"}`}
            >
              <span className={`text-xs font-bold ${i === active ? "text-primary" : "text-muted-foreground"}`} aria-hidden="true">0{i + 1}</span>
              <span className="font-display text-lg font-bold uppercase tracking-wide">{s.title}</span>
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-4 grid gap-4 border border-border border-l-8 border-l-primary bg-card p-6 sm:grid-cols-[5rem_minmax(0,1fr)] sm:p-8">
          <span className="font-display text-5xl font-bold leading-none text-muted-foreground" aria-hidden="true">0{active + 1}</span>
          <div>
            <h3 className="text-2xl md:text-3xl" data-testid="step-title">{step.title}</h3>
            <p className="mt-1 font-semibold">{step.summary}</p>
            <p className="mt-3 text-muted-foreground" data-testid="step-detail">{step.detail}</p>
            <p className="mt-4 inline-flex items-start gap-2 bg-muted px-3 py-2 text-sm font-semibold">
              <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span><span className="sr-only">Typical duration: </span>{step.duration}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">On site</p>
              <h2 className="mt-3 text-3xl md:text-4xl">The build, phase by phase</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">What the Build step looks like on a real site: one workshop at each of its four phases.</p>
            </div>
            <Link to="/projects/$slug" params={{ slug: WORKSHOP_SLUG }} className="inline-flex min-h-11 items-center gap-2 font-bold underline decoration-primary decoration-2 underline-offset-4">The workshop case study <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
          <div className="mt-10"><BuildTimeline /></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="border-t-4 border-primary pt-8">
          <h2 className="text-3xl">Ready for step one?</h2>
          <div className="mt-6"><CtaButtons /></div>
        </div>
      </section>
    </>
  );
}
