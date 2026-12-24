import { useId, useRef, useState, type PointerEvent } from "react";
import { MoveHorizontal } from "lucide-react";
import { workshopImages } from "@/data/workshop";

/** Blueprint-to-built comparison. Drag on the image (mouse or touch) or use the slider (keyboard). */
export function RevealCompare() {
  // Percentage of the width, from the left, still showing the blueprint.
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);
  const id = useId();

  const moveTo = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0) return;
    setPos(Math.round(Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100))));
  };

  return (
    <div>
      <div
        data-testid="reveal"
        className="relative aspect-[4/3] cursor-ew-resize touch-pan-y select-none overflow-hidden border border-ink-foreground/25 bg-ink sm:aspect-[16/9]"
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          moveTo(e);
        }}
        onPointerMove={(e) => { if (dragging.current) moveTo(e); }}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <img src={workshopImages.built} alt="The finished timber-and-steel workshop at sunset" width={1600} height={900} fetchPriority="high" draggable={false} className="absolute inset-0 size-full object-cover" />
        <img src={workshopImages.blueprint} alt="Blueprint drawing of the same workshop" width={1600} height={900} draggable={false} data-testid="reveal-blueprint" className="absolute inset-0 size-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <span className="pointer-events-none absolute left-3 top-3 bg-ink px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-ink-foreground">Plan</span>
        <span className="pointer-events-none absolute right-3 top-3 bg-primary px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">Built</span>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-primary" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 inline-flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-primary text-primary-foreground shadow-lg">
            <MoveHorizontal className="size-6" />
          </span>
        </div>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        step={1}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-valuetext={`${pos}% blueprint, ${100 - pos}% finished building`}
        className="mt-3 block h-11 w-full cursor-ew-resize accent-primary"
      />
      <label htmlFor={id} className="block text-sm text-ink-muted">Drag across the image or move the slider to go from plan to built.</label>
    </div>
  );
}
