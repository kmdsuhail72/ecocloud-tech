import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { advisorResultSchema, type AdvisorResult } from "./advisor.schema";

export const REQUEST_STATUSES = ["new", "contacted", "closed"] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export type TeamRequest = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  company: string;
  industry: string;
  companySize: string;
  hosting: string;
  goals: string;
  currentSetup: string;
  priorities: string[];
  status: RequestStatus;
  plan: AdvisorResult | null;
};

export type TeamRequestsResponse = { isAdmin: false } | { isAdmin: true; requests: TeamRequest[] };

export const listAdvisorRequests = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<TeamRequestsResponse> => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError) throw new Error("Could not check access");
    if (!isAdmin) return { isAdmin: false };

    const { data, error } = await context.supabase
      .from("advisor_requests")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) throw new Error("Could not load requests");

    return {
      isAdmin: true,
      requests: (data ?? []).map((r) => {
        const plan = advisorResultSchema.safeParse(r.plan);
        return {
          id: r.id,
          createdAt: r.created_at,
          name: r.name,
          email: r.email,
          company: r.company,
          industry: r.industry,
          companySize: r.company_size,
          hosting: r.hosting,
          goals: r.goals,
          currentSetup: r.current_setup,
          priorities: r.priorities,
          status: (REQUEST_STATUSES as readonly string[]).includes(r.status) ? (r.status as RequestStatus) : "new",
          plan: plan.success ? plan.data : null,
        };
      }),
    };
  });

export const updateRequestStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid(), status: z.enum(REQUEST_STATUSES) }).parse(d))
  .handler(async ({ data, context }) => {
    // RLS limits updates to admins; a non-admin update matches no rows.
    const { data: rows, error } = await context.supabase
      .from("advisor_requests")
      .update({ status: data.status })
      .eq("id", data.id)
      .select("id");
    if (error) throw new Error("Could not update status");
    if (!rows?.length) throw new Error("Not allowed");
    return { ok: true as const };
  });
