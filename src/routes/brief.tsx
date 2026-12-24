import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Pencil, Printer } from "lucide-react";
import { primaryButton } from "@/components/site/cta-buttons";
import { EstimateBreakdown, SAMPLE_PRICE_NOTE } from "@/components/site/estimate-breakdown";
import { head } from "@/components/site/page-hero";
import { getProject } from "@/data/projects";
import { estimateFromSearch, formatCAD, formatRange, parseEstimateSearch } from "@/lib/estimate";
import { site } from "@/lib/site";

export const Route = createFileRoute("/brief")({
  validateSearch: parseEstimateSearch,
  head: () => head("Project Brief — Northline Construction, Edmonton", "A one-page summary of your project scope and sample price range, ready to print."),
  component: Brief,
});

const outline = "inline-flex min-h-12 items-center justify-center gap-2 border-2 border-foreground px-6 py-3 font-bold transition-colors hover:bg-foreground hover:text-background";

function Brief() {
  const search = Route.useSearch();
  const estimate = estimateFromSearch(search);
  const reference = search.project ? getProject(search.project) : undefined;

  if (!estimate) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-3xl">No estimate to show yet</h1>
        <p className="mt-3 text-muted-foreground">A project brief is built from the estimate calculator. Choose a project type and floor area there first.</p>
        <Link to="/estimate" className={`${primaryButton} mt-6`}>Open the estimate calculator</Link>
      </section>
    );
  }

  const rows: [string, string][] = [
    ["Sector", estimate.type.sector === "residential" ? "Residential" : "Commercial"],
    ["Project type", estimate.type.label],
    ["Floor area", `${estimate.area.toLocaleString("en-CA")} sq ft`],
    ["Finish level", estimate.finish.label],
    ["Timeline", estimate.timeline.label],
    ["Extras", estimate.extras.length ? estimate.extras.map((x) => `${x.label} (${formatCAD(x.price)})`).join(", ") : "None"],
  ];

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 md:py-14 print:max-w-none print:px-0 print:py-0">
      <div className="border border-border bg-card print:border-0">
        <header className="border-b-4 border-primary bg-ink p-6 text-ink-foreground sm:p-8 print:bg-transparent print:p-0 print:pb-4 print:text-foreground">
          <p className="text-xs font-bold uppercase tracking-widest text-ink-muted print:text-foreground">{site.name} · Project brief</p>
          <h1 className="mt-3 text-4xl md:text-5xl">{reference ? `A project like ${reference.title}` : `${estimate.type.label} project`}</h1>
        </header>

        <div className="grid gap-10 p-6 sm:p-8 md:grid-cols-2 print:px-0">
          <div>
            <h2 className="text-xl">Scope</h2>
            <dl className="mt-3 divide-y divide-border" data-testid="brief-scope">
              {rows.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4 py-2.5 text-sm">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-xl">Price range</h2>
            <p className="mt-3 font-display text-4xl font-bold leading-tight" data-testid="brief-range">{formatRange(estimate)}</p>
            <p className="mt-2 border-l-4 border-primary pl-3 text-sm text-muted-foreground">{SAMPLE_PRICE_NOTE}</p>
            <h3 className="mt-6 font-sans text-sm font-bold normal-case tracking-normal">How it's calculated</h3>
            <div className="mt-1"><EstimateBreakdown estimate={estimate} /></div>
          </div>
        </div>

        {reference && (
          <div className="grid gap-10 border-t border-border p-6 sm:p-8 md:grid-cols-2 print:px-0">
            <div>
              <h2 className="text-xl">Reference project</h2>
              <p className="mt-3 font-semibold">{reference.title}</p>
              <p className="text-sm text-muted-foreground">{reference.type} · {reference.neighbourhood}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
                {reference.scope.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-xl">Materials</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                {reference.materials.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap print:hidden">
        <Link to="/quote" search={search} className={primaryButton}>
          Continue to demo inquiry <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link to="/estimate" search={search} className={outline}>
          <Pencil className="size-4" aria-hidden="true" /> Edit
        </Link>
        <button type="button" onClick={() => window.print()} className={outline}>
          <Printer className="size-4" aria-hidden="true" /> Print brief
        </button>
      </div>
    </section>
  );
}
