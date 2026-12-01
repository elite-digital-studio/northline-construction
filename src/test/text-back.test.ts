import { describe, expect, it } from "vitest";
import {
  initialConversation, isComplete, leadSummary, quickReplies, reply, simulateMissedCall, transcript,
} from "@/lib/text-back";

describe("text-back conversation flow", () => {
  it("is empty until a missed call is simulated", () => {
    expect(transcript(initialConversation)).toEqual([]);
    expect(quickReplies(initialConversation)).toEqual([]);
    expect(reply(initialConversation, "Kitchen")).toBe(initialConversation);
  });

  it("starts with the missed-call line, then the auto-text", () => {
    const c = simulateMissedCall();
    expect(transcript(c)).toEqual([
      { from: "system", text: "Missed call from (780) 555-0177" },
      { from: "business", text: "Hi, this is Northline. Sorry we missed you, we're on a job site. What can we help with?" },
    ]);
    expect(quickReplies(c)).toContain("Kitchen");
    expect(leadSummary(c)).toEqual({ project: null, timing: null, callback: null });
  });

  it("asks project type, then timing, then best time to call, filling the lead as it goes", () => {
    let c = reply(simulateMissedCall(), "Basement");
    expect(leadSummary(c)).toEqual({ project: "Basement", timing: null, callback: null });
    expect(quickReplies(c)).toContain("1–3 months");
    c = reply(c, "1–3 months");
    expect(leadSummary(c)).toEqual({ project: "Basement", timing: "1–3 months", callback: null });
    expect(quickReplies(c)).toContain("Tomorrow morning");
    expect(isComplete(c)).toBe(false);
    c = reply(c, "Tomorrow morning");
    expect(isComplete(c)).toBe(true);
    expect(leadSummary(c)).toEqual({ project: "Basement", timing: "1–3 months", callback: "Tomorrow morning" });
    expect(transcript(c).at(-1)).toEqual({ from: "business", text: "Got it. A project lead will call you tomorrow morning." });
    expect(transcript(c).filter((m) => m.from === "visitor").map((m) => m.text)).toEqual(["Basement", "1–3 months", "Tomorrow morning"]);
  });

  it("ignores replies that are not one of the current chips, and any reply after the end", () => {
    const c = simulateMissedCall();
    expect(reply(c, "Tomorrow morning")).toBe(c);
    expect(reply(c, "Something typed")).toBe(c);
    const done = reply(reply(reply(c, "Kitchen"), "ASAP"), "This afternoon");
    expect(quickReplies(done)).toEqual([]);
    expect(reply(done, "Kitchen")).toBe(done);
  });
});
