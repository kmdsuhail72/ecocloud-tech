import { describe, expect, it } from "vitest";
import { nextAppearance, resolveAppearance } from "@/lib/appearance";

describe("Website appearance", () => {
  it("restores a saved bright preference", () => {
    expect(resolveAppearance("bright")).toBe("bright");
  });
  it("defaults to the existing dark theme", () => {
    expect(resolveAppearance(null)).toBe("dark");
    expect(resolveAppearance("invalid")).toBe("dark");
  });
  it("switches between dark and bright modes", () => {
    expect(nextAppearance("dark")).toBe("bright");
    expect(nextAppearance("bright")).toBe("dark");
  });
});