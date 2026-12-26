import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { PageHero, head } from "@/components/site/page-hero";
import { primaryButton } from "@/components/site/cta-buttons";
import { SAMPLE_PRICE_NOTE } from "@/components/site/estimate-breakdown";
import { getProject } from "@/data/projects";
import { estimateFromSearch, formatRange } from "@/lib/estimate";
import { quoteEstimate, validateQuoteSearch } from "@/lib/estimate-handoff";
import {
  allProjectTypes, CONFIRMATION, emptyQuote, MAX_DESCRIPTION, projectTypes, sectors, startForTimeline, startOptions, STEP_COUNT, stepOfField, validateStep,
  type QuoteErrors, type QuoteField, type QuoteFields,
} from "@/lib/quote";

export const Route = createFileRoute("/quote")({
  // Takes ?type=… on its own (older links) or a whole estimate carried from /brief.
  validateSearch: validateQuoteSearch,
  head: () => head("Request an Estimate — Northline Construction, Edmonton", "Tell us about your project in four short steps: project type, target timeline, a short description and a review."),
  component: Quote,
});

const steps = ["Project type", "Target timeline", "Description", "Review"] as const;
const outline = "inline-flex min-h-12 items-center justify-center border-2 border-foreground px-6 font-bold hover:bg-foreground hover:text-background";

