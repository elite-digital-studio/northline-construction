import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import { PageHero, head } from "@/components/site/page-hero";
import { projectTypes } from "@/lib/estimate";

const allTypes = [...projectTypes.residential, ...projectTypes.commercial];

export const Route = createFileRoute("/quote")({
  validateSearch: (search: Record<string, unknown>): { type?: string } => {
    const t = search["type"];
    return typeof t === "string" && allTypes.some((x) => x.id === t) ? { type: t } : {};
  },
  head: () => head("Quote Request — Northline (Concept Demo)", "A demo quote request form for a fictional builder. Nothing is sent or stored."),
  component: Quote,
});

const regions = ["Atlantic Canada", "Quebec", "Ontario", "Prairies", "British Columbia", "Northern territories"];
const budgets = ["Under $50K", "$50K–$150K", "$150K–$500K", "$500K–$1M", "Over $1M"];
const starts = ["Within 3 months", "3–6 months", "6–12 months", "Just exploring"];

const schema = z.object({
  type: z.string().refine((v) => allTypes.some((t) => t.id === v), "Choose a project type."),
  region: z.string().refine((v) => regions.includes(v), "Choose a region."),
  budget: z.string().refine((v) => budgets.includes(v), "Choose a budget range."),
  start: z.string().refine((v) => starts.includes(v), "Choose a start window."),
  details: z.string().trim().min(20, "Describe the project in at least 20 characters.").max(1000, "Keep it under 1,000 characters."),
  ack: z.literal(true, "Please confirm you understand this is a demo."),
});
type Field = keyof z.infer<typeof schema>;

function Quote() {
  const { type: preset } = Route.useSearch();
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [done, setDone] = useState<{ ref: string; type: string } | null>(null);
  const [len, setLen] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      type: fd.get("type") ?? "", region: fd.get("region") ?? "", budget: fd.get("budget") ?? "",
      start: fd.get("start") ?? "", details: fd.get("details") ?? "", ack: fd.get("ack") === "on",
    });
    if (!parsed.success) {
      const errs: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as Field;
        errs[k] ??= issue.message;
      }
      setErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    const ref = `DEMO-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setDone({ ref, type: allTypes.find((t) => t.id === parsed.data.type)?.label ?? "" });
    requestAnimationFrame(() => doneRef.current?.focus());
  };

  const fieldCls = (k: Field) =>
    `mt-2 block w-full rounded-sm border bg-card px-4 py-3 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring ${errors[k] ? "border-destructive" : "border-input"}`;
  const err = (k: Field) => errors[k] && <p id={`${k}-error`} className="mt-1 text-sm font-semibold text-destructive">{errors[k]}</p>;
  const aria = (k: Field) => ({ "aria-invalid": !!errors[k], ...(errors[k] ? { "aria-describedby": `${k}-error` } : {}) });

  return (
    <>
      <PageHero eyebrow="Demo form" title="Request a quote">
        Try the quote flow. This demo does not ask for your name, email or phone, and nothing is sent or stored.
      </PageHero>
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {done ? (
          <div className="border-t-4 border-primary bg-muted p-8" role="status">
            <CheckCircle2 className="size-12 text-primary" aria-hidden="true" />
            <h2 ref={doneRef} tabIndex={-1} className="mt-4 text-3xl font-extrabold uppercase outline-hidden">Demo request received</h2>
            <p className="mt-3">Reference <strong>{done.ref}</strong> · {done.type}</p>
            <p className="mt-3 text-muted-foreground">
              This confirmation is simulated. No request was submitted to anyone, no booking was made and no data left your browser.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => { setDone(null); setLen(0); }} className="rounded-sm bg-ink px-6 py-3 font-bold text-ink-foreground hover:opacity-90">Submit another</button>
              <Link to="/projects" className="rounded-sm border border-border px-6 py-3 font-bold hover:bg-background">Browse projects</Link>
            </div>
          </div>
        ) : (
          <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="type" className="font-bold">Project type</label>
                <select id="type" name="type" defaultValue={preset ?? ""} className={fieldCls("type")} {...aria("type")}>
                  <option value="">Select…</option>
                  <optgroup label="Residential">{projectTypes.residential.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</optgroup>
                  <optgroup label="Commercial">{projectTypes.commercial.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</optgroup>
                </select>
                {err("type")}
              </div>
              <div>
                <label htmlFor="region" className="font-bold">Region</label>
                <select id="region" name="region" defaultValue="" className={fieldCls("region")} {...aria("region")}>
                  <option value="">Select…</option>
                  {regions.map((r) => <option key={r}>{r}</option>)}
                </select>
                {err("region")}
              </div>
              <div>
                <label htmlFor="budget" className="font-bold">Budget range (CAD)</label>
                <select id="budget" name="budget" defaultValue="" className={fieldCls("budget")} {...aria("budget")}>
                  <option value="">Select…</option>
                  {budgets.map((b) => <option key={b}>{b}</option>)}
                </select>
                {err("budget")}
              </div>
              <div>
                <label htmlFor="start" className="font-bold">Ideal start</label>
                <select id="start" name="start" defaultValue="" className={fieldCls("start")} {...aria("start")}>
                  <option value="">Select…</option>
                  {starts.map((s) => <option key={s}>{s}</option>)}
                </select>
                {err("start")}
              </div>
            </div>
            <div>
              <label htmlFor="details" className="font-bold">Project details</label>
              <textarea id="details" name="details" rows={5} maxLength={1000} onChange={(e) => setLen(e.target.value.length)} placeholder="Describe the work, e.g. size, current condition and goals. Please don't include personal details." className={fieldCls("details")} {...aria("details")} />
              <div className="mt-1 flex justify-between gap-4">
                <div>{err("details")}</div>
                <span className="shrink-0 text-xs text-muted-foreground">{len}/1000</span>
              </div>
            </div>
            <div>
              <label className="flex items-start gap-3">
                <input type="checkbox" name="ack" className="mt-1 size-4 accent-primary" {...aria("ack")} />
                <span>I understand this is a fictional demo and no real quote, booking or payment will result.</span>
              </label>
              {err("ack")}
            </div>
            <button type="submit" className="w-full rounded-sm bg-primary px-6 py-4 font-bold text-primary-foreground hover:opacity-90 sm:w-auto">Submit demo request</button>
          </form>
        )}
      </section>
    </>
  );
}
