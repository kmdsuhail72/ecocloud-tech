import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  MathUtils,
  QuadraticBezierCurve3,
  ShaderMaterial,
  TubeGeometry,
  Vector3,
  type Group,
  type Mesh,
} from "three";
import { createCloudGeometry, useScenePaletteAndMotion, type ScenePalette } from "./cloudSceneUtils";

const SERVICE_NODE_COUNT = 6;
const PARTICLE_COUNT = 44;

const CAUSTIC_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CAUSTIC_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uViolet;
  uniform vec3 uAccent;
  varying vec2 vUv;

  void main() {
    vec2 centered = (vUv - vec2(0.5)) * 2.0;
    float dist = length(centered);
    if (dist > 1.0) discard;

    float t = uTime * (6.2831853 / 12.0);
    float angle = atan(centered.y, centered.x);

    float rippleA = sin(dist * 9.0 - t + sin(angle * 3.0 + t * 0.4) * 0.55);
    float rippleB = cos(dist * 13.0 + t * 0.7 - cos(angle * 4.0 - t * 0.35) * 0.45);
    float caustic = pow(clamp((rippleA * 0.5 + rippleB * 0.5) * 0.5 + 0.5, 0.0, 1.0), 3.0);

    float fade = smoothstep(1.0, 0.12, dist) * smoothstep(0.02, 0.25, dist);
    float alpha = (0.08 + caustic * 0.34) * fade;

    vec3 col = mix(uViolet, uAccent, 0.28 + 0.32 * sin(angle * 2.0 + t * 0.5));
    gl_FragColor = vec4(col * alpha, alpha);
  }
