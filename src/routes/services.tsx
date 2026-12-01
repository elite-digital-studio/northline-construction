import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CtaButtons } from "@/components/site/cta-buttons";
import { PageHero, head } from "@/components/site/page-hero";
import { projectTypes } from "@/lib/quote";

export const Route = createFileRoute("/services")({
  head: () => head("Services — Northline Construction, Edmonton", "Residential and commercial construction in Edmonton and area: kitchens, bathrooms, basements, additions, new homes, office, retail, restaurant and industrial."),
  component: Services,
});

const groups = [
  { id: "residential" as const, title: "Residential", intro: "Homes and renovations, from a single room to a full custom build.", points: ["Design-build coordination", "Permit drawings and inspections handled", "Clean, protected job sites", "Final walkthrough with your project lead"] },
  { id: "commercial" as const, title: "Commercial", intro: "Fit-outs and conversions planned around your operations.", points: ["Phased and after-hours scheduling", "Code and accessibility upgrades", "Mechanical and electrical coordination", "Tenant improvement packages"] },
];

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Residential & commercial">
        One crew for homes, renovations and commercial spaces across Edmonton and area. Every job starts with a site visit and a written estimate.
      </PageHero>
      {groups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`scroll-mt-20 ${gi % 2 ? "bg-muted" : ""}`}>
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="text-4xl">{g.title}</h2>
              <p className="mt-3 text-muted-foreground">{g.intro}</p>
              <ul className="mt-6 space-y-2">
                {g.points.map((p) => (
                  <li key={p} className="flex gap-2"><Check className="mt-0.5 size-5 shrink-0" aria-hidden="true" />{p}</li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {projectTypes[g.id].map((t) => (
                <div key={t.id} className="border border-border border-t-4 border-t-primary bg-card p-6">
                  <h3 className="text-xl">{t.label}</h3>
                  <p className="mt-2 text-muted-foreground">{t.blurb}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl">Have a project in mind?</h2>
        <p className="mt-2 text-muted-foreground">Tell us about it and we'll call to book a site visit.</p>
        <div className="mt-6"><CtaButtons /></div>
      </section>
    </>
  );
}
