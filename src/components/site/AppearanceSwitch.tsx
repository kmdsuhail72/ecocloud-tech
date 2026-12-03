import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APPEARANCE_KEY, nextAppearance, resolveAppearance, type Appearance } from "@/lib/appearance";

function applyAppearance(appearance: Appearance) {
  document.documentElement.dataset['theme'] = appearance;
  document.documentElement.classList.toggle("dark", appearance === "dark");
}

export function AppearanceSwitch() {
  const [appearance, setAppearance] = useState<Appearance>("dark");

  useEffect(() => {
    let saved: Appearance = "dark";
    try {
      saved = resolveAppearance(localStorage.getItem(APPEARANCE_KEY));
    } catch {
      // Appearance remains usable when browser storage is unavailable.
    }
    setAppearance(saved);
    applyAppearance(saved);
  }, []);

  const label = appearance === "dark" ? "Switch to bright mode" : "Switch to dark mode";
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 z-[60] h-12 w-12 rounded-full border-border bg-card text-heading shadow-float"
      onClick={() => {
        const next = nextAppearance(appearance);
        setAppearance(next);
        applyAppearance(next);
        try {
          localStorage.setItem(APPEARANCE_KEY, next);
        } catch {
          // Still switch modes if the browser cannot save the preference.
        }
      }}
    >
      {appearance === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </Button>
  );
}