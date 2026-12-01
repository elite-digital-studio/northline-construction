// Scripted missed-call text-back demo (/text-back). Pre-written messages only: no AI, no SMS.

export const CALLER_NUMBER = "(780) 555-0177";
export const MISSED_CALL_LINE = `Missed call from ${CALLER_NUMBER}`;
export const AUTO_TEXT =
  "Hi, this is Northline. Sorry we missed you, we're on a job site. What can we help with?";

export const questions = [
  {
    id: "project",
    label: "Project",
    prompt: AUTO_TEXT,
    options: ["Kitchen", "Bathroom", "Basement", "Addition", "Commercial space"],
  },
  {
    id: "timing",
    label: "Timing",
    prompt: "Thanks. When are you hoping to start?",
    options: ["ASAP", "1–3 months", "3–6 months", "Just planning"],
  },
  {
    id: "callback",
    label: "Call back",
    prompt: "And when's the best time to call you?",
    options: ["This afternoon", "Tomorrow morning", "Tomorrow afternoon"],
  },
] as const;

export type QuestionId = (typeof questions)[number]["id"];

export interface Conversation {
  started: boolean;
  answers: string[];
}

export interface ChatMessage {
  from: "system" | "business" | "visitor";
  text: string;
}

export const initialConversation: Conversation = { started: false, answers: [] };

export function simulateMissedCall(): Conversation {
  return { started: true, answers: [] };
}

export function isComplete(c: Conversation): boolean {
  return c.started && c.answers.length >= questions.length;
}

/** Quick-reply chips the visitor can tap right now. */
export function quickReplies(c: Conversation): readonly string[] {
  if (!c.started) return [];
  return questions[c.answers.length]?.options ?? [];
}

/** Records an answer. Anything that isn't one of the current chips is ignored. */
export function reply(c: Conversation, option: string): Conversation {
  if (!quickReplies(c).includes(option)) return c;
  return { started: true, answers: [...c.answers, option] };
}

export function finalMessage(callbackTime: string): string {
  return `Got it. A project lead will call you ${callbackTime.toLowerCase()}.`;
}

export function transcript(c: Conversation): ChatMessage[] {
  if (!c.started) return [];
  const messages: ChatMessage[] = [{ from: "system", text: MISSED_CALL_LINE }];
  questions.forEach((q, i) => {
    if (i > c.answers.length) return;
    messages.push({ from: "business", text: q.prompt });
    const answer = c.answers[i];
    if (answer !== undefined) messages.push({ from: "visitor", text: answer });
  });
  const callback = c.answers[questions.length - 1];
  if (callback !== undefined) messages.push({ from: "business", text: finalMessage(callback) });
  return messages;
}

/** What the owner sees: each field is null until the visitor answers it. */
export function leadSummary(c: Conversation): Record<QuestionId, string | null> {
  return {
    project: c.answers[0] ?? null,
    timing: c.answers[1] ?? null,
    callback: c.answers[2] ?? null,
  };
}
