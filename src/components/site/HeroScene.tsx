import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import type { Group } from "three";
import { createCloudGeometry, useScenePaletteAndMotion, type ScenePalette } from "./cloudSceneUtils";

function Sculpture({ palette, reducedMotion, onReady }: { palette: ScenePalette; reducedMotion: boolean; onReady: () => void }) {
  const group = useRef<Group>(null);
  const elapsed = useRef(0);
  const frames = useRef(0);
  const geometry = useMemo(() => createCloudGeometry(), []);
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
  const { palette, reducedMotion } = useScenePaletteAndMotion();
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
