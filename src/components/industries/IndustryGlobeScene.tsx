import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const StaticIndustryGlobeFallback: React.FC = () => (
  <div className="relative w-full h-[360px] sm:h-[430px] lg:h-[480px] flex items-center justify-center rounded-3xl border border-[#233957] bg-gradient-to-b from-[#07152D]/90 to-[#020817]/95 overflow-hidden">
    <div className="absolute inset-0 bg-cloud-grid opacity-30" />
    <div
      className="absolute w-72 h-72 rounded-full blur-3xl opacity-30"
      style={{ background: 'radial-gradient(circle, #FF9900 0%, #A855F7 48%, #00C8FF 80%, transparent)' }}
    />
    <svg
      viewBox="0 0 360 320"
      className="relative w-72 sm:w-80 h-auto"
      fill="none"
      aria-label="Connected industries cloud globe illustration"
    >
      <circle cx="180" cy="160" r="102" stroke="#00C8FF" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="5 5" />
      <ellipse cx="180" cy="160" rx="102" ry="38" stroke="#A855F7" strokeOpacity="0.45" strokeWidth="1.5" />
      <ellipse cx="180" cy="160" rx="44" ry="102" stroke="#00C8FF" strokeOpacity="0.3" strokeWidth="1.2" />
      {/* Center illuminated cloud */}
      <path
        d="M142 178h76a19 19 0 0 0 3-37.6A27 27 0 0 0 168 134a20 20 0 0 0-26 44Z"
        fill="#00C8FF"
        fillOpacity="0.22"
        stroke="#00C8FF"
        strokeWidth="2.2"
      />
      {/* 6 Industry Orbital Nodes */}
      <circle cx="76" cy="112" r="14" fill="#14122B" stroke="#00C8FF" strokeWidth="2" />
      <circle cx="284" cy="112" r="14" fill="#14122B" stroke="#FF9900" strokeWidth="2" />
      <circle cx="64" cy="202" r="14" fill="#14122B" stroke="#5CE65C" strokeWidth="2" />
      <circle cx="296" cy="202" r="14" fill="#14122B" stroke="#A855F7" strokeWidth="2" />
      <circle cx="180" cy="46" r="14" fill="#14122B" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="180" cy="274" r="14" fill="#14122B" stroke="#00C8FF" strokeWidth="2" />
    </svg>
  </div>
);

const orbitNodes: { label: string; color: string; pos: [number, number, number] }[] = [
  { label: 'Factory', color: '#00C8FF', pos: [-2.15, 0.95, 0.55] },
  { label: 'Bank', color: '#FF9900', pos: [2.15, 0.95, 0.45] },
  { label: 'Healthcare', color: '#5CE65C', pos: [-2.2, -0.75, 0.7] },
  { label: 'Retail', color: '#A855F7', pos: [2.2, -0.75, 0.65] },
  { label: 'Automotive', color: '#38BDF8', pos: [0, 1.85, -0.35] },
  { label: 'Tech & SaaS', color: '#00C8FF', pos: [0, -1.75, 0.85] },
];

