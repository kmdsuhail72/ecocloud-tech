import { describe, expect, it } from "vitest";
import { advisorInputSchema } from "@/lib/advisor.schema";

const valid = {
  name: "Ananya Sharma",
  email: "ananya@retailnext.in",
  company: "RetailNext",
  industry: "Retail",
  companySize: "11–50",
  hosting: "On-premises servers",
  goals: "Expand to two new cities and cut IT costs by 20%.",
  currentSetup: "Two on-prem servers running ERP and MySQL.",
  priorities: ["Lower costs"],
};

describe("advisor input rules", () => {
  it("accepts a complete request", () => {
    expect(advisorInputSchema.safeParse(valid).success).toBe(true);
  });

  it("requires a valid email so the team can follow up", () => {
    expect(advisorInputSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects goals shorter than 20 characters", () => {
    expect(advisorInputSchema.safeParse({ ...valid, goals: "Grow faster" }).success).toBe(false);
  });

  it("rejects an unknown hosting option", () => {
    expect(advisorInputSchema.safeParse({ ...valid, hosting: "Mainframe" }).success).toBe(false);
  });
});
