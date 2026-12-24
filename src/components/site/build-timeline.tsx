import { useState } from "react";
import { buildPhases } from "@/data/workshop";

/** Four build phases of the workshop. Choosing a phase swaps the photo and the design note. */
export function BuildTimeline() {
  const [active, setActive] = useState(0);
  const phase = buildPhases[active] ?? buildPhases[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-ink sm:aspect-[16/9]" data-testid="phase-photo" data-phase={phase.id}>
          {buildPhases.map((p, i) => (
            <img
              key={p.id}
              src={p.image}
              alt={i === active ? p.alt : ""}
              aria-hidden={i !== active}
              width={1600}
              height={900}
              loading="lazy"
              className={`absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${i === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <span className="absolute left-3 top-3 bg-ink px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-ink-foreground">
            Phase {active + 1} of {buildPhases.length}
          </span>
        </div>
        <div role="group" aria-label="Build phase" className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {buildPhases.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`flex min-h-14 items-center gap-3 border-2 px-3 text-left font-display text-base font-bold uppercase tracking-wide transition-colors ${i === active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-foreground"}`}
            >
              <span className="text-sm opacity-70" aria-hidden="true">0{i + 1}</span>
              {p.title}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="border-l-4 border-primary pl-5 sm:pl-6">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Phase {active + 1}</p>
        <h3 className="mt-2 text-3xl md:text-4xl" data-testid="phase-title">{phase.title}</h3>
        <p className="mt-4 text-lg">{phase.what}</p>
        <p className="mt-6 text-xs font-bold uppercase tracking-widest text-muted-foreground">The design decision</p>
        <p className="mt-2 text-muted-foreground" data-testid="phase-decision">{phase.decision}</p>
      </div>
    </div>
  );
}
