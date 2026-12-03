import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import { ExtrudeGeometry, Shape, type Group } from "three";

type Palette = { cloud: string; violet: string; accent: string };

function Sculpture({ palette, reducedMotion, onReady }: { palette: Palette; reducedMotion: boolean; onReady: () => void }) {
  const group = useRef<Group>(null);
  const elapsed = useRef(0);
  const frames = useRef(0);
  const geometry = useMemo(() => {
    // A single continuous cloud silhouette, not intersecting sphere stand-ins.
    const cloud = new Shape();
    cloud.moveTo(-1.25, -0.65);
    cloud.bezierCurveTo(-2.35, -0.65, -2.35, 0.75, -1.3, 0.77);
    cloud.bezierCurveTo(-1.25, 1.8, 0.32, 2.02, 0.7, 0.98);
    cloud.bezierCurveTo(1.32, 1.28, 1.95, 0.77, 1.88, 0.2);
    cloud.bezierCurveTo(2.6, -0.05, 2.2, -0.65, 1.65, -0.65);
    cloud.lineTo(-1.25, -0.65);
    const result = new ExtrudeGeometry(cloud, {
      depth: 0.5, bevelEnabled: true, bevelSegments: 8,
      steps: 1, bevelSize: 0.18, bevelThickness: 0.18, curveSegments: 48,
    });
    result.center();
    return result;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame((state, delta) => {
    frames.current += 1;
    if (frames.current === 3) onReady();
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    if (reducedMotion) return;
    elapsed.current += dt;
    g.position.y = 0.6 + Math.sin(elapsed.current * 0.7) * 0.1;
    g.rotation.y += (-0.24 + state.pointer.x * 0.24 + Math.sin(elapsed.current * 0.3) * 0.08 - g.rotation.y) * (1 - Math.exp(-3 * dt));
    g.rotation.x += (state.pointer.y * 0.12 - g.rotation.x) * (1 - Math.exp(-3 * dt));
  });
  return (
    <group ref={group} position={[0, 0.6, 0]} rotation={[0, -0.24, -0.04]}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial color={palette.cloud} metalness={0.25} roughness={0.16} transmission={0.18} thickness={0.9} ior={1.45} clearcoat={1} iridescence={0.35} />
      </mesh>
      <mesh position={[0, -1.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.95, 0.014, 8, 100]} />
        <meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={0.5} metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const [palette, setPalette] = useState<Palette | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const tokens = getComputedStyle(document.documentElement);
    setPalette({ cloud: tokens.getPropertyValue("--scene-cloud").trim(), violet: tokens.getPropertyValue("--scene-violet").trim(), accent: tokens.getPropertyValue("--scene-accent").trim() });
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <div ref={wrapper} className="h-full w-full">
      {palette && <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7.5], fov: 42 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 5, 3]} intensity={2} color={palette.cloud} />
        <pointLight position={[-4, 1, 2]} intensity={30} color={palette.violet} />
        <pointLight position={[3, -2, 3]} intensity={22} color={palette.accent} />
        <Sculpture palette={palette} reducedMotion={reducedMotion} onReady={() => wrapper.current?.setAttribute("data-scene-ready", "true")} />
        <Environment resolution={256}>
          <Lightformer intensity={2.5} position={[0, 5, -2]} scale={[10, 10, 1]} />
          <Lightformer intensity={2} color={palette.violet} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
          <Lightformer intensity={2} color={palette.accent} position={[5, -1, -1]} rotation-y={-Math.PI / 2} scale={[20, 1, 1]} />
        </Environment>
      </Canvas>}
    </div>
  );
}
