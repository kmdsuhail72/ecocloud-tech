import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  ExtrudeGeometry,
  MathUtils,
  Path,
  QuadraticBezierCurve3,
  ShaderMaterial,
  Shape,
  SplineCurve,
  TubeGeometry,
  Vector2,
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

const EXTRUDE_SETTINGS = {
  depth: 0.14,
  bevelEnabled: true,
  bevelThickness: 0.024,
  bevelSize: 0.02,
  bevelSegments: 3,
};

/** Generates a smooth ribbon shape around a sampled 2D spline with optional tapering thickness. */
function createSplineRibbonShape(
  controlPts: [number, number][],
  halfWidthFn: (t: number) => number,
  segments = 42,
): Shape {
  const spline = new SplineCurve(controlPts.map(([x, y]) => new Vector2(x, y)));
  const pts = spline.getPoints(segments);
  const leftEdge: Vector2[] = [];
  const rightEdge: Vector2[] = [];

  for (let i = 0; i < pts.length; i++) {
    const t = i / (pts.length - 1);
    const prev = pts[Math.max(0, i - 1)]!;
    const next = pts[Math.min(pts.length - 1, i + 1)]!;
    const dir = new Vector2().subVectors(next, prev).normalize();
    const normal = new Vector2(-dir.y, dir.x);
    const w = halfWidthFn(t);
    leftEdge.push(pts[i]!.clone().addScaledVector(normal, w));
    rightEdge.push(pts[i]!.clone().addScaledVector(normal, -w));
  }

  const shape = new Shape();
  shape.moveTo(leftEdge[0]!.x, leftEdge[0]!.y);
  for (let i = 1; i < leftEdge.length; i++) {
    shape.lineTo(leftEdge[i]!.x, leftEdge[i]!.y);
  }
  for (let i = rightEdge.length - 1; i >= 0; i--) {
    shape.lineTo(rightEdge[i]!.x, rightEdge[i]!.y);
  }
  shape.closePath();
  return shape;
}

