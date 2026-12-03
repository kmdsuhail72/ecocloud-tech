import { z } from "zod";

export const CURRENT_SETUPS = [
  "On-premises servers",
  "Already on AWS",
  "Microsoft Azure",
  "Google Cloud",
  "Hybrid / multi-cloud",
  "Starting from scratch",
] as const;

export const COMPANY_SIZES = ["1–10", "11–50", "51–200", "201–1000", "1000+"] as const;

export const PRIORITIES = [
  "Lower costs",
  "Security & compliance",
  "Faster releases",
  "Scalability",
  "Reliability",
  "Sustainability",
] as const;

export const GOALS_MIN = 20;
export const SETUP_MIN = 10;
export const TEXT_MAX = 2000;

export const advisorInputSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  company: z.string().trim().max(120).default(""),
  industry: z.string().trim().min(2, "Tell us your industry").max(80),
  companySize: z.enum(COMPANY_SIZES),
  hosting: z.enum(CURRENT_SETUPS),
  goals: z
    .string()
    .trim()
    .min(GOALS_MIN, `Please describe your goals in at least ${GOALS_MIN} characters`)
    .max(TEXT_MAX),
  currentSetup: z
    .string()
    .trim()
    .min(SETUP_MIN, `Please describe your setup in at least ${SETUP_MIN} characters`)
    .max(TEXT_MAX),
  priorities: z.array(z.enum(PRIORITIES)).max(PRIORITIES.length).default([]),
});

export type AdvisorInput = z.infer<typeof advisorInputSchema>;

export const advisorResultSchema = z.object({
  summary: z.string(),
  recommendations: z
    .array(
      z.object({
        service: z.string(),
        category: z.string(),
        why: z.string(),
        impact: z.enum(["High", "Medium", "Low"]),
      }),
    )
    .min(1),
  checklist: z.array(z.object({ item: z.string(), detail: z.string() })).min(1),
  quickWins: z.array(z.string()),
  timeline: z.string(),
});

export type AdvisorResult = z.infer<typeof advisorResultSchema>;

export type AdvisorResponse = { ok: true; result: AdvisorResult } | { ok: false; error: string };

/** JSON schema sent to the model (strict structured output). Mirrors advisorResultSchema. */
export const advisorJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: ["summary", "recommendations", "checklist", "quickWins", "timeline"],
  properties: {
    summary: { type: "string", description: "2-3 sentence tailored assessment of the client's situation." },
    recommendations: {
      type: "array",
      description: "4-6 specific AWS services, most impactful first.",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["service", "category", "why", "impact"],
        properties: {
          service: { type: "string", description: "Official AWS service name, e.g. Amazon RDS." },
          category: { type: "string", description: "Short category, e.g. Database, Security, Compute." },
          why: { type: "string", description: "1-2 sentences tied to the client's goals and setup." },
          impact: { type: "string", enum: ["High", "Medium", "Low"] },
        },
      },
    },
    checklist: {
      type: "array",
      description: "6-8 items the client should prepare before the consultation call.",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["item", "detail"],
        properties: {
          item: { type: "string" },
          detail: { type: "string", description: "One sentence on what to gather and why." },
        },
      },
    },
    quickWins: { type: "array", description: "2-3 short quick wins achievable in 30 days.", items: { type: "string" } },
    timeline: { type: "string", description: "One sentence estimated phased timeline." },
  },
} as const;
