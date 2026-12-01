import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ImagePlus, X } from "lucide-react";
import { useEffect, useRef, useState, type DragEvent, type FormEvent } from "react";
import { PageHero, head } from "@/components/site/page-hero";
import { primaryButton } from "@/components/site/cta-buttons";
import {
  allProjectTypes, budgetBands, callTimes, CONFIRMATION, emptyQuote, MAX_DESCRIPTION, MAX_PHOTOS, mergePhotos,
  projectTypes, sectors, startOptions, STEP_COUNT, validateStep,
  type QuoteErrors, type QuoteField, type QuoteFields,
} from "@/lib/quote";

export const Route = createFileRoute("/quote")({
  validateSearch: (search: Record<string, unknown>): { type?: string } => {
    const t = search["type"];
    return typeof t === "string" && allProjectTypes.some((x) => x.id === t) ? { type: t } : {};
  },
  head: () => head("Request an Estimate — Northline Construction, Edmonton", "Tell us about your project in four short steps: type, details, photos and how to reach you."),
  component: Quote,
});

const steps = ["Project type", "Details", "Photos", "Contact"] as const;

// Photos stay in the browser tab as preview thumbnails; they are never uploaded.
interface Photo { id: string; name: string; type: string; url: string }

function Quote() {
  const { type: preset } = Route.useSearch();
  const [step, setStep] = useState(0);
  const [fields, setFields] = useState<QuoteFields>(() => {
    const match = allProjectTypes.find((t) => t.id === preset);
    return match ? { ...emptyQuote, sector: match.sector, typeId: match.id } : emptyQuote;
  });
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoNote, setPhotoNote] = useState("");
  const [dragging, setDragging] = useState(false);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const photosRef = useRef<Photo[]>([]);
  photosRef.current = photos;

  useEffect(() => () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url)), []);

  const set = (key: keyof QuoteFields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const rest = { ...e };
      delete rest[key];
      return rest;
    });
  };

  const focusHeading = () => requestAnimationFrame(() => headingRef.current?.focus());

  const goTo = (n: number) => {
    setErrors({});
    setStep(n);
    focusHeading();
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateStep(step, fields, photos);
    const first = Object.keys(found)[0];
    if (first) {
      setErrors(found);
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus());
      return;
    }
    if (step < STEP_COUNT - 1) return goTo(step + 1);
    setErrors({});
    setDone(true);
    focusHeading();
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming: Photo[] = Array.from(list).map((file, i) => ({
      id: `${Date.now()}-${i}`, name: file.name, type: file.type, url: URL.createObjectURL(file),
    }));
    const merged = mergePhotos(photos, incoming);
    incoming.filter((p) => !merged.photos.includes(p)).forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos(merged.photos);
    setPhotoNote(merged.error);
    setErrors((e) => {
      const rest = { ...e };
      delete rest.photos;
      return rest;
    });
  };

  const removePhoto = (id: string) => {
    const target = photos.find((p) => p.id === id);
    if (target) URL.revokeObjectURL(target.url);
    setPhotos(photos.filter((p) => p.id !== id));
    setPhotoNote("");
  };

  const onDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const restart = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]);
    setPhotoNote("");
    setFields(emptyQuote);
    setDone(false);
    goTo(0);
  };

  const errorText = (k: QuoteField) =>
    errors[k] && <p id={`${k}-error`} className="mt-2 text-sm font-semibold text-destructive">{errors[k]}</p>;
  const aria = (k: QuoteField) => ({
    "data-field": k,
    "aria-invalid": !!errors[k],
    ...(errors[k] ? { "aria-describedby": `${k}-error` } : {}),
  });
  const inputCls = (k: QuoteField) =>
    `mt-2 block min-h-12 w-full border-2 bg-card px-4 py-3 ${errors[k] ? "border-destructive" : "border-input"}`;
  const option = (selected: boolean) =>
    `flex min-h-12 cursor-pointer items-center gap-3 border-2 px-4 py-3 font-semibold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring ${selected ? "border-ink bg-accent" : "border-border bg-card hover:border-foreground"}`;

  const radios = (key: "sector" | "typeId" | "budget" | "start" | "callTime", legend: string, items: readonly { id: string; label: string }[], cols: string) => (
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
                if (key === "sector") setFields((f) => ({ ...f, typeId: "" }));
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
  const asItems = (list: readonly string[]) => list.map((v) => ({ id: v, label: v }));
  const sector = fields.sector === "residential" || fields.sector === "commercial" ? fields.sector : null;

  return (
    <>
      <PageHero eyebrow="Estimates" title="Request an estimate">
        Four short steps. Tell us about the project and we'll call to book a site visit.
      </PageHero>
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {done ? (
          <div className="border-t-8 border-primary bg-card p-8" role="status">
            <CheckCircle2 className="size-12" aria-hidden="true" />
            <h2 ref={headingRef} tabIndex={-1} className="mt-4 font-sans text-2xl normal-case leading-snug tracking-normal outline-hidden" data-testid="quote-confirmation">
              {CONFIRMATION}
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className={primaryButton}>View our work</Link>
              <button type="button" onClick={restart} className="inline-flex min-h-12 items-center border-2 border-foreground px-6 font-bold hover:bg-foreground hover:text-background">Start another request</button>
            </div>
          </div>
        ) : (
          <form ref={formRef} onSubmit={onSubmit} noValidate>
            <div role="progressbar" aria-label="Estimate request progress" aria-valuemin={1} aria-valuemax={STEP_COUNT} aria-valuenow={step + 1} aria-valuetext={`Step ${step + 1} of ${STEP_COUNT}: ${steps[step]}`} className="h-3 bg-border">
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
            <h2 ref={headingRef} tabIndex={-1} className="mt-1 text-3xl outline-hidden">{steps[step]}</h2>

            <div className="mt-6 space-y-8">
              {step === 0 && (
                <>
                  {radios("sector", "Is this residential or commercial?", sectors, "grid-cols-2")}
                  {sector && radios("typeId", "What kind of project?", projectTypes[sector], "sm:grid-cols-2")}
                </>
              )}

              {step === 1 && (
                <>
                  <div>
                    <label htmlFor="size" className="font-bold">Rough size (sq ft)</label>
                    <input id="size" name="size" inputMode="numeric" autoComplete="off" value={fields.size} onChange={(e) => set("size", e.target.value.replace(/[^\d]/g, "").slice(0, 6))} placeholder="e.g. 250" className={`${inputCls("size")} max-w-xs`} {...aria("size")} />
                    <p className="mt-1 text-sm text-muted-foreground">A rough guess is fine. We measure at the site visit.</p>
                    {errorText("size")}
                  </div>
                  {radios("budget", "Budget band (CAD)", asItems(budgetBands), "grid-cols-2 sm:grid-cols-3")}
                  {radios("start", "Ideal start", asItems(startOptions), "grid-cols-2 sm:grid-cols-4")}
                </>
              )}

              {step === 2 && (
                <>
                  <div>
                    <p className="font-bold" id="photos-label">Photos of the space (optional, up to {MAX_PHOTOS})</p>
                    <label
                      htmlFor="photos"
                      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                      onDragLeave={() => setDragging(false)}
                      onDrop={onDrop}
                      className={`mt-3 flex min-h-36 cursor-pointer flex-col items-center justify-center gap-2 border-2 border-dashed p-6 text-center transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring ${dragging ? "border-ink bg-accent" : "border-input bg-card hover:border-foreground"}`}
                    >
                      <ImagePlus className="size-8" aria-hidden="true" />
                      <span className="font-semibold">Drag photos here or tap to add</span>
                      <span className="text-sm text-muted-foreground">Shown as thumbnails on this page only. Photos are never uploaded or stored.</span>
                      <input id="photos" type="file" accept="image/*" multiple className="sr-only" aria-labelledby="photos-label" disabled={photos.length >= MAX_PHOTOS} onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} {...aria("photos")} />
                    </label>
                    <p className="mt-2 text-sm font-semibold" aria-live="polite">
                      {photos.length} of {MAX_PHOTOS} added{photoNote ? `. ${photoNote}` : ""}
                    </p>
                    {errorText("photos")}
                    {photos.length > 0 && (
                      <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
                        {photos.map((p) => (
                          <li key={p.id} className="relative aspect-square border border-border bg-muted">
                            <img src={p.url} alt={p.name} className="size-full object-cover" />
                            <button type="button" onClick={() => removePhoto(p.id)} aria-label={`Remove ${p.name}`} className="absolute right-0 top-0 inline-flex size-11 items-center justify-center bg-ink text-ink-foreground hover:opacity-90">
                              <X className="size-5" aria-hidden="true" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div>
                    <label htmlFor="description" className="font-bold">Describe the project</label>
                    <textarea id="description" name="description" rows={5} maxLength={MAX_DESCRIPTION} value={fields.description} onChange={(e) => set("description", e.target.value)} placeholder="What's there now, what you'd like changed, and anything we should know." className={inputCls("description")} {...aria("description")} />
                    <div className="flex justify-between gap-4">
                      <div>{errorText("description")}</div>
                      <span className="mt-2 shrink-0 text-xs text-muted-foreground">{fields.description.length}/{MAX_DESCRIPTION}</span>
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="name" className="font-bold">Name</label>
                      <input id="name" name="name" autoComplete="name" maxLength={80} value={fields.name} onChange={(e) => set("name", e.target.value)} className={inputCls("name")} {...aria("name")} />
                      {errorText("name")}
                    </div>
                    <div>
                      <label htmlFor="phone" className="font-bold">Phone</label>
                      <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} value={fields.phone} onChange={(e) => set("phone", e.target.value)} placeholder="(780) 555-0100" className={inputCls("phone")} {...aria("phone")} />
                      {errorText("phone")}
                    </div>
                    <div>
                      <label htmlFor="email" className="font-bold">Email</label>
                      <input id="email" name="email" type="email" autoComplete="email" maxLength={254} value={fields.email} onChange={(e) => set("email", e.target.value)} className={inputCls("email")} {...aria("email")} />
                      {errorText("email")}
                    </div>
                  </div>
                  {radios("callTime", "Best time to call", asItems(callTimes), "grid-cols-2 sm:grid-cols-4")}
                </>
              )}
            </div>

            <div className="mt-10 flex justify-between gap-3 border-t border-border pt-6">
              <button type="button" onClick={() => goTo(step - 1)} disabled={step === 0} className="inline-flex min-h-12 items-center border-2 border-foreground px-6 font-bold hover:bg-foreground hover:text-background disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent">Back</button>
              <button type="submit" className={primaryButton}>{step === STEP_COUNT - 1 ? "Send request" : "Next"}</button>
            </div>
          </form>
        )}
      </section>
    </>
  );
}
