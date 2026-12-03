import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";

describe("Case study pages", () => {
  it("has six stories with unique page addresses", () => {
    expect(CASE_STUDIES).toHaveLength(6);
    expect(new Set(CASE_STUDIES.map((c) => c.slug)).size).toBe(6);
  });

  it("gives every story its own page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const cs of CASE_STUDIES) {
      expect(router.matchRoutes(`/case-studies/${cs.slug}`).at(-1)?.routeId).toBe("/case-studies/$slug");
    }
  });

  it("finds no story for an unknown address", () => {
    expect(getCaseStudy("does-not-exist")).toBeUndefined();
  });
});