const IndustryGlobeCluster: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const globeRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      const targetRotY = state.pointer.x * 0.2;
      const targetRotX = -state.pointer.y * 0.1;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, Math.min(1, delta * 2.5));
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, Math.min(1, delta * 2.5));
    }
    if (globeRef.current) globeRef.current.rotation.y += delta * 0.14;
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.16;
    if (ringBRef.current) ringBRef.current.rotation.z -= delta * 0.12;
  });

  const cloudPuffs = useMemo(
    () => [
      { pos: [0, 0.1, 0] as [number, number, number], scale: [0.58, 0.48, 0.48] as [number, number, number] },
      { pos: [-0.46, -0.02, 0.04] as [number, number, number], scale: [0.4, 0.36, 0.36] as [number, number, number] },
      { pos: [0.46, -0.02, -0.04] as [number, number, number], scale: [0.42, 0.38, 0.38] as [number, number, number] },
    ],
    []
  );

  return (
    <group ref={groupRef}>
      {/* Wireframe Futuristic Globe */}
      <mesh ref={globeRef}>
        <icosahedronGeometry args={[1.5, 2]} />
        <meshStandardMaterial
          color="#00C8FF"
          emissive="#00C8FF"
          emissiveIntensity={0.22}
          wireframe
          transparent
          opacity={0.28}
        />
      </mesh>

      {/* Orbital Rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.25, 0]}>
        <torusGeometry args={[2.05, 0.018, 12, 72]} />
        <meshBasicMaterial color="#FF9900" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ringBRef} rotation={[-Math.PI / 3.2, -0.35, 0]}>
        <torusGeometry args={[2.22, 0.015, 12, 72]} />
        <meshBasicMaterial color="#A855F7" transparent opacity={0.45} />
      </mesh>

      {/* Illuminated Center Cloud Platform */}
      <Float speed={reducedMotion ? 0 : 1.6} floatIntensity={reducedMotion ? 0 : 0.2}>
        <group>
          {cloudPuffs.map((p, idx) => (
            <mesh key={idx} position={p.pos} scale={p.scale}>
              <icosahedronGeometry args={[0.7, 2]} />
              <meshPhysicalMaterial
                color="#0ea5e9"
                emissive="#00C8FF"
                emissiveIntensity={0.45}
                roughness={0.2}
                transparent
                opacity={0.92}
              />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Connection Lines & Floating Industry Nodes */}
      {orbitNodes.map((node, idx) => (
        <React.Fragment key={node.label}>
          <Line
            points={[
              [0, 0, 0],
              node.pos,
            ]}
            color={node.color}
            lineWidth={1.1}
            transparent
            opacity={0.38}
          />
          <Float speed={reducedMotion ? 0 : 1.8 + idx * 0.12} floatIntensity={reducedMotion ? 0 : 0.22}>
            <group position={node.pos}>
              <mesh>
                <octahedronGeometry args={[0.24, 0]} />
                <meshStandardMaterial
                  color="#14122B"
                  emissive={node.color}
                  emissiveIntensity={0.65}
                  metalness={0.6}
                  roughness={0.25}
                />
              </mesh>
              <Html center distanceFactor={8} position={[0, -0.38, 0]} style={{ pointerEvents: 'none' }}>
                <span className="px-2 py-0.5 rounded-full bg-[#020817]/85 border border-[#233957] text-[10px] font-semibold text-white whitespace-nowrap shadow">
                  {node.label}
                </span>
              </Html>
            </group>
          </Float>
        </React.Fragment>
      ))}

      {!reducedMotion && (
        <Sparkles count={32} scale={[5.2, 4, 4]} size={2} speed={0.25} opacity={0.45} color="#00C8FF" />
      )}
    </group>
  );
};

export const IndustryGlobeScene: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (!mounted || !webglSupported) {
    return <StaticIndustryGlobeFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticIndustryGlobeFallback />}>
      <div
        className="relative w-full h-[360px] sm:h-[430px] lg:h-[480px] rounded-3xl border border-[#233957]/80 bg-gradient-to-b from-[#07152D]/60 to-[#020817]/85 overflow-hidden"
        aria-label="Interactive 3D multi-industry cloud globe"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(0, 200, 255, 0.14), rgba(168, 85, 247, 0.09) 45%, transparent 72%)',
          }}
        />
        <Suspense fallback={<StaticIndustryGlobeFallback />}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.2, 6.4], fov: 44 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <ambientLight intensity={0.65} />
            <directionalLight position={[4, 5, 5]} intensity={1.3} color="#e0f2fe" />
            <pointLight position={[-4, 2, 3]} intensity={1.5} color="#00C8FF" />
            <pointLight position={[4, -1, 2]} intensity={1.3} color="#FF9900" />
            <pointLight position={[0, 3, -3]} intensity={1.2} color="#A855F7" />
            <IndustryGlobeCluster reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  );
};

