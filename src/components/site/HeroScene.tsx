import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  QuadraticBezierCurve3,
  TubeGeometry,
  Vector3,
  type Group,
  type Mesh,
} from "three";
import { createCloudGeometry, useScenePaletteAndMotion, type ScenePalette } from "./cloudSceneUtils";

const GLOBE_RADIUS = 0.86;
const PARTICLE_COUNT = 72;

type NetworkRegion = {
  lat: number;
  lon: number;
  accent: boolean;
};

const REGIONS: NetworkRegion[] = [
  { lat: 37, lon: -122, accent: true },   // US West
  { lat: 39, lon: -77, accent: false },   // US East
  { lat: 51, lon: 0, accent: true },      // Europe West
  { lat: 50, lon: 9, accent: false },     // Frankfurt
  { lat: 19, lon: 73, accent: true },     // Mumbai
  { lat: 17, lon: 78, accent: true },     // Hyderabad
  { lat: 1, lon: 104, accent: false },    // Singapore
  { lat: 35, lon: 139, accent: true },    // Tokyo
  { lat: -33, lon: 151, accent: false },  // Sydney
  { lat: -23, lon: -46, accent: true },   // Sao Paulo
  { lat: 25, lon: 55, accent: false },    // Dubai
  { lat: -26, lon: 28, accent: false },   // Cape Town
];

const REGION_LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 10],
  [10, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [1, 9],
  [2, 11],
  [4, 7],
  [0, 7],
];

type RackSpec = {
  x: number;
  z: number;
  height: number;
  accent: boolean;
};

const DATACENTER_RACKS: RackSpec[] = [
  { x: -1.42, z: 0.12, height: 0.78, accent: false },
  { x: -0.96, z: 0.34, height: 0.96, accent: true },
  { x: 0.96, z: 0.34, height: 0.96, accent: true },
  { x: 1.42, z: 0.12, height: 0.78, accent: false },
  { x: 0, z: -0.45, height: 0.88, accent: false },
];

