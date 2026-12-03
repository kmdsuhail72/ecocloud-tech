import { createServerFn } from "@tanstack/react-start";
import { advisorInputSchema, type AdvisorResponse } from "./advisor.schema";

export const generateCloudPlan = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => advisorInputSchema.parse(data))
  .handler(async ({ data }): Promise<AdvisorResponse> => {
    const { runAdvisor } = await import("./advisor.server");
    return runAdvisor(data);
  });