/** Builds clean 3D extruded geometric AWS letterforms + iconic curved AWS smile & arrowhead. */
function createAwsEmblemGeometries() {
  // Letter 'A'
  const shapeA = new Shape();
  shapeA.moveTo(-0.31, 0);
  shapeA.lineTo(-0.18, 0);
  shapeA.lineTo(-0.12, 0.17);
  shapeA.lineTo(0.12, 0.17);
  shapeA.lineTo(0.18, 0);
  shapeA.lineTo(0.31, 0);
  shapeA.lineTo(0.075, 0.64);
  shapeA.lineTo(-0.075, 0.64);
  shapeA.closePath();

  const holeA = new Path();
  holeA.moveTo(-0.078, 0.28);
  holeA.lineTo(0.0, 0.51);
  holeA.lineTo(0.078, 0.28);
  holeA.closePath();
  shapeA.holes.push(holeA);

  // Letter 'W'
  const shapeW = new Shape();
  shapeW.moveTo(-0.42, 0.64);
  shapeW.lineTo(-0.25, 0);
  shapeW.lineTo(-0.13, 0);
  shapeW.lineTo(0.0, 0.39);
  shapeW.lineTo(0.13, 0);
  shapeW.lineTo(0.25, 0);
  shapeW.lineTo(0.42, 0.64);
  shapeW.lineTo(0.295, 0.64);
  shapeW.lineTo(0.185, 0.21);
  shapeW.lineTo(0.055, 0.64);
  shapeW.lineTo(-0.055, 0.64);
  shapeW.lineTo(-0.185, 0.21);
  shapeW.lineTo(-0.295, 0.64);
  shapeW.closePath();

  // Letter 'S' via uniform spline ribbon
  const shapeS = createSplineRibbonShape(
    [
      [0.21, 0.54],
      [0.06, 0.6],
      [-0.14, 0.57],
      [-0.2, 0.45],
      [-0.08, 0.35],
      [0.12, 0.29],
      [0.21, 0.18],
      [0.12, 0.06],
      [-0.08, 0.04],
      [-0.22, 0.11],
    ],
    () => 0.055,
    48,
  );

  // Iconic AWS curved smile arc sweeping beneath A -> W -> S
  const smileShape = createSplineRibbonShape(
    [
      [-0.98, -0.14],
      [-0.5, -0.34],
      [0.0, -0.4],
      [0.52, -0.33],
      [0.95, -0.15],
    ],
    (t) => 0.022 + Math.sin(t * Math.PI) * 0.032,
    40,
  );

  // AWS angled arrowhead at the right end of the smile
  const arrowShape = new Shape();
  arrowShape.moveTo(0.78, -0.05);
  arrowShape.lineTo(1.06, -0.1);
  arrowShape.lineTo(0.95, -0.34);
  arrowShape.lineTo(0.89, -0.27);
  arrowShape.lineTo(0.96, -0.16);
  arrowShape.lineTo(0.8, -0.13);
  arrowShape.closePath();

  const geomA = new ExtrudeGeometry(shapeA, EXTRUDE_SETTINGS);
  const geomW = new ExtrudeGeometry(shapeW, EXTRUDE_SETTINGS);
  const geomS = new ExtrudeGeometry(shapeS, EXTRUDE_SETTINGS);
  const geomSmile = new ExtrudeGeometry(smileShape, { ...EXTRUDE_SETTINGS, depth: 0.12 });
  const geomArrow = new ExtrudeGeometry(arrowShape, { ...EXTRUDE_SETTINGS, depth: 0.12 });

  return { geomA, geomW, geomS, geomSmile, geomArrow };
}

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
  const awsLogoGroup = useRef<Group>(null);
  const orbitGroup = useRef<Group>(null);
  const packetRefs = useRef<(Mesh | null)[]>([]);
  const particleRef = useRef<BufferGeometry>(null);
  const elapsed = useRef(0);
  const frames = useRef(0);

  const cloudGeometry = useMemo(() => createCloudGeometry(), []);
  const emblem = useMemo(() => createAwsEmblemGeometries(), []);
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
      emblem.geomA.dispose();
      emblem.geomW.dispose();
      emblem.geomS.dispose();
      emblem.geomSmile.dispose();
      emblem.geomArrow.dispose();
      causticMaterial.dispose();
      for (const arc of fiberArcs) arc.geometry.dispose();
    };
  }, [cloudGeometry, emblem, causticMaterial, fiberArcs]);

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
      root.rotation.x = MathUtils.lerp(root.rotation.x, state.pointer.y * 0.12, 0.05);
      root.rotation.y = MathUtils.lerp(root.rotation.y, state.pointer.x * 0.18, 0.05);
    }

    const cg = cloudGroup.current;
    if (cg) {
      cg.position.y = 0.2 + Math.sin(t * 0.75) * 0.07;
      cg.rotation.y = -0.16 + Math.sin(t * 0.3) * 0.08;
    }

    // Subtle counter-float inside the cloud glass for extra parallax depth
    const lg = awsLogoGroup.current;
    if (lg) {
      lg.position.y = -0.14 + Math.sin(t * 1.1) * 0.03;
      lg.rotation.y = Math.sin(t * 0.45) * 0.08;
    }

    if (orbitGroup.current) {
      orbitGroup.current.rotation.y = t * 0.14;
    }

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
        {/* Sculpted Translucent Optical Glass Cloud housing the 3D AWS Emblem */}
        <group ref={cloudGroup} position={[0, 0.2, 0]} rotation={[0, -0.16, -0.02]}>
          <mesh geometry={cloudGeometry} scale={1.06}>
            <meshPhysicalMaterial
              color={palette.cloud}
              emissive={palette.violet}
              emissiveIntensity={0.08}
              metalness={0.04}
              roughness={0.08}
              transmission={0.92}
              thickness={1.25}
              ior={1.48}
              clearcoat={1}
              clearcoatRoughness={0.04}
              iridescence={1}
              iridescenceIOR={1.32}
              iridescenceThicknessRange={[110, 420]}
              attenuationColor={violetColor}
              attenuationDistance={2.5}
              transparent
              opacity={0.58}
              depthWrite={false}
            />
          </mesh>

          {/* Suspended 3D Beveled AWS Logo (Letters + Iconic Smile Arrow) inside the Glass Cloud */}
          <group ref={awsLogoGroup} position={[-0.02, -0.14, 0.04]} scale={0.98}>
            {/* Subtle backlit holographic disc halo behind the AWS logo */}
            <mesh position={[0, 0.12, -0.16]}>
              <circleGeometry args={[1.05, 48]} />
              <meshBasicMaterial
                color={palette.violet}
                transparent
                opacity={0.14}
                blending={AdditiveBlending}
                depthWrite={false}
              />
            </mesh>

            {/* Letter A */}
            <mesh geometry={emblem.geomA} position={[-0.72, 0, -0.07]}>
              <meshPhysicalMaterial
                color={palette.cloud}
                emissive={palette.violet}
                emissiveIntensity={0.35}
                metalness={0.4}
                roughness={0.14}
                clearcoat={1}
              />
            </mesh>

            {/* Letter W */}
            <mesh geometry={emblem.geomW} position={[0.0, 0, -0.07]}>
              <meshPhysicalMaterial
                color={palette.cloud}
                emissive={palette.violet}
                emissiveIntensity={0.35}
                metalness={0.4}
                roughness={0.14}
                clearcoat={1}
              />
            </mesh>

            {/* Letter S */}
            <mesh geometry={emblem.geomS} position={[0.7, 0, -0.07]}>
              <meshPhysicalMaterial
                color={palette.cloud}
                emissive={palette.violet}
                emissiveIntensity={0.35}
                metalness={0.4}
                roughness={0.14}
                clearcoat={1}
              />
            </mesh>

            {/* Glowing AWS Smile Arrow */}
            <mesh geometry={emblem.geomSmile} position={[0, 0.02, -0.05]}>
              <meshStandardMaterial
                color={palette.accent}
                emissive={palette.accent}
                emissiveIntensity={1.15}
                metalness={0.35}
                roughness={0.18}
              />
            </mesh>
            <mesh geometry={emblem.geomArrow} position={[0, 0.02, -0.05]}>
              <meshStandardMaterial
                color={palette.accent}
                emissive={palette.accent}
                emissiveIntensity={1.15}
                metalness={0.35}
                roughness={0.18}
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
