import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import { AdditiveBlending, BufferAttribute, BufferGeometry, DoubleSide, type Group, type Mesh } from "three";
import { createCloudGeometry, useScenePaletteAndMotion, type ScenePalette } from "./cloudSceneUtils";

const SERVICE_NODE_COUNT = 6;
const PARTICLE_COUNT = 64;

function HolographicAwsCluster({
  palette,
  reducedMotion,
  onReady,
}: {
  palette: ScenePalette;
  reducedMotion: boolean;
  onReady: () => void;
}) {
  const cloudGroup = useRef<Group>(null);
  const orbitGroup = useRef<Group>(null);
  const scanRing = useRef<Mesh>(null);
  const particleRef = useRef<BufferGeometry>(null);
  const elapsed = useRef(0);
  const frames = useRef(0);

  const cloudGeometry = useMemo(() => createCloudGeometry(), []);
  useEffect(() => () => cloudGeometry.dispose(), [cloudGeometry]);

  const initialParticles = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2 * 3.7;
      const radius = 0.55 + ((i * 17) % 100) / 70;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = -1.45 + ((i * 29) % 100) / 34;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return positions;
  }, []);

  useEffect(() => {
    const geom = particleRef.current;
    if (!geom) return;
    geom.setAttribute("position", new BufferAttribute(initialParticles.slice(), 3));
  }, [initialParticles]);

  const serviceNodes = useMemo(
    () =>
      Array.from({ length: SERVICE_NODE_COUNT }, (_, i) => {
        const angle = (i / SERVICE_NODE_COUNT) * Math.PI * 2;
        const radius = 2.35;
        return {
          position: [Math.cos(angle) * radius, Math.sin(angle * 2) * 0.38, Math.sin(angle) * radius] as [number, number, number],
          isAccent: i % 2 === 0,
        };
      }),
    [],
  );

  useFrame((state, delta) => {
    frames.current += 1;
    if (frames.current === 3) onReady();

    const dt = Math.min(delta, 0.05);
    if (reducedMotion) return;
    elapsed.current += dt;

    const cg = cloudGroup.current;
    if (cg) {
      cg.position.y = 0.25 + Math.sin(elapsed.current * 0.9) * 0.1;
      cg.rotation.y += (-0.28 + state.pointer.x * 0.28 + Math.sin(elapsed.current * 0.4) * 0.1 - cg.rotation.y) * (1 - Math.exp(-3 * dt));
      cg.rotation.x += (state.pointer.y * 0.14 - cg.rotation.x) * (1 - Math.exp(-3 * dt));
    }

    const og = orbitGroup.current;
    if (og) {
      og.rotation.y = elapsed.current * 0.28;
    }

    const sr = scanRing.current;
    if (sr) {
      const sweep = Math.sin(elapsed.current * 1.45);
      sr.position.y = sweep * 0.95;
      const pulse = 1 + (1 - Math.abs(sweep)) * 0.18;
      sr.scale.set(pulse, pulse, 1);
    }

    const posAttr = particleRef.current?.getAttribute("position") as BufferAttribute | undefined;
    if (posAttr) {
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3 + 1;
        let y = (arr[idx] ?? 0) + dt * (0.35 + (i % 4) * 0.08);
        if (y > 1.75) y = -1.45;
        arr[idx] = y;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group position={[0, -0.05, 0]}>
      {/* Holographic cloud silhouette + wireframe shell */}
      <group ref={cloudGroup} position={[0, 0.25, 0]} rotation={[0, -0.28, -0.03]}>
        <mesh geometry={cloudGeometry} scale={0.76}>
          <meshPhysicalMaterial
            color={palette.cloud}
            emissive={palette.violet}
            emissiveIntensity={0.48}
            metalness={0.2}
            roughness={0.14}
            transmission={0.38}
            thickness={0.85}
            ior={1.5}
            clearcoat={1}
            iridescence={1}
            iridescenceIOR={1.8}
            transparent
            opacity={0.86}
          />
        </mesh>

        <mesh geometry={cloudGeometry} scale={0.785}>
          <meshBasicMaterial
            color={palette.cloud}
            wireframe
            transparent
            opacity={0.34}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Sweeping holographic scan ring */}
        <mesh ref={scanRing} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.65, 0.015, 10, 96]} />
          <meshBasicMaterial
            color={palette.accent}
            transparent
            opacity={0.85}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Orbiting AWS service hologram nodes */}
      <group ref={orbitGroup} position={[0, 0.22, 0]} rotation={[0.24, 0, -0.14]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.35, 0.012, 10, 120]} />
          <meshBasicMaterial color={palette.violet} transparent opacity={0.55} blending={AdditiveBlending} depthWrite={false} />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0.45, 0]}>
          <torusGeometry args={[2.05, 0.009, 8, 100]} />
          <meshBasicMaterial color={palette.accent} transparent opacity={0.45} blending={AdditiveBlending} depthWrite={false} />
        </mesh>

        {serviceNodes.map((node, index) => (
          <group key={index} position={node.position}>
            <mesh>
              <octahedronGeometry args={[0.14, 0]} />
              <meshStandardMaterial
                color={node.isAccent ? palette.accent : palette.cloud}
                emissive={node.isAccent ? palette.accent : palette.violet}
                emissiveIntensity={1.4}
                metalness={0.5}
                roughness={0.2}
              />
            </mesh>
            <mesh scale={1.45}>
              <octahedronGeometry args={[0.14, 0]} />
              <meshBasicMaterial
                color={node.isAccent ? palette.accent : palette.violet}
                wireframe
                transparent
                opacity={0.45}
                blending={AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Hologram projector cone & concentric emitter rings */}
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[1.85, 0.65, 1.75, 48, 1, true]} />
        <meshBasicMaterial
          color={palette.violet}
          transparent
          opacity={0.08}
          side={DoubleSide}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {[
        { y: -1.42, radius: 1.75, tube: 0.016, color: palette.accent, opacity: 0.75 },
        { y: -1.45, radius: 1.25, tube: 0.012, color: palette.violet, opacity: 0.65 },
        { y: -1.48, radius: 0.72, tube: 0.01, color: palette.cloud, opacity: 0.7 },
      ].map((ring, i) => (
        <mesh key={i} position={[0, ring.y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[ring.radius, ring.tube, 8, 96]} />
          <meshBasicMaterial color={ring.color} transparent opacity={ring.opacity} blending={AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}

      {/* Rising holographic data particles */}
      <points>
        <bufferGeometry ref={particleRef} />
        <pointsMaterial
          color={palette.cloud}
          size={0.042}
          transparent
          opacity={0.72}
          blending={AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

/**
 * Lazy-loaded client-only holographic 3D AWS services projection scene.
 */
export default function AwsHologramScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const { palette, reducedMotion } = useScenePaletteAndMotion();

  return (
    <div ref={wrapper} className="h-full w-full">
      {palette && (
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.25, 6.8], fov: 42 }} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 5, 3]} intensity={2.2} color={palette.cloud} />
          <pointLight position={[-4, 1.5, 2]} intensity={36} color={palette.violet} />
          <pointLight position={[3, -1.5, 3]} intensity={28} color={palette.accent} />
          <HolographicAwsCluster
            palette={palette}
            reducedMotion={reducedMotion}
            onReady={() => wrapper.current?.setAttribute("data-scene-ready", "true")}
          />
          <Environment resolution={256}>
            <Lightformer intensity={2.6} position={[0, 5, -2]} scale={[10, 10, 1]} />
            <Lightformer intensity={2.4} color={palette.violet} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
            <Lightformer intensity={2.2} color={palette.accent} position={[5, -1, -1]} rotation-y={-Math.PI / 2} scale={[20, 1, 1]} />
          </Environment>
        </Canvas>
      )}
    </div>
  );
}
