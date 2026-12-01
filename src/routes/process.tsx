import { createFileRoute } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { CtaButtons } from "@/components/site/cta-buttons";
import { PageHero, head } from "@/components/site/page-hero";
import { processSteps } from "@/lib/site";

export const Route = createFileRoute("/process")({
  head: () => head("Our Process — Northline Construction, Edmonton", "How a project runs with Northline: call, site visit, written estimate, build and walkthrough, with what happens at each step and how long it takes."),
  component: Process,
});

function Process() {
  return (
    <>
      <PageHero eyebrow="Our process" title="Five steps, no surprises">
        What happens between your first call and the final walkthrough, and how long each step usually takes.
      </PageHero>
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <ol className="space-y-6">
          {processSteps.map((s, i) => (
            <li key={s.title} className="grid gap-4 border border-border border-l-8 border-l-primary bg-card p-6 sm:grid-cols-[5rem_minmax(0,1fr)] sm:p-8">
              <span className="font-display text-5xl font-bold leading-none text-muted-foreground" aria-hidden="true">0{i + 1}</span>
              <div>
                <h2 className="text-2xl md:text-3xl">{s.title}</h2>
                <p className="mt-1 font-semibold">{s.summary}</p>
                <p className="mt-3 text-muted-foreground">{s.detail}</p>
                <p className="mt-4 inline-flex items-start gap-2 bg-muted px-3 py-2 text-sm font-semibold">
                  <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span><span className="sr-only">Typical duration: </span>{s.duration}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 border-t-4 border-primary pt-8">
          <h2 className="text-3xl">Ready for step one?</h2>
          <div className="mt-6"><CtaButtons /></div>
        </div>
      </section>
    </>
  );
}