function latLonToVec3(lat: number, lon: number, radius: number): Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function DatacenterRack({
  spec,
  palette,
}: {
  spec: RackSpec;
  palette: ScenePalette;
}) {
  const bladeCount = 5;
  const rackWidth = 0.3;
  const rackDepth = 0.24;
  const baseColor = spec.accent ? palette.accent : palette.violet;

  return (
    <group position={[spec.x, -0.78 + spec.height / 2, spec.z]}>
      {/* Translucent rack shell */}
      <mesh>
        <boxGeometry args={[rackWidth, spec.height, rackDepth]} />
        <meshPhysicalMaterial
          color={palette.cloud}
          emissive={baseColor}
          emissiveIntensity={0.35}
          transparent
          opacity={0.28}
          roughness={0.15}
          metalness={0.3}
          depthWrite={false}
        />
      </mesh>
      {/* Wireframe hologram frame */}
      <mesh>
        <boxGeometry args={[rackWidth + 0.015, spec.height + 0.015, rackDepth + 0.015]} />
        <meshBasicMaterial
          color={spec.accent ? palette.accent : palette.cloud}
          wireframe
          transparent
          opacity={0.55}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* Stacked glowing server blades */}
      {Array.from({ length: bladeCount }, (_, i) => {
        const y = -spec.height / 2 + 0.1 + (i * (spec.height - 0.18)) / (bladeCount - 1);
        return (
          <group key={i} position={[0, y, 0]}>
            <mesh>
              <boxGeometry args={[rackWidth * 0.84, 0.038, rackDepth * 0.84]} />
              <meshBasicMaterial
                color={i % 2 === 0 ? palette.cloud : baseColor}
                transparent
                opacity={0.7}
                blending={AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
            <mesh position={[rackWidth * 0.28, 0, rackDepth * 0.45]}>
              <sphereGeometry args={[0.016, 8, 8]} />
              <meshBasicMaterial
                color={i % 2 === 0 ? palette.accent : palette.cloud}
                blending={AdditiveBlending}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function HolographicCloudWorld({
  palette,
  reducedMotion,
  onReady,
}: {
  palette: ScenePalette;
  reducedMotion: boolean;
  onReady: () => void;
}) {
  const rootGroup = useRef<Group>(null);
  const globeGroup = useRef<Group>(null);
  const scanRing = useRef<Mesh>(null);
  const packetRefs = useRef<(Mesh | null)[]>([]);
  const particleGeom = useRef<BufferGeometry>(null);
  const elapsed = useRef(0);
  const frames = useRef(0);

  const cloudGeometry = useMemo(() => createCloudGeometry(), []);
  useEffect(() => () => cloudGeometry.dispose(), [cloudGeometry]);

  const regionPositions = useMemo(
    () => REGIONS.map((r) => latLonToVec3(r.lat, r.lon, GLOBE_RADIUS)),
    [],
  );

  // Curved 3D world network mesh arcs over the globe surface
  const networkArcs = useMemo(() => {
    return REGION_LINKS.map(([aIdx, bIdx], i) => {
      const a = regionPositions[aIdx] ?? new Vector3();
      const b = regionPositions[bIdx] ?? new Vector3();
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const lift = GLOBE_RADIUS + 0.18 + (i % 3) * 0.07;
      mid.normalize().multiplyScalar(lift);
      const curve = new QuadraticBezierCurve3(a, mid, b);
      const geometry = new TubeGeometry(curve, 24, 0.009, 6, false);
      return { geometry, curve, accent: i % 2 === 0 };
    });
  }, [regionPositions]);

  // Fiber-optic uplinks connecting each datacenter rack into the world network globe
  const rackUplinks = useMemo(() => {
    return DATACENTER_RACKS.map((rack, i) => {
      const start = new Vector3(rack.x, -0.78 + rack.height, rack.z);
      const end = new Vector3(rack.x * 0.35, 0.15, rack.z * 0.35);
      const mid = new Vector3(rack.x * 0.65, -0.05, rack.z * 0.65);
      const curve = new QuadraticBezierCurve3(start, mid, end);
      const geometry = new TubeGeometry(curve, 18, 0.008, 6, false);
      return { geometry, accent: i % 2 === 1 };
    });
  }, []);

  useEffect(() => {
    return () => {
      for (const arc of networkArcs) arc.geometry.dispose();
      for (const link of rackUplinks) link.geometry.dispose();
    };
  }, [networkArcs, rackUplinks]);

  const initialParticles = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2 * 4.3;
      const radius = 0.4 + ((i * 23) % 100) / 48;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = -1.55 + ((i * 31) % 100) / 30;
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.85;
    }
    return positions;
  }, []);

  useEffect(() => {
    const geom = particleGeom.current;
    if (!geom) return;
    geom.setAttribute("position", new BufferAttribute(initialParticles.slice(), 3));
  }, [initialParticles]);

  useFrame((state, delta) => {
    frames.current += 1;
    if (frames.current === 3) onReady();

    const dt = Math.min(delta, 0.05);
    if (reducedMotion) return;
    elapsed.current += dt;

    const rg = rootGroup.current;
    if (rg) {
      rg.position.y = 0.52 + Math.sin(elapsed.current * 0.7) * 0.09;
      rg.rotation.y += (-0.18 + state.pointer.x * 0.25 + Math.sin(elapsed.current * 0.28) * 0.07 - rg.rotation.y) * (1 - Math.exp(-3 * dt));
      rg.rotation.x += (state.pointer.y * 0.1 - rg.rotation.x) * (1 - Math.exp(-3 * dt));
    }

    const gg = globeGroup.current;
    if (gg) {
      gg.rotation.y = elapsed.current * 0.24;
    }

    const sr = scanRing.current;
    if (sr) {
      const sweep = Math.sin(elapsed.current * 1.25);
      sr.position.y = sweep * 1.1;
      const pulse = 1 + (1 - Math.abs(sweep)) * 0.14;
      sr.scale.set(pulse, pulse, 1);
    }

    // Animate glowing packets along the world network arcs
    for (let i = 0; i < networkArcs.length; i++) {
      const mesh = packetRefs.current[i];
      const arc = networkArcs[i];
      if (!mesh || !arc) continue;
      const t = (elapsed.current * (0.28 + (i % 3) * 0.08) + i * 0.17) % 1;
      arc.curve.getPoint(t, mesh.position);
    }

    const posAttr = particleGeom.current?.getAttribute("position") as BufferAttribute | undefined;
    if (posAttr) {
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3 + 1;
        let y = (arr[idx] ?? 0) + dt * (0.3 + (i % 4) * 0.07);
        if (y > 1.8) y = -1.55;
        arr[idx] = y;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={rootGroup} position={[0, 0.52, 0]} rotation={[0, -0.18, -0.02]}>
      {/* Large translucent holographic outer cloud shell */}
      <mesh geometry={cloudGeometry} scale={1.18}>
        <meshPhysicalMaterial
          color={palette.cloud}
          emissive={palette.violet}
          emissiveIntensity={0.28}
          metalness={0.12}
          roughness={0.08}
          transmission={0.72}
          thickness={0.55}
          ior={1.38}
          clearcoat={1}
          iridescence={1}
          iridescenceIOR={1.85}
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </mesh>

      {/* Holographic wireframe silhouette contour */}
      <mesh geometry={cloudGeometry} scale={1.205}>
        <meshBasicMaterial
          color={palette.cloud}
          wireframe
          transparent
          opacity={0.26}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* World Network Mesh Globe centered inside the cloud */}
      <group ref={globeGroup} position={[0, 0.2, 0.08]} rotation={[0.22, 0, -0.1]}>
        {/* Inner translucent holographic core */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS * 0.96, 32, 24]} />
          <meshBasicMaterial
            color={palette.violet}
            transparent
            opacity={0.14}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Geodesic world network mesh */}
        <mesh>
          <icosahedronGeometry args={[GLOBE_RADIUS, 2]} />
          <meshBasicMaterial
            color={palette.cloud}
            wireframe
            transparent
            opacity={0.44}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Latitude/longitude orbital rings */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[GLOBE_RADIUS * 1.14, 0.008, 8, 96]} />
          <meshBasicMaterial color={palette.accent} transparent opacity={0.6} blending={AdditiveBlending} depthWrite={false} />
        </mesh>
        <mesh rotation={[0.45, Math.PI / 3, 0]}>
          <torusGeometry args={[GLOBE_RADIUS * 1.24, 0.007, 8, 96]} />
          <meshBasicMaterial color={palette.violet} transparent opacity={0.5} blending={AdditiveBlending} depthWrite={false} />
        </mesh>

        {/* Global region nodes */}
        {regionPositions.map((pos, i) => {
          const isAccent = REGIONS[i]?.accent ?? false;
          return (
            <mesh key={i} position={pos}>
              <sphereGeometry args={[0.032, 10, 10]} />
              <meshBasicMaterial
                color={isAccent ? palette.accent : palette.cloud}
                blending={AdditiveBlending}
              />
            </mesh>
          );
        })}

        {/* Curved fiber network links + moving data packets */}
        {networkArcs.map((arc, i) => (
          <group key={i}>
            <mesh geometry={arc.geometry}>
              <meshBasicMaterial
                color={arc.accent ? palette.accent : palette.cloud}
                transparent
                opacity={0.62}
                blending={AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
            <mesh
              ref={(el) => {
                packetRefs.current[i] = el;
              }}
            >
              <sphereGeometry args={[0.025, 8, 8]} />
              <meshBasicMaterial
                color={arc.accent ? palette.accent : palette.cloud}
                blending={AdditiveBlending}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Holographic Datacenter Racks inside the lower cloud */}
      {DATACENTER_RACKS.map((spec, i) => (
        <DatacenterRack key={i} spec={spec} palette={palette} />
      ))}

      {/* Fiber uplinks from datacenters to the world network globe */}
      {rackUplinks.map((link, i) => (
        <mesh key={i} geometry={link.geometry}>
          <meshBasicMaterial
            color={link.accent ? palette.accent : palette.violet}
            transparent
            opacity={0.65}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Sweeping holographic scan ring */}
      <mesh ref={scanRing} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.25, 0.013, 8, 120]} />
        <meshBasicMaterial
          color={palette.accent}
          transparent
          opacity={0.72}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Hologram projection cone & emitter base rings */}
      <mesh position={[0, -0.78, 0]}>
        <cylinderGeometry args={[2.35, 1.05, 1.8, 48, 1, true]} />
        <meshBasicMaterial
          color={palette.violet}
          transparent
          opacity={0.07}
          side={DoubleSide}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {[
        { y: -1.65, radius: 2.25, tube: 0.016, color: palette.accent, opacity: 0.78 },
        { y: -1.68, radius: 1.72, tube: 0.011, color: palette.violet, opacity: 0.65 },
        { y: -1.71, radius: 1.15, tube: 0.009, color: palette.cloud, opacity: 0.7 },
      ].map((ring, i) => (
        <mesh key={i} position={[0, ring.y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[ring.radius, ring.tube, 8, 108]} />
          <meshBasicMaterial
            color={ring.color}
            transparent
            opacity={ring.opacity}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Rising holographic data particles */}
      <points>
        <bufferGeometry ref={particleGeom} />
        <pointsMaterial
          color={palette.cloud}
          size={0.04}
          transparent
          opacity={0.7}
          blending={AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function HeroScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const { palette, reducedMotion } = useScenePaletteAndMotion();

  return (
    <div ref={wrapper} className="h-full w-full">
      {palette && (
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.15, 7.1], fov: 44 }} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[4, 5, 3]} intensity={2.1} color={palette.cloud} />
          <pointLight position={[-4, 1.5, 2.5]} intensity={34} color={palette.violet} />
          <pointLight position={[3, -1.5, 3]} intensity={26} color={palette.accent} />
          <HolographicCloudWorld
            palette={palette}
            reducedMotion={reducedMotion}
            onReady={() => wrapper.current?.setAttribute("data-scene-ready", "true")}
          />
          <Environment resolution={256}>
            <Lightformer intensity={2.5} position={[0, 5, -2]} scale={[10, 10, 1]} />
            <Lightformer intensity={2.2} color={palette.violet} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
            <Lightformer intensity={2.2} color={palette.accent} position={[5, -1, -1]} rotation-y={-Math.PI / 2} scale={[20, 1, 1]} />
          </Environment>
        </Canvas>
      )}
    </div>
  );
}
