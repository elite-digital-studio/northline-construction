import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { primaryButton } from "@/components/site/cta-buttons";
import { EstimateBreakdown, SAMPLE_PRICE_NOTE } from "@/components/site/estimate-breakdown";
import { PageHero, head } from "@/components/site/page-hero";
import { getProject } from "@/data/projects";
import {
  AREA_ERROR, calculateEstimate, estimateTypes, extras, finishLevels, formatCAD, formatRange, parseArea, parseEstimateSearch, timelines,
  type EstimateSearch, type ExtraId, type FinishId, type TimelineId,
} from "@/lib/estimate";
import { sectors, type QuoteSector } from "@/lib/quote";

export const Route = createFileRoute("/estimate")({
  validateSearch: parseEstimateSearch,
  head: () => head("Estimate Calculator — Northline Construction, Edmonton", "Pick a project type, floor area, finish and timeline to see a sample price range in Canadian dollars, with the calculation shown."),
  component: EstimateCalculator,
});

const option = (selected: boolean) =>
  `flex min-h-12 cursor-pointer items-center gap-3 border-2 px-4 py-2.5 font-semibold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring ${selected ? "border-ink bg-accent" : "border-border bg-card hover:border-foreground"}`;

function EstimateCalculator() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const preset = estimateTypes.find((t) => t.id === search.type);
  const [sector, setSector] = useState<QuoteSector>(preset?.sector ?? "residential");
  const [typeId, setTypeId] = useState<string>(preset?.id ?? "kitchen");
  const [area, setArea] = useState(search.area === undefined ? "" : String(search.area));
  const [finish, setFinish] = useState<FinishId>(search.finish ?? "standard");
  const [timeline, setTimeline] = useState<TimelineId>(search.timeline ?? "standard");
  const [chosen, setChosen] = useState<ExtraId[]>(search.extras ?? []);
  const [attempted, setAttempted] = useState(false);
  const areaRef = useRef<HTMLInputElement>(null);

  const reference = search.project ? getProject(search.project) : undefined;
  const parsedArea = parseArea(area);
  const estimate = parsedArea === null ? null : calculateEstimate({ typeId, area: parsedArea, finish, timeline, extras: chosen });
  const showAreaError = parsedArea === null && (attempted || area.trim() !== "");
  const types = estimateTypes.filter((t) => t.sector === sector);

  const chooseSector = (next: QuoteSector) => {
    setSector(next);
    const first = estimateTypes.find((t) => t.sector === next);
    if (first && !estimateTypes.some((t) => t.sector === next && t.id === typeId)) setTypeId(first.id);
  };

  const toBrief = () => {
    setAttempted(true);
    if (!estimate) {
      areaRef.current?.focus();
      return;
    }
    const next: EstimateSearch = { type: typeId, area: estimate.area, finish, timeline };
    if (chosen.length) next.extras = extras.filter((e) => chosen.includes(e.id)).map((e) => e.id);
    if (reference) next.project = reference.slug;
    void navigate({ to: "/brief", search: next });
  };

  return (
    <>
      <PageHero eyebrow="Estimate calculator" title="What would it cost?">
        Choose a project, size and finish to see a price range straight away. Every step of the maths is shown.
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14">
        {reference ? (
          <Link to="/projects/$slug" params={{ slug: reference.slug }} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold underline decoration-primary decoration-2 underline-offset-4">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to {reference.title}
          </Link>
        ) : (
          <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold underline decoration-primary decoration-2 underline-offset-4">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to projects
          </Link>
        )}
        {reference && (
          <p className="mt-3 border-l-4 border-primary bg-card px-4 py-3 text-sm" data-testid="estimate-reference">
            Starting from <strong>{reference.title}</strong>. Change anything below to match your project.
          </p>
        )}

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
          <form noValidate onSubmit={(e) => { e.preventDefault(); toBrief(); }} className="space-y-9">
            <fieldset>
              <legend className="font-bold">Residential or commercial?</legend>
              <div className="mt-3 grid gap-3 min-[360px]:grid-cols-2">
                {sectors.map((s) => (
                  <label key={s.id} className={option(sector === s.id)}>
                    <input type="radio" name="sector" value={s.id} checked={sector === s.id} onChange={() => chooseSector(s.id)} className="size-5 shrink-0 accent-ink" />
                    {s.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-bold">Project type</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {types.map((t) => (
                  <label key={t.id} className={option(typeId === t.id)}>
                    <input type="radio" name="type" value={t.id} checked={typeId === t.id} onChange={() => setTypeId(t.id)} className="size-5 shrink-0 accent-ink" />
                    <span className="min-w-0 grow">{t.label}</span>
                    <span className="shrink-0 text-xs font-normal text-muted-foreground">{formatCAD(t.low)}–{formatCAD(t.high)}/sq ft</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="area" className="font-bold">Floor area (sq ft)</label>
              <input
                ref={areaRef}
                id="area"
                name="area"
                inputMode="numeric"
                autoComplete="off"
                maxLength={9}
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. 2400"
                aria-invalid={showAreaError}
                aria-describedby={showAreaError ? "area-error" : "area-hint"}
                className={`mt-2 block min-h-12 w-full max-w-xs border-2 bg-card px-4 py-3 ${showAreaError ? "border-destructive" : "border-input"}`}
              />
              {showAreaError ? (
                <p id="area-error" role="alert" className="mt-2 text-sm font-semibold text-destructive">{AREA_ERROR}</p>
              ) : (
                <p id="area-hint" className="mt-1 text-sm text-muted-foreground">A rough guess is fine.</p>
              )}
            </div>

            <fieldset>
              <legend className="font-bold">Finish level</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {finishLevels.map((f) => (
                  <label key={f.id} className={`${option(finish === f.id)} items-start`}>
                    <input type="radio" name="finish" value={f.id} checked={finish === f.id} onChange={() => setFinish(f.id)} className="mt-0.5 size-5 shrink-0 accent-ink" />
                    <span>{f.label} <span className="font-normal text-muted-foreground">× {f.factor}</span><span className="block text-sm font-normal text-muted-foreground">{f.note}</span></span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-bold">Timeline</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {timelines.map((t) => (
                  <label key={t.id} className={`${option(timeline === t.id)} items-start`}>
                    <input type="radio" name="timeline" value={t.id} checked={timeline === t.id} onChange={() => setTimeline(t.id)} className="mt-0.5 size-5 shrink-0 accent-ink" />
                    <span>{t.label} <span className="font-normal text-muted-foreground">× {t.factor}</span><span className="block text-sm font-normal text-muted-foreground">{t.note}</span></span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-bold">Extras (optional)</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {extras.map((x) => {
                  const on = chosen.includes(x.id);
                  return (
                    <label key={x.id} className={option(on)}>
                      <input type="checkbox" name="extras" value={x.id} checked={on} onChange={() => setChosen(on ? chosen.filter((c) => c !== x.id) : [...chosen, x.id])} className="size-5 shrink-0 accent-ink" />
                      <span className="min-w-0 grow">{x.label}</span>
                      <span className="shrink-0 text-sm font-normal text-muted-foreground">+ {formatCAD(x.price)}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </form>

          <aside aria-label="Your estimate" className="h-fit border-t-8 border-primary bg-ink p-6 text-ink-foreground sm:p-8 lg:sticky lg:top-24">
            <p className="text-xs font-bold uppercase tracking-widest text-ink-muted">Estimated range</p>
            <div aria-live="polite">
              {estimate ? (
                <>
                  <p className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl" data-testid="estimate-range">{formatRange(estimate)}</p>
                  <div className="mt-6"><EstimateBreakdown estimate={estimate} onDark /></div>
                </>
              ) : (
                <p className="mt-3 text-lg" data-testid="estimate-empty">Enter a floor area between 50 and 200,000 sq ft to see a range.</p>
              )}
            </div>
            <p className="mt-5 border-l-4 border-primary pl-3 text-sm text-ink-muted">{SAMPLE_PRICE_NOTE}</p>
            <button type="button" onClick={toBrief} className={`${primaryButton} mt-6 w-full scroll-mb-24 md:scroll-mb-0`}>
              Create project brief <ArrowRight className="size-4" aria-hidden="true" />
            </button>
            {estimate && (
              <Link to="/quote" search={{ type: typeId, area: estimate.area, finish, timeline, extras: chosen }} className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 text-center font-bold underline decoration-primary decoration-2 underline-offset-4 scroll-mb-24 md:scroll-mb-0">
                Continue to request an estimate <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