function Quote() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const carried = estimateFromSearch(search);
  const reference = search.project ? getProject(search.project) : undefined;

  const [step, setStep] = useState(0);
  const [fields, setFields] = useState<QuoteFields>(() => {
    const match = allProjectTypes.find((t) => t.id === search.type);
    if (!match) return emptyQuote;
    return {
      sector: match.sector,
      typeId: match.id,
      start: carried ? startForTimeline[carried.timeline.id] : "",
      description: carried && reference ? `A project similar to ${reference.title}: ${reference.scope.join(", ").toLowerCase()}.` : "",
    };
  });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const estimate = quoteEstimate(search, fields);

  const set = (key: QuoteField, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const rest = { ...e };
      delete rest[key];
      return rest;
    });
  };

  const focusHeading = () => requestAnimationFrame(() => headingRef.current?.focus());
  const focusField = (field: string) =>
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[data-field="${field}"]`)?.focus());

  const goTo = (n: number) => {
    setErrors({});
    setStep(n);
    focusHeading();
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateStep(step, fields);
    const first = (Object.keys(found) as QuoteField[])[0];
    if (first) {
      const owner = stepOfField[first];
      if (owner !== step) setStep(owner);
      setErrors(found);
      focusField(first);
      return;
    }
    if (step < STEP_COUNT - 1) return goTo(step + 1);
    setErrors({});
    setDone(true);
    focusHeading();
  };

  const restart = () => {
    setFields(emptyQuote);
    setDone(false);
    goTo(0);
    void navigate({ to: "/quote", search: {}, replace: true, resetScroll: false });
  };

  const errorText = (k: QuoteField) =>
    errors[k] && <p id={`${k}-error`} role="alert" className="mt-2 text-sm font-semibold text-destructive">{errors[k]}</p>;
  const aria = (k: QuoteField) => ({
    "data-field": k,
    "aria-invalid": !!errors[k],
    ...(errors[k] ? { "aria-describedby": `${k}-error` } : {}),
  });
  const option = (selected: boolean) =>
    `flex min-h-12 cursor-pointer items-center gap-3 border-2 px-4 py-3 font-semibold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring ${selected ? "border-ink bg-accent" : "border-border bg-card hover:border-foreground"}`;

  const radios = (key: "sector" | "typeId" | "start", legend: string, items: readonly { id: string; label: string }[], cols: string) => (
    <fieldset>
      <legend className="font-bold">{legend}</legend>
      <div className={`mt-3 grid gap-3 ${cols}`}>
        {items.map((item, i) => (
          <label key={item.id} className={option(fields[key] === item.id)}>
            <input
              type="radio" name={key} value={item.id} className="size-5 shrink-0 accent-ink"
              checked={fields[key] === item.id}
              onChange={() => {
                set(key, item.id);
                if (key === "sector" && fields.sector !== item.id) setFields((f) => ({ ...f, typeId: "" }));
              }}
              {...(i === 0 ? aria(key) : {})}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </div>
      {errorText(key)}
    </fieldset>
  );
  const sector = fields.sector === "residential" || fields.sector === "commercial" ? fields.sector : null;
  const typeLabel = allProjectTypes.find((t) => t.id === fields.typeId)?.label ?? "Not chosen";
  const sectorLabel = sectors.find((s) => s.id === fields.sector)?.label ?? "Not chosen";

  const summary: { label: string; value: string; step: number }[] = [
    { label: "Project type", value: `${sectorLabel} · ${typeLabel}`, step: 0 },
    { label: "Target timeline", value: fields.start || "Not chosen", step: 1 },
    { label: "Description", value: fields.description.trim() || "Not written", step: 2 },
  ];
  const estimateLine = estimate && `${estimate.area.toLocaleString("en-CA")} sq ft · ${estimate.finish.label} finish · ${estimate.timeline.label} timeline · ${estimate.extras.map((x) => x.label).join(", ") || "No extras"} · ${formatRange(estimate)}`;

  return (
    <>
      <PageHero eyebrow="Project inquiry" title="Request an estimate">
        Four short steps: what you're building, when, and a few words about it. No contact details needed.
      </PageHero>
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {carried && !done && (
          <aside aria-label="Calculator details" className="mb-8 border-l-4 border-primary bg-card p-4 sm:p-5" data-testid="carried-estimate">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">From your estimate{reference ? `, based on ${reference.title}` : ""}</p>
            <h2 className="mt-2 text-2xl">Review your calculator details</h2>
            <p className="mt-2 text-sm text-muted-foreground">Your project type is filled in below. Size, finish, extras and calculator timeline are carried forward; the range updates if you change the project type.</p>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <div><dt className="font-bold">Project type</dt><dd>{estimate?.type.label ?? "Choose a project type below"}</dd></div>
              <div><dt className="font-bold">Size</dt><dd>{carried.area.toLocaleString("en-CA")} sq ft</dd></div>
              <div><dt className="font-bold">Finish</dt><dd>{carried.finish.label}</dd></div>
              <div><dt className="font-bold">Calculator timeline</dt><dd>{carried.timeline.label}</dd></div>
              <div className="sm:col-span-2"><dt className="font-bold">Extras</dt><dd>{carried.extras.map((x) => x.label).join(", ") || "None"}</dd></div>
              <div className="sm:col-span-2"><dt className="font-bold">Sample estimate · CAD, before tax</dt><dd data-testid="quote-estimate-range" aria-live="polite" className="mt-1 text-2xl font-bold">{estimate ? formatRange(estimate) : "Choose a project type below to update the range."}</dd></div>
            </dl>
            <p className="mt-4 text-sm text-muted-foreground">The target start below is prefilled from your calculator timeline; change it if needed.</p>
            <p className="mt-1 text-sm text-muted-foreground">{SAMPLE_PRICE_NOTE}</p>
            <Link to="/brief" search={search} className="mt-1 inline-flex min-h-11 items-center text-sm font-bold underline decoration-primary decoration-2 underline-offset-4">Back to the project brief</Link>
          </aside>
        )}

        {done ? (
          <div className="border-t-8 border-primary bg-card p-6 sm:p-8" role="status">
            <CheckCircle2 className="size-12" aria-hidden="true" />
            <h2 ref={headingRef} tabIndex={-1} className="mt-4 font-sans text-2xl normal-case leading-snug tracking-normal outline-hidden" data-testid="quote-confirmation">
              {CONFIRMATION}
            </h2>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {summary.map((row) => (
                <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-sm text-muted-foreground">{row.label}</dt>
                  <dd className="break-words font-semibold">{row.value}</dd>
                </div>
              ))}
              {estimateLine && (
                <div className="grid gap-1 py-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-sm text-muted-foreground">Estimate</dt>
                  <dd className="font-semibold">{estimateLine}</dd>
                </div>
              )}
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button type="button" onClick={restart} className={primaryButton}>Start another inquiry</button>
              <Link to="/projects" className={outline}>View our work</Link>
            </div>
          </div>
        ) : (
          <form ref={formRef} onSubmit={onSubmit} noValidate>
            <div role="progressbar" aria-label="Inquiry progress" aria-valuemin={1} aria-valuemax={STEP_COUNT} aria-valuenow={step + 1} aria-valuetext={`Step ${step + 1} of ${STEP_COUNT}: ${steps[step]}`} className="h-3 bg-border">
              <div className="h-full bg-primary transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${((step + 1) / STEP_COUNT) * 100}%` }} />
            </div>
            <ol className="mt-3 grid grid-cols-4 gap-2 text-xs font-bold uppercase tracking-wider">
              {steps.map((s, i) => (
                <li key={s} className={i === step ? "text-foreground" : "text-muted-foreground"} aria-current={i === step ? "step" : undefined}>
                  {i + 1}<span className="hidden sm:inline">. {s}</span>
                </li>
              ))}
            </ol>

            <p className="mt-8 text-sm font-semibold text-muted-foreground">Step {step + 1} of {STEP_COUNT}</p>
            <h2 ref={headingRef} tabIndex={-1} className="mt-1 text-3xl outline-hidden" data-testid="quote-step">{steps[step]}</h2>

            <div className="mt-6 space-y-8">
              {step === 0 && (
                <>
                  {radios("sector", "Is this residential or commercial?", sectors, "min-[360px]:grid-cols-2")}
                  {sector && radios("typeId", "What kind of project?", projectTypes[sector], "sm:grid-cols-2")}
                </>
              )}

              {step === 1 && radios("start", "When would you like to start?", startOptions.map((v) => ({ id: v, label: v })), "grid-cols-2 sm:grid-cols-4")}

              {step === 2 && (
                <div>
                  <label htmlFor="description" className="font-bold">Describe the project</label>
                  <textarea id="description" name="description" rows={6} maxLength={MAX_DESCRIPTION} value={fields.description} onChange={(e) => set("description", e.target.value)} placeholder="What's there now, what you'd like built or changed, and anything we should know." className={`mt-2 block min-h-12 w-full border-2 bg-card px-4 py-3 ${errors.description ? "border-destructive" : "border-input"}`} {...aria("description")} />
                  <div className="flex justify-between gap-4">
                    <div>{errorText("description")}</div>
                    <span className="mt-2 shrink-0 text-xs text-muted-foreground">{fields.description.length}/{MAX_DESCRIPTION}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Please leave out names, phone numbers and addresses.</p>
                </div>
              )}

              {step === 3 && (
                <dl className="divide-y divide-border border-y border-border" data-testid="quote-review">
                  {summary.map((row) => (
                    <div key={row.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-1 py-3">
                      <dt className="text-sm text-muted-foreground">{row.label}</dt>
                      <button type="button" onClick={() => goTo(row.step)} aria-label={`Edit ${row.label.toLowerCase()}`} className="row-span-2 inline-flex min-h-11 items-center px-2 text-sm font-bold underline decoration-primary decoration-2 underline-offset-4">Edit</button>
                      <dd className="break-words font-semibold">{row.value}</dd>
                    </div>
                  ))}
                  {estimateLine && (
                    <div className="py-3">
                      <dt className="text-sm text-muted-foreground">Estimate</dt>
                      <dd className="font-semibold">{estimateLine}</dd>
                    </div>
                  )}
                </dl>
              )}
            </div>

            <div className="mt-10 flex justify-between gap-3 border-t border-border pt-6">
              <button type="button" onClick={() => goTo(step - 1)} disabled={step === 0} className={`${outline} scroll-mb-24 md:scroll-mb-0 disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent`}>Back</button>
              <button type="submit" className={`${primaryButton} scroll-mb-24 md:scroll-mb-0`}>{step === STEP_COUNT - 1 ? "Complete inquiry" : "Next"}</button>
            </div>
          </form>
        )}
      </section>
    </>
  );
}
