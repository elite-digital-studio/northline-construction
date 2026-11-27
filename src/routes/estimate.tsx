import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { PageHero, head } from "@/components/site/page-hero";
import {
  calculateEstimate, extras, finishLevels, formatCAD, MAX_AREA, MIN_AREA, projectTypes, timelines,
  type EstimateSector, type ExtraId, type FinishId, type TimelineId,
} from "@/lib/estimate";

export const Route = createFileRoute("/estimate")({
  head: () => head("Estimate Calculator — Northline (Concept Demo)", "A multi-step demo calculator that gives a sample CAD price range for residential and commercial projects."),
  component: Estimate,
});

const steps = ["Project", "Size & finish", "Extras & timing", "Estimate"];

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
    `flex cursor-pointer items-start gap-3 border p-4 transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring ${selected ? "border-primary bg-accent" : "border-border bg-card hover:border-foreground/40"}`;

  return (
    <>
      <PageHero eyebrow="Demo tool" title="Estimate calculator">
        Four quick steps to a sample CAD price range. Figures are illustrative only — not a real quote.
      </PageHero>
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <ol className="grid grid-cols-4 gap-2" aria-label="Progress">
          {steps.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined}>
              <div className={`h-1.5 ${i <= step ? "bg-primary" : "bg-border"}`} />
              <span className={`mt-2 block text-xs font-bold uppercase tracking-wider ${i === step ? "text-foreground" : "text-muted-foreground"}`}>
                <span className="sm:hidden">{i + 1}</span><span className="hidden sm:inline">{i + 1}. {s}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <h2 ref={headingRef} tabIndex={-1} className="text-3xl font-extrabold uppercase outline-hidden">
            {steps[step]}
          </h2>

          {step === 0 && (
            <div className="mt-6 space-y-6">
              <fieldset>
                <legend className="font-bold">Sector</legend>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {(["residential", "commercial"] as const).map((s) => (
                    <label key={s} className={option(sector === s)}>
                      <input type="radio" name="sector" className="sr-only" checked={sector === s} onChange={() => { setSector(s); setTypeId(""); }} />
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
                      <input type="radio" name="type" className="mt-1 accent-primary" checked={typeId === t.id} onChange={() => { setTypeId(t.id); setError(""); }} />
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
            <div className="mt-6 space-y-6">
              <div>
                <label htmlFor="area" className="font-bold">Approximate area (sq ft)</label>
                <input
                  id="area" inputMode="numeric" value={area}
                  onChange={(e) => { setArea(e.target.value.replace(/[^\d]/g, "").slice(0, 6)); setError(""); }}
                  aria-invalid={!!error} aria-describedby="area-hint step-error"
                  className="mt-2 block w-full max-w-xs rounded-sm border border-input bg-card px-4 py-3 text-lg focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
                  placeholder="e.g. 250"
                />
                <p id="area-hint" className="mt-1 text-sm text-muted-foreground">Between {MIN_AREA} and {MAX_AREA.toLocaleString("en-CA")} sq ft.</p>
              </div>
              <fieldset>
                <legend className="font-bold">Finish level</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {finishLevels.map((f) => (
                    <label key={f.id} className={option(finish === f.id)}>
                      <input type="radio" name="finish" className="mt-1 accent-primary" checked={finish === f.id} onChange={() => setFinish(f.id)} />
                      <span><span className="block font-bold">{f.label}</span><span className="text-sm text-muted-foreground">{f.note}</span></span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {step === 2 && (
            <div className="mt-6 space-y-6">
              <fieldset>
                <legend className="font-bold">Optional extras</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {extras.map((x) => {
                    const on = chosen.includes(x.id);
                    return (
                      <label key={x.id} className={option(on)}>
                        <input type="checkbox" className="mt-1 accent-primary" checked={on} onChange={() => setChosen(on ? chosen.filter((c) => c !== x.id) : [...chosen, x.id])} />
                        <span><span className="block font-bold">{x.label}</span><span className="text-sm text-muted-foreground">+{formatCAD(x.price)} (sample)</span></span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <fieldset>
                <legend className="font-bold">Timeline</legend>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {timelines.map((t) => (
                    <label key={t.id} className={option(timeline === t.id)}>
                      <input type="radio" name="timeline" className="mt-1 accent-primary" checked={timeline === t.id} onChange={() => setTimeline(t.id)} />
                      <span className="font-bold">{t.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {step === 3 && result && (
            <div className="mt-6">
              <div className="blueprint-grid bg-ink p-8 text-ink-foreground" role="status">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Sample estimate · CAD, before tax</p>
                <p className="mt-3 font-display text-4xl font-black md:text-5xl" data-testid="estimate-range">
                  {formatCAD(result.low)} – {formatCAD(result.high)}
                </p>
                <p className="mt-3 text-ink-muted">
                  {typeLabel} · {Number(area).toLocaleString("en-CA")} sq ft · {finishLevels.find((f) => f.id === finish)?.label} finish · {timelines.find((t) => t.id === timeline)?.label} timeline
                </p>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                This is a demo calculation using fictional rates. It is not an offer, booking or binding quote, and nothing has been saved or sent.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/quote" search={{ type: typeId }} className="rounded-sm bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90">Continue to demo quote request</Link>
                <button type="button" onClick={reset} className="rounded-sm border border-border px-6 py-3 font-bold hover:bg-muted">Start over</button>
              </div>
            </div>
          )}

          <p id="step-error" role="alert" className="mt-4 min-h-6 font-semibold text-destructive">{error}</p>

          {step < 3 && (
            <div className="mt-4 flex justify-between gap-3 border-t border-border pt-6">
              <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className="rounded-sm border border-border px-6 py-3 font-bold hover:bg-muted disabled:opacity-40">Back</button>
              <button type="button" onClick={next} className="rounded-sm bg-ink px-6 py-3 font-bold text-ink-foreground hover:opacity-90">
                {step === 2 ? "See estimate" : "Next"}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
