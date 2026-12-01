import { createFileRoute } from "@tanstack/react-router";
import { PhoneMissed, RotateCcw, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CtaButtons, primaryButton } from "@/components/site/cta-buttons";
import { PageHero, head } from "@/components/site/page-hero";
import { site } from "@/lib/site";
import {
  CALLER_NUMBER, initialConversation, isComplete, leadSummary, questions, quickReplies, reply, simulateMissedCall, transcript,
} from "@/lib/text-back";

export const Route = createFileRoute("/text-back")({
  head: () => head("Missed-Call Text-Back — Northline Construction", "See what happens when Northline misses your call: an instant text, three quick questions and a booked call-back."),
  component: TextBack,
});

const TYPING_MS = 1300;
const SEND_MS = 200;

function TextBack() {
  const [convo, setConvo] = useState(initialConversation);
  const [shown, setShown] = useState(0);
  const logRef = useRef<HTMLDivElement>(null);

  const messages = transcript(convo);
  const next = messages[shown];
  const typing = next?.from === "business";
  const caughtUp = shown >= messages.length;
  const chips = caughtUp ? quickReplies(convo) : [];
  const lead = leadSummary(convo);
  const complete = isComplete(convo);

  // Reveal one message at a time; Northline's texts wait behind a typing indicator.
  useEffect(() => {
    if (shown >= messages.length) return;
    const timer = setTimeout(() => setShown((n) => n + 1), typing ? TYPING_MS : SEND_MS);
    return () => clearTimeout(timer);
  }, [shown, messages.length, typing]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [shown, typing, chips.length]);

  const restart = () => {
    setConvo(initialConversation);
    setShown(0);
  };

  return (
    <>
      <PageHero eyebrow="Missed-call text-back" title="On a roof? Your customers still get an answer.">
        When a call goes unanswered, the caller gets a text within seconds and the lead lands with the owner. Try it below.
      </PageHero>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="eyebrow">Missed-call text-back powered by MissZero · demo</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-start">
          <div className="border-8 border-ink bg-card" data-testid="phone">
            <div className="flex items-center justify-between gap-3 bg-ink px-4 py-3 text-ink-foreground">
              <div>
                <p className="font-display text-lg font-bold uppercase tracking-wide">Northline</p>
                <p className="text-xs text-ink-muted">{site.phoneDisplay} · Text message</p>
              </div>
              <button type="button" onClick={restart} disabled={!convo.started} className="inline-flex min-h-11 items-center gap-2 border-2 border-ink-foreground px-3 text-sm font-bold disabled:opacity-40">
                <RotateCcw className="size-4" aria-hidden="true" /> Restart
              </button>
            </div>

            <div ref={logRef} role="log" aria-label="Text conversation" aria-live="polite" tabIndex={0} className="flex h-[26rem] flex-col gap-3 overflow-y-auto bg-background p-4">
              {!convo.started && (
                <p className="m-auto max-w-[16rem] text-center text-sm text-muted-foreground">
                  Tap “Simulate a missed call” to see what your caller would receive.
                </p>
              )}
              {messages.slice(0, shown).map((m, i) =>
                m.from === "system" ? (
                  <p key={i} className="mx-auto inline-flex items-center gap-2 bg-ink px-3 py-1.5 text-xs font-bold text-ink-foreground">
                    <PhoneMissed className="size-4 text-primary" aria-hidden="true" /> {m.text}
                  </p>
                ) : (
                  <p key={i} className={`max-w-[85%] px-4 py-2.5 ${m.from === "business" ? "self-start border border-border bg-card" : "self-end bg-primary font-semibold text-primary-foreground"}`}>
                    <span className="sr-only">{m.from === "business" ? "Northline: " : "You: "}</span>
                    {m.text}
                  </p>
                ),
              )}
              {typing && (
                <p className="flex items-center gap-1.5 self-start border border-border bg-card px-4 py-3.5" data-testid="typing">
                  <span className="sr-only">Northline is typing</span>
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="size-2 animate-pulse bg-muted-foreground motion-reduce:animate-none" style={{ animationDelay: `${d * 200}ms` }} aria-hidden="true" />
                  ))}
                </p>
              )}
            </div>

            <div className="min-h-28 border-t border-border bg-card p-3">
              {!convo.started ? (
                <button type="button" onClick={() => setConvo(simulateMissedCall())} className={`${primaryButton} w-full`}>
                  <PhoneMissed className="size-5" aria-hidden="true" /> Simulate a missed call
                </button>
              ) : chips.length > 0 ? (
                <div role="group" aria-label="Quick replies" className="flex flex-wrap gap-2">
                  {chips.map((c) => (
                    <button key={c} type="button" onClick={() => setConvo((v) => reply(v, c))} className="inline-flex min-h-11 items-center border-2 border-foreground px-4 text-sm font-bold hover:bg-foreground hover:text-background">
                      {c}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="py-2 text-center text-sm text-muted-foreground">
                  {complete && caughtUp ? "Conversation complete. Tap Restart to run it again." : "…"}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="border border-border border-t-8 border-t-primary bg-card p-6" data-testid="owner-panel">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl">Owner's view · new lead</h2>
                <span className={`px-2 py-1 text-xs font-bold uppercase tracking-wider ${complete ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                  {!convo.started ? "No lead yet" : complete ? "Ready to call" : "Collecting details"}
                </span>
              </div>
              <p className="mt-4 flex items-center gap-2 font-semibold">
                <UserRound className="size-5" aria-hidden="true" />
                {convo.started ? CALLER_NUMBER : "Waiting for a missed call"}
              </p>
              <dl className="mt-4 divide-y divide-border border-t border-border" aria-live="polite">
                {questions.map((q) => (
                  <div key={q.id} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 py-3">
                    <dt className="text-sm font-semibold text-muted-foreground">{q.label}</dt>
                    <dd className={lead[q.id] ? "font-bold" : "text-muted-foreground"} data-testid={`lead-${q.id}`}>{lead[q.id] ?? "—"}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="border-l-4 border-primary bg-muted p-5 text-sm">
              <p className="font-bold">How this demo works</p>
              <p className="mt-1 text-muted-foreground">Every message here is pre-written. No AI is involved and no text messages are sent.</p>
            </div>
            <div>
              <h2 className="text-2xl">Rather skip the phone tag?</h2>
              <div className="mt-4"><CtaButtons /></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
