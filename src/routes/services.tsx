import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageHero, head } from "@/components/site/page-hero";
import { projectTypes, formatCAD } from "@/lib/estimate";

export const Route = createFileRoute("/services")({
  head: () => head("Services — Northline Construction (Concept Demo)", "Residential and commercial construction services for a fictional builder, with sample CAD price ranges."),
  component: Services,
});

const groups = [
  { id: "residential" as const, title: "Residential", intro: "Homes and renovations, from a single room to a full custom build.", points: ["Design-build coordination", "Permit drawing support", "Clean, protected job sites", "Warranty walk-through (concept)"] },
  { id: "commercial" as const, title: "Commercial", intro: "Fit-outs and conversions planned around your operations.", points: ["Phased and after-hours scheduling", "Code and accessibility upgrades", "Mechanical & electrical coordination", "Tenant improvement packages"] },
];

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Residential & commercial">
        Illustrative services for a fictional builder. Price ranges are sample figures in CAD per square foot, before tax.
      </PageHero>
      {groups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`scroll-mt-20 ${gi % 2 ? "bg-muted" : ""}`}>
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="text-4xl font-extrabold uppercase">{g.title}</h2>
              <p className="mt-3 text-muted-foreground">{g.intro}</p>
              <ul className="mt-6 space-y-2">
                {g.points.map((p) => (
                  <li key={p} className="flex gap-2"><Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />{p}</li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {projectTypes[g.id].map((t) => (
                <div key={t.id} className="border border-border bg-card p-6">
                  <h3 className="text-lg font-bold">{t.label}</h3>
                  <p className="mt-3 font-display text-2xl font-extrabold">
                    {formatCAD(t.low)}–{formatCAD(t.high)}
                    <span className="text-sm font-semibold text-muted-foreground"> /sq ft</span>
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">Sample range · standard finish</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6">
        <h2 className="text-3xl font-extrabold uppercase">Want a ballpark for your project?</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/estimate" className="rounded-sm bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90">Open estimate calculator</Link>
          <Link to="/quote" className="rounded-sm border border-border px-6 py-3 font-bold hover:bg-muted">Request a demo quote</Link>
        </div>
      </section>
    </>
  );
}
