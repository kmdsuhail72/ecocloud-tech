import { useEffect, useState } from "react";
import { ExtrudeGeometry, Shape } from "three";

export type ScenePalette = {
  cloud: string;
  violet: string;
  accent: string;
};

/**
 * Builds the continuous beveled EcoCloud silhouette geometry used across 3D scenes.
 */
export function createCloudGeometry(): ExtrudeGeometry {
  const cloud = new Shape();
  cloud.moveTo(-1.25, -0.65);
  cloud.bezierCurveTo(-2.35, -0.65, -2.35, 0.75, -1.3, 0.77);
  cloud.bezierCurveTo(-1.25, 1.8, 0.32, 2.02, 0.7, 0.98);
  cloud.bezierCurveTo(1.32, 1.28, 1.95, 0.77, 1.88, 0.2);
  cloud.bezierCurveTo(2.6, -0.05, 2.2, -0.65, 1.65, -0.65);
  cloud.lineTo(-1.25, -0.65);

  const result = new ExtrudeGeometry(cloud, {
    depth: 0.5,
    bevelEnabled: true,
    bevelSegments: 8,
    steps: 1,
    bevelSize: 0.18,
    bevelThickness: 0.18,
    curveSegments: 48,
  });
  result.center();
  return result;
}

/**
 * Reads WebGL-compatible CSS palette tokens and tracks the user's reduced-motion preference.
 */
export function useScenePaletteAndMotion() {
  const [palette, setPalette] = useState<ScenePalette | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const tokens = getComputedStyle(document.documentElement);
    setPalette({
      cloud: tokens.getPropertyValue("--scene-cloud").trim(),
      violet: tokens.getPropertyValue("--scene-violet").trim(),
      accent: tokens.getPropertyValue("--scene-accent").trim(),
    });
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return { palette, reducedMotion };
}
