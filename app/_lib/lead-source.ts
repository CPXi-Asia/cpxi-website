/**
 * "How did you hear about us?" on the contact form. Shared by the form and
 * /api/contact so the server only accepts these values. The value (never the
 * free-text detail) is also sent to GTM as `lead_source`, so AI-assistant
 * leads can be counted in GA4.
 */
export const LEAD_SOURCES = [
  { value: "google", label: "Google search" },
  { value: "ai-assistant", label: "AI assistant (ChatGPT, Gemini, Perplexity, etc.)" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "referral", label: "Referral or word of mouth" },
  { value: "event-award", label: "Event or award" },
  { value: "partner", label: "Platform partner (Google, Meta, TikTok, etc.)" },
  { value: "other", label: "Other" },
] as const;

export type LeadSource = (typeof LEAD_SOURCES)[number]["value"];

/** Sources where a short "which one?" detail is worth asking for. */
export const LEAD_SOURCES_WITH_DETAIL: ReadonlySet<string> = new Set(["ai-assistant", "referral", "other"]);

export const LEAD_SOURCE_DETAIL_MAX = 200;

export function isLeadSource(value: string): value is LeadSource {
  return LEAD_SOURCES.some((s) => s.value === value);
}

export function leadSourceLabel(value: string): string | null {
  return LEAD_SOURCES.find((s) => s.value === value)?.label ?? null;
}
