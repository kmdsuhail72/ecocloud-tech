export type Appearance = "dark" | "bright";

export const APPEARANCE_KEY = "ecocloud-appearance";

export function resolveAppearance(value: string | null): Appearance {
  return value === "bright" ? "bright" : "dark";
}

export function nextAppearance(current: Appearance): Appearance {
  return current === "dark" ? "bright" : "dark";
}