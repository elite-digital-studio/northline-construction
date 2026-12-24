import { useState } from "react";
import { finishes, hotspots, workshopImages } from "@/data/workshop";

/** Three structural markers on the finished photo, each with a close-up and practical notes. */
export function StructureExplorer() {
  const [active, setActive] = useState(0);
  const spot = hotspots[active] ?? hotspots[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
      <div>
        <div className="relative">
          <img src={workshopImages.built} alt="The finished workshop with three numbered markers on its structure" width={1600} height={900} loading="lazy" className="aspect-[16/9] w-full object-cover" />
          {hotspots.map((h, i) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={`Marker ${i + 1}: ${h.label}`}
              data-testid={`hotspot-${h.id}`}
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              className={`absolute inline-flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 font-display text-lg font-bold shadow-lg transition-transform motion-reduce:transition-none ${i === active ? "scale-110 border-ink bg-primary text-primary-foreground" : "border-primary bg-ink text-ink-foreground hover:scale-110"}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Structure details" className="mt-4 grid gap-2 sm:grid-cols-3">
          {hotspots.map((h, i) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`flex min-h-12 items-center gap-3 border-2 px-3 text-left font-bold transition-colors ${i === active ? "border-ink bg-ink text-ink-foreground" : "border-border bg-card hover:border-foreground"}`}
            >
              <span className={`inline-flex size-7 shrink-0 items-center justify-center font-display text-sm ${i === active ? "bg-primary text-primary-foreground" : "bg-muted"}`} aria-hidden="true">{i + 1}</span>
              {h.label}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        <div className="aspect-[4/3] overflow-hidden bg-ink">
          <img key={spot.id} src={spot.image} alt={spot.alt} width={1200} height={900} loading="lazy" data-testid="hotspot-detail" data-spot={spot.id} className="size-full object-cover" />
        </div>
        <h3 className="mt-5 text-2xl md:text-3xl" data-testid="hotspot-title">{spot.label}</h3>
        <p className="mt-3">{spot.copy}</p>
        <p className="mt-3 border-l-4 border-timber pl-3 text-sm font-semibold">{spot.care}</p>
      </div>
    </div>
  );
}

/** Cladding finish chooser: swaps the side-wall finish on the same building. */
export function FinishChooser() {
  const [active, setActive] = useState(0);
  const finish = finishes[active] ?? finishes[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-12">
      <div className="lg:order-2">
        <div className="relative aspect-[4/3] overflow-hidden bg-ink" data-testid="finish-preview" data-finish={finish.id}>
          {finishes.map((f, i) => (
            <img
              key={f.id}
              src={f.image}
              alt={i === active ? `The workshop's side wall in ${f.label.toLowerCase()}` : ""}
              aria-hidden={i !== active}
              width={1600}
              height={900}
              loading="lazy"
              className={`absolute inset-0 size-full object-cover object-left transition-opacity duration-500 motion-reduce:transition-none ${i === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <p className="absolute bottom-0 left-0 bg-ink px-3 py-2 text-sm font-bold text-ink-foreground" aria-live="polite">
            Wall finish: <span data-testid="finish-name">{finish.label}</span>
          </p>
        </div>
      </div>
      <div>
        <fieldset>
          <legend className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Choose a wall finish</legend>
          <div className="mt-3 grid gap-2">
            {finishes.map((f, i) => (
              <label key={f.id} className={`flex min-h-14 cursor-pointer items-center gap-4 border-2 px-3 py-2 font-bold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring ${i === active ? "border-ink bg-accent" : "border-border bg-card hover:border-foreground"}`}>
                <input type="radio" name="wall-finish" value={f.id} checked={i === active} onChange={() => setActive(i)} className="sr-only" />
                <span className={`size-9 shrink-0 border border-foreground/40 ${f.swatch}`} aria-hidden="true" />
                {f.label}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="mt-5 text-muted-foreground" data-testid="finish-copy">{finish.copy}</p>
      </div>
    </div>
  );
}

/** Both material-lab tools with their headings. `headingLevel` keeps the outline right on each page. */
export function MaterialLab({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="space-y-16">
      <div>
        <p className="eyebrow">Structure</p>
        <H className="mt-3 text-3xl md:text-4xl">What holds it up</H>
        <p className="mt-3 max-w-2xl text-muted-foreground">Tap a numbered marker on the photo, or use the buttons under it, to see each part up close.</p>
        <div className="mt-8"><StructureExplorer /></div>
      </div>
      <div className="border-t border-border pt-12">
        <p className="eyebrow">Finish</p>
        <H className="mt-3 text-3xl md:text-4xl">What it's wrapped in</H>
        <p className="mt-3 max-w-2xl text-muted-foreground">The frame stays the same. Pick a wall finish to see the same building in each one.</p>
        <div className="mt-8"><FinishChooser /></div>
      </div>
    </div>
  );
}
