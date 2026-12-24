import { formatCAD, formatRange, type Estimate } from "@/lib/estimate";

/** How an estimate range is worked out: base, factors, extras and rounding. */
export function EstimateBreakdown({ estimate: e, onDark = false }: { estimate: Estimate; onDark?: boolean }) {
  const muted = onDark ? "text-ink-muted" : "text-muted-foreground";
  const rows: [string, string][] = [
    [`Base rate, ${e.type.label.toLowerCase()}`, `${formatCAD(e.type.low)}–${formatCAD(e.type.high)} per sq ft`],
    [`× ${e.area.toLocaleString("en-CA")} sq ft`, formatRange({ low: e.baseLow, high: e.baseHigh })],
    [`× ${e.finish.label} finish`, `× ${e.finish.factor}`],
    [`× ${e.timeline.label} timeline`, `× ${e.timeline.factor}`],
    ...e.extras.map((x): [string, string] => [`+ ${x.label}`, formatCAD(x.price)]),
  ];
  return (
    <div>
      <dl className={`divide-y text-sm ${onDark ? "divide-ink-foreground/20" : "divide-border"}`} data-testid="estimate-breakdown">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-2.5">
            <dt className={muted}>{label}</dt>
            <dd className="text-right font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <p className={`mt-2 text-xs ${muted}`}>Each end of the range is rounded to the nearest $500.</p>
    </div>
  );
}

export const SAMPLE_PRICE_NOTE = "Fictional sample prices in CAD for this demo. Not a quote.";