`;

function HolographicAwsCluster({
  palette,
  reducedMotion,
  onReady,
}: {
  palette: ScenePalette;
  reducedMotion: boolean;
  onReady: () => void;
}) {
  const rootGroup = useRef<Group>(null);
  const cloudGroup = useRef<Group>(null);
  const innerCore = useRef<Group>(null);
  const orbitGroup = useRef<Group>(null);
  const packetRefs = useRef<(Mesh | null)[]>([]);
  const particleRef = useRef<BufferGeometry>(null);
  const elapsed = useRef(0);
  const frames = useRef(0);

  const cloudGeometry = useMemo(() => createCloudGeometry(), []);
  const violetColor = useMemo(() => new Color(palette.violet), [palette.violet]);
  const accentColor = useMemo(() => new Color(palette.accent), [palette.accent]);

  const causticMaterial = useMemo(
    () =>
      new ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uViolet: { value: violetColor },
          uAccent: { value: accentColor },
        },
        vertexShader: CAUSTIC_VERTEX,
        fragmentShader: CAUSTIC_FRAGMENT,
        transparent: true,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    [violetColor, accentColor],
  );

  const serviceNodes = useMemo(
    () =>
      Array.from({ length: SERVICE_NODE_COUNT }, (_, i) => {
        const angle = (i / SERVICE_NODE_COUNT) * Math.PI * 2;
        const radius = 2.48;
        return {
          position: [Math.cos(angle) * radius, Math.sin(angle * 2) * 0.36, Math.sin(angle) * radius] as [
            number,
            number,
            number,
          ],
          isAccent: i % 2 === 0,
        };
      }),
    [],
  );

  // Subtle curved fiber-optic arcs linking orbiting nodes cleanly to cloud center
  const fiberArcs = useMemo(() => {
    return serviceNodes.map((node) => {
      const start = new Vector3(...node.position);
      const end = new Vector3(node.position[0] * 0.18, 0.1, node.position[2] * 0.18);
      const mid = start.clone().lerp(end, 0.5);
      mid.y += 0.35;
      const curve = new QuadraticBezierCurve3(start, mid, end);
      const geometry = new TubeGeometry(curve, 22, 0.006, 6, false);
      return { curve, geometry, isAccent: node.isAccent };
    });
  }, [serviceNodes]);

  useEffect(() => {
    return () => {
      cloudGeometry.dispose();
      causticMaterial.dispose();
      for (const arc of fiberArcs) arc.geometry.dispose();
    };
  }, [cloudGeometry, causticMaterial, fiberArcs]);

  const initialParticles = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2 * 3.1;
      const radius = 0.75 + ((i * 23) % 100) / 56;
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

  useFrame((state, delta) => {
    frames.current += 1;
    if (frames.current === 3) onReady();

    const dt = Math.min(delta, 0.05);
    if (reducedMotion) return;
    elapsed.current += dt;
    const t = elapsed.current;

    const root = rootGroup.current;
    if (root) {
      // Smooth max +/- 7 deg cursor tilt
      root.rotation.x = MathUtils.lerp(root.rotation.x, state.pointer.y * 0.12, 0.05);
      root.rotation.y = MathUtils.lerp(root.rotation.y, state.pointer.x * 0.18, 0.05);
    }

    const cg = cloudGroup.current;
    if (cg) {
      cg.position.y = 0.24 + Math.sin(t * 0.75) * 0.07;
      cg.rotation.y = -0.22 + Math.sin(t * 0.32) * 0.08;
    }

    if (innerCore.current) {
      innerCore.current.rotation.y = t * 0.35;
      innerCore.current.rotation.x = Math.sin(t * 0.45) * 0.15;
    }

    if (orbitGroup.current) {
      orbitGroup.current.rotation.y = t * 0.14;
    }

    // Traveling luminous pulses along fiber links
    for (let i = 0; i < fiberArcs.length; i++) {
      const mesh = packetRefs.current[i];
      const arc = fiberArcs[i];
      if (!mesh || !arc) continue;
      const progress = (t * (0.24 + (i % 3) * 0.06) + i * 0.18) % 1;
      arc.curve.getPointAt(progress, mesh.position);
    }

    causticMaterial.uniforms["uTime"]!.value = t;

    const posAttr = particleRef.current?.getAttribute("position") as BufferAttribute | undefined;
    if (posAttr) {
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3 + 1;
        let y = (arr[idx] ?? 0) + dt * (0.12 + (i % 4) * 0.03);
        if (y > 1.75) y = -1.45;
        arr[idx] = y;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group position={[0, -0.02, 0]} scale={1.04}>
      <group ref={rootGroup}>
        {/* Sculpted Translucent Optical Glass Cloud (no jagged wireframe edges) */}
        <group ref={cloudGroup} position={[0, 0.2, 0]} rotation={[0, -0.22, -0.02]}>
          <mesh geometry={cloudGeometry} scale={1.06}>
            <meshPhysicalMaterial
              color={palette.cloud}
              emissive={palette.violet}
              emissiveIntensity={0.12}
              metalness={0.04}
              roughness={0.09}
              transmission={0.9}
              thickness={1.55}
              ior={1.5}
              clearcoat={1}
              clearcoatRoughness={0.05}
              iridescence={1}
              iridescenceIOR={1.35}
              iridescenceThicknessRange={[110, 420]}
              attenuationColor={violetColor}
              attenuationDistance={2.2}
              transparent
              opacity={0.76}
              depthWrite={false}
            />
          </mesh>

          {/* Suspended Luminous Crystal Core refracting inside the glass cloud */}
          <group ref={innerCore} position={[0, 0.04, 0]}>
            <mesh>
              <octahedronGeometry args={[0.52, 0]} />
              <meshPhysicalMaterial
                color={palette.accent}
                emissive={palette.accent}
                emissiveIntensity={0.85}
                roughness={0.14}
                metalness={0.1}
                transmission={0.65}
                thickness={0.7}
                transparent
                opacity={0.88}
              />
            </mesh>
            <mesh scale={1.45}>
              <sphereGeometry args={[0.52, 24, 24]} />
              <meshBasicMaterial
                color={palette.violet}
                transparent
                opacity={0.18}
                blending={AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
          </group>
        </group>

        {/* Two Delicate Orbital Rings + Smooth Glass AWS Service Nodes & Fiber Arcs */}
        <group ref={orbitGroup} position={[0, 0.2, 0]} rotation={[0.2, 0, -0.1]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[2.48, 0.009, 12, 140]} />
            <meshBasicMaterial color={palette.violet} transparent opacity={0.38} blending={AdditiveBlending} depthWrite={false} />
          </mesh>
          <mesh rotation={[Math.PI / 2.4, 0.42, 0]}>
            <torusGeometry args={[2.14, 0.008, 12, 130]} />
            <meshBasicMaterial color={palette.accent} transparent opacity={0.34} blending={AdditiveBlending} depthWrite={false} />
          </mesh>

          {fiberArcs.map((arc, i) => (
            <group key={i}>
              <mesh geometry={arc.geometry}>
                <meshBasicMaterial
                  color={arc.isAccent ? palette.accent : palette.violet}
                  transparent
                  opacity={0.28}
                  blending={AdditiveBlending}
                  depthWrite={false}
                />
              </mesh>
              <mesh
                ref={(el) => {
                  packetRefs.current[i] = el;
                }}
              >
                <sphereGeometry args={[0.032, 10, 10]} />
                <meshBasicMaterial
                  color={arc.isAccent ? palette.accent : palette.cloud}
                  transparent
                  opacity={0.9}
                  blending={AdditiveBlending}
                  depthWrite={false}
                />
              </mesh>
            </group>
          ))}

          {serviceNodes.map((node, index) => (
            <group key={index} position={node.position}>
              <mesh>
                <octahedronGeometry args={[0.13, 0]} />
                <meshPhysicalMaterial
                  color={node.isAccent ? palette.accent : palette.cloud}
                  emissive={node.isAccent ? palette.accent : palette.violet}
                  emissiveIntensity={0.65}
                  roughness={0.12}
                  metalness={0.1}
                  transmission={0.75}
                  thickness={0.5}
                  clearcoat={1}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* Diffused Caustic Light Floor Shader below the cloud */}
        <mesh position={[0, -1.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[5.2, 5.2]} />
          <primitive object={causticMaterial} attach="material" />
        </mesh>

        {/* Subtle drifting ambient dust motes */}
        <points>
          <bufferGeometry ref={particleRef} />
          <pointsMaterial
            color={palette.cloud}
            size={0.022}
            transparent
            opacity={0.36}
            blending={AdditiveBlending}
            depthWrite={false}
            sizeAttenuation
          />
        </points>
      </group>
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
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.14, 5.8], fov: 44 }} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.65} color={palette.cloud} />
          <directionalLight position={[4, 5, 4]} intensity={1.9} color={palette.cloud} />
          <pointLight position={[-4.5, 1.8, 2.5]} intensity={16} distance={20} color={palette.violet} />
          <pointLight position={[4, -1.5, 2.5]} intensity={14} distance={20} color={palette.accent} />
          <HolographicAwsCluster
            palette={palette}
            reducedMotion={reducedMotion}
            onReady={() => wrapper.current?.setAttribute("data-scene-ready", "true")}
          />
          <Environment resolution={256}>
            <Lightformer intensity={2.4} color={palette.cloud} position={[0, 5, -2]} scale={[10, 10, 1]} />
            <Lightformer intensity={2.0} color={palette.violet} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[18, 1.4, 1]} />
            <Lightformer intensity={1.8} color={palette.accent} position={[5, -1, -1]} rotation-y={-Math.PI / 2} scale={[18, 1.4, 1]} />
          </Environment>
        </Canvas>
      )}
    </div>
  );
}
