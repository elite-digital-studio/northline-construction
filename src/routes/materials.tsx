import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { primaryButton } from "@/components/site/cta-buttons";
import { MaterialLab } from "@/components/site/material-lab";
import { PageHero, head } from "@/components/site/page-hero";
import { getProject, WORKSHOP_SLUG } from "@/data/projects";

export const Route = createFileRoute("/materials")({
  head: () => head("Material Lab — Northline Construction, Edmonton", "Look closely at the glulam timber, steel connections and glazing of a workshop we built, and try three wall finishes on the same building."),
  component: Materials,
});

function Materials() {
  const workshop = getProject(WORKSHOP_SLUG);
  return (
    <>
      <PageHero eyebrow="Material lab" title="Timber, steel and glass">
        A close look at what the Mistatim workshop is made of, and how it would look in three different wall finishes.
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        <MaterialLab />
      </section>
      <section className="bg-muted">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl">Planning something similar?</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">Start from the workshop's size and finish, then change anything to match your project.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {workshop && (
              <Link to="/estimate" search={{ type: workshop.quoteType, area: workshop.estimate.area, finish: workshop.estimate.finish, project: workshop.slug }} className={primaryButton}>
                Estimate a similar project <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
            <Link to="/projects/$slug" params={{ slug: WORKSHOP_SLUG }} className="inline-flex min-h-12 items-center justify-center border-2 border-foreground px-6 py-3 font-bold transition-colors hover:bg-foreground hover:text-background">
              The workshop case study
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
