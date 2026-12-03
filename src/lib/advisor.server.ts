import {
  GatewayError,
  PaymentRequiredError,
  RateLimitError,
  generateResponse,
} from "@lovable.dev/ai-gateway";
import { createClient } from "@supabase/supabase-js";
import type { Database, Json } from "@/integrations/supabase/types";
import {
  advisorJsonSchema,
  advisorResultSchema,
  type AdvisorInput,
  type AdvisorResponse,
  type AdvisorResult,
} from "./advisor.schema";

const INSTRUCTIONS = `You are a senior AWS Solutions Architect at EcoCloud Tech, an AWS Select Tier Services Partner focused on secure, cost-efficient and sustainable cloud.
Given a prospective client's business goals and current setup, recommend specific AWS services and a pre-consultation checklist.
Rules:
- Recommend real, current AWS services by their official names. Tie every recommendation to something the client said.
- Weigh the client's stated priorities. Mention sustainability benefits (e.g. Graviton, right-sizing, managed/serverless) where relevant.
- Keep language plain and business-friendly; avoid jargon dumps. No prices or guarantees.
- The checklist is what the client should gather before talking to an EcoCloud Tech expert (e.g. current bills, architecture diagrams, compliance needs).`;

function buildPrompt(i: AdvisorInput) {
  return [
    `Company: ${i.company || "Not specified"}`,
    `Industry: ${i.industry}`,
    `Company size: ${i.companySize} employees`,
    `Current hosting: ${i.hosting}`,
    `Priorities: ${i.priorities.length ? i.priorities.join(", ") : "Not specified"}`,
    `Business goals:\n${i.goals}`,
    `Current cloud / IT setup:\n${i.currentSetup}`,
  ].join("\n\n");
}

export async function runAdvisor(input: AdvisorInput): Promise<AdvisorResponse> {
  try {
    const response = await generateResponse({
      model: "openai/gpt-6-astra",
      instructions: INSTRUCTIONS,
      input: [{ role: "user", content: buildPrompt(input) }],
      reasoning: { effort: "low" },
      text: {
        format: { type: "json_schema", name: "cloud_plan", strict: true, schema: advisorJsonSchema },
      },
    });

    let text = "";
    for (const item of response.output ?? []) {
      if (item.type !== "message") continue;
      for (const part of item.content) {
        if (part.type === "refusal") return { ok: false, error: "We couldn't generate a plan for that request. Please rephrase and try again." };
        if (part.type === "output_text") text += part.text;
      }
    }

    const parsed = advisorResultSchema.safeParse(JSON.parse(text || "null"));
    if (!parsed.success) {
      console.error("Advisor: unexpected model output", parsed.error.issues);
      return { ok: false, error: "The plan came back incomplete. Please try again." };
    }
    await saveRequest(input, parsed.data);
    return { ok: true, result: parsed.data };
  } catch (err) {
    if (err instanceof RateLimitError) {
      return { ok: false, error: "Our advisor is busy right now. Please wait a minute and try again." };
    }
    if (err instanceof PaymentRequiredError) {
      console.error("Advisor: AI credits exhausted", err.ids);
      return { ok: false, error: "The advisor is temporarily unavailable. Please contact us directly." };
    }
    if (err instanceof GatewayError) {
      console.error("Advisor gateway error", err.code, err.httpStatus, err.ids);
      return { ok: false, error: "Something went wrong generating your plan. Please try again." };
    }
    console.error("Advisor failure", err);
    return { ok: false, error: "Something went wrong generating your plan. Please try again." };
  }
}

/** Stores the request for team follow-up. Uses the public key: RLS only allows inserting new rows. */
async function saveRequest(input: AdvisorInput, plan: AdvisorResult) {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) {
    console.error("Advisor: backend env missing, request not saved");
    return;
  }
  const db = createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (reqInput, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(reqInput, { ...init, headers: h });
      },
    },
  });
  const { error } = await db.from("advisor_requests").insert({
    name: input.name,
    email: input.email,
    company: input.company,
    industry: input.industry,
    company_size: input.companySize,
    hosting: input.hosting,
    goals: input.goals,
    current_setup: input.currentSetup,
    priorities: input.priorities,
    plan: plan as unknown as Json,
  });
  if (error) console.error("Advisor: failed to save request", error.message);
}
