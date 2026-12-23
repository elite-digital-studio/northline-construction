import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { primaryButton } from "@/components/site/cta-buttons";
import { PageHero, head } from "@/components/site/page-hero";
import {
  calculateEstimate, extras, finishLevels, formatCAD, MAX_AREA, MIN_AREA, projectTypes, quoteTypeFor, timelines,
  type EstimateSector, type ExtraId, type FinishId, type TimelineId,
} from "@/lib/estimate";

export const Route = createFileRoute("/estimate")({
  head: () => head("Estimate Calculator — Northline Construction, Edmonton", "Get an instant ballpark CAD price range for a residential or commercial project in four quick steps."),
  component: Estimate,
});

const steps = ["Project", "Size & finish", "Extras & timing", "Estimate"];

// scroll-mb keeps a focused button above the sticky phone bar on small screens.
const clearOfBar = "scroll-mb-24 md:scroll-mb-0";
const outlineButton =
  "scroll-mb-24 md:scroll-mb-0 inline-flex min-h-12 items-center justify-center border-2 border-foreground px-6 font-bold hover:bg-foreground hover:text-background disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent";

function Estimate() {
  const [step, setStep] = useState(0);
  const [sector, setSector] = useState<EstimateSector>("residential");
  const [typeId, setTypeId] = useState("");
  const [area, setArea] = useState("");
  const [finish, setFinish] = useState<FinishId>("standard");
  const [chosen, setChosen] = useState<ExtraId[]>([]);
  const [timeline, setTimeline] = useState<TimelineId>("standard");
  const [error, setError] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);

  const go = (n: number) => {
    setError("");
    setStep(n);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const next = () => {
    if (step === 0 && !typeId) return setError("Please choose a project type.");
    if (step === 1) {
      const a = Number(area);
      if (!area || !Number.isFinite(a)) return setError("Please enter the project area in square feet.");
      if (a < MIN_AREA || a > MAX_AREA) return setError(`Area must be between ${MIN_AREA} and ${MAX_AREA.toLocaleString("en-CA")} sq ft.`);
    }
    go(step + 1);
  };

  const result = step === 3 ? calculateEstimate({ sector, typeId, area: Number(area), finish, extras: chosen, timeline }) : null;
  const typeLabel = projectTypes[sector].find((t) => t.id === typeId)?.label ?? "";

  const reset = () => {
    setTypeId(""); setArea(""); setFinish("standard"); setChosen([]); setTimeline("standard"); go(0);
  };

  const option = (selected: boolean) =>
    `flex min-h-12 cursor-pointer items-start gap-3 border-2 px-4 py-3 transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring ${selected ? "border-ink bg-accent" : "border-border bg-card hover:border-foreground"}`;
  const control = "mt-0.5 size-5 shrink-0 accent-ink";

  return (
    <>
      <PageHero eyebrow="Instant estimate" title="Estimate calculator">
        Four quick steps to a ballpark CAD price range. Want a firm number? <Link to="/quote" className="font-bold text-ink-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary">Request a written estimate</Link> instead.
      </PageHero>
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <ol className="grid grid-cols-4 gap-2" aria-label="Progress">
          {steps.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined}>
              <div className={`h-3 ${i <= step ? "bg-primary" : "bg-border"}`} />
              <span className={`mt-2 block text-xs font-bold uppercase tracking-wider ${i === step ? "text-foreground" : "text-muted-foreground"}`}>
                <span className="sm:hidden">{i + 1}</span><span className="hidden sm:inline">{i + 1}. {s}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-8">
          <p className="text-sm font-semibold text-muted-foreground">Step {step + 1} of {steps.length}</p>
          <h2 ref={headingRef} tabIndex={-1} className="mt-1 text-3xl outline-hidden">
            {steps[step]}
          </h2>

          {step === 0 && (
            <div className="mt-6 space-y-8">
              <fieldset>
                <legend className="font-bold">Sector</legend>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {(["residential", "commercial"] as const).map((s) => (
                    <label key={s} className={option(sector === s)}>
                      <input type="radio" name="sector" className={control} checked={sector === s} onChange={() => { setSector(s); setTypeId(""); }} />
                      <span className="font-bold capitalize">{s}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="font-bold">Project type</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {projectTypes[sector].map((t) => (
                    <label key={t.id} className={option(typeId === t.id)}>
                      <input type="radio" name="type" className={control} checked={typeId === t.id} onChange={() => { setTypeId(t.id); setError(""); }} />
                      <span>
                        <span className="block font-bold">{t.label}</span>
                        <span className="text-sm text-muted-foreground">{formatCAD(t.low)}–{formatCAD(t.high)} /sq ft (sample)</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {step === 1 && (
            <div className="mt-6 space-y-8">
              <div>
                <label htmlFor="area" className="font-bold">Approximate area (sq ft)</label>
                <input
                  id="area" inputMode="numeric" autoComplete="off" value={area}
                  onChange={(e) => { setArea(e.target.value.replace(/[^\d]/g, "").slice(0, 6)); setError(""); }}
                  aria-invalid={!!error} aria-describedby="area-hint step-error"
                  className={`mt-2 block min-h-12 w-full max-w-xs border-2 bg-card px-4 py-3 text-lg ${error ? "border-destructive" : "border-input"}`}
                  placeholder="e.g. 250"
                />
                <p id="area-hint" className="mt-1 text-sm text-muted-foreground">Between {MIN_AREA} and {MAX_AREA.toLocaleString("en-CA")} sq ft.</p>
              </div>
              <fieldset>
                <legend className="font-bold">Finish level</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {finishLevels.map((f) => (
                    <label key={f.id} className={option(finish === f.id)}>
                      <input type="radio" name="finish" className={control} checked={finish === f.id} onChange={() => setFinish(f.id)} />
                      <span><span className="block font-bold">{f.label}</span><span className="text-sm text-muted-foreground">{f.note}</span></span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {step === 2 && (
            <div className="mt-6 space-y-8">
              <fieldset>
                <legend className="font-bold">Optional extras</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {extras.map((x) => {
                    const on = chosen.includes(x.id);
                    return (
                      <label key={x.id} className={option(on)}>
                        <input type="checkbox" className={control} checked={on} onChange={() => setChosen(on ? chosen.filter((c) => c !== x.id) : [...chosen, x.id])} />
                        <span><span className="block font-bold">{x.label}</span><span className="text-sm text-muted-foreground">+{formatCAD(x.price)} (sample)</span></span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <fieldset>
                <legend className="font-bold">Timeline</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {timelines.map((t) => (
                    <label key={t.id} className={option(timeline === t.id)}>
                      <input type="radio" name="timeline" className={control} checked={timeline === t.id} onChange={() => setTimeline(t.id)} />
                      <span className="font-bold">{t.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {step === 3 && result && (
            <div className="mt-6">
              <div className="blueprint-grid border-t-8 border-primary bg-ink p-6 text-ink-foreground sm:p-8" role="status">
                <p className="eyebrow text-primary">Sample estimate · CAD, before tax</p>
                <p className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl" data-testid="estimate-range">
                  {formatCAD(result.low)} – {formatCAD(result.high)}
                </p>
                <p className="mt-3 text-ink-muted">
                  {typeLabel} · {Number(area).toLocaleString("en-CA")} sq ft · {finishLevels.find((f) => f.id === finish)?.label} finish · {timelines.find((t) => t.id === timeline)?.label} timeline
                </p>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                A ballpark range worked out from sample rates, not a written quote. For a firm price, send us the details and we'll book a site visit.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/quote" search={{ type: quoteTypeFor(typeId) }} className={`${primaryButton} ${clearOfBar}`}>
                  Continue to request an estimate <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <button type="button" onClick={reset} className={outlineButton}>Start over</button>
              </div>
            </div>
          )}

          <p id="step-error" role="alert" className="mt-4 min-h-6 font-semibold text-destructive">{error}</p>

          {step < 3 && (
            <div className="mt-4 flex justify-between gap-3 border-t border-border pt-6">
              <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className={outlineButton}>Back</button>
              <button type="button" onClick={next} className={`${primaryButton} ${clearOfBar}`}>
                {step === 2 ? "See estimate" : "Next"}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
