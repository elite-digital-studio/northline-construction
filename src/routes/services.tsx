import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CtaButtons } from "@/components/site/cta-buttons";
import { PageHero, head } from "@/components/site/page-hero";
import { serviceDetails } from "@/data/services";
import { projectTypes } from "@/lib/quote";

export const Route = createFileRoute("/services")({
  head: () => head("Residential & Commercial Construction Services — Northline, Edmonton", "Kitchens, bathrooms, basements, additions and new homes, plus office, retail, restaurant and industrial fit-outs across Edmonton and area. One crew, a written estimate first."),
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
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="eyebrow">{g.id === "residential" ? "For your home" : "For your business"}</p>
              <h2 className="mt-3 text-4xl">{g.title}</h2>
              <p className="mt-3 text-muted-foreground">{g.intro}</p>
              <ul className="mt-6 space-y-2">
                {g.points.map((p) => (
                  <li key={p} className="flex gap-2"><Check className="mt-0.5 size-5 shrink-0" aria-hidden="true" />{p}</li>
                ))}
              </ul>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {projectTypes[g.id].map((t) => {
                const d = serviceDetails[t.id];
                return (
                  <li key={t.id} className="flex flex-col border border-border border-t-4 border-t-primary bg-card p-6">
                    <d.icon className="size-8" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="mt-4 text-xl">{t.label}</h3>
                    <p className="mt-2 grow">{d.benefit}</p>
                    <p className="mt-4 border-t border-border pt-3 text-sm text-muted-foreground"><span className="font-semibold text-foreground">Includes:</span> {t.blurb}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <h2 className="text-3xl">Have a project in mind?</h2>
        <p className="mt-2 text-muted-foreground">Tell us about it and we'll call to book a site visit.</p>
        <div className="mt-6"><CtaButtons /></div>
      </section>
    </>
  );
}
