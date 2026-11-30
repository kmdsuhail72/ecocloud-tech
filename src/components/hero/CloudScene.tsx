import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';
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

const StaticCloudFallback: React.FC = () => (
  <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[500px] flex items-center justify-center rounded-3xl border border-[#233957] bg-gradient-to-b from-[#07152D]/90 to-[#020817]/95 overflow-hidden">
    <div className="absolute inset-0 bg-cloud-grid opacity-35" />
    <div
      className="absolute w-72 h-72 rounded-full blur-3xl opacity-35"
      style={{ background: 'radial-gradient(circle, #00C8FF 0%, #A855F7 55%, transparent 75%)' }}
    />
    <svg
      viewBox="0 0 360 280"
      className="relative w-72 sm:w-80 h-auto drop-shadow-[0_0_28px_rgba(0,200,255,0.3)]"
      fill="none"
      aria-label="Interactive cloud architecture illustration"
    >
      <ellipse cx="180" cy="218" rx="115" ry="22" fill="#07152D" stroke="#FF9900" strokeOpacity="0.65" strokeWidth="2" />
      <ellipse cx="180" cy="218" rx="82" ry="13" stroke="#00C8FF" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 5" />
      <path
        d="M112 162h136a32 32 0 0 0 5-63.6A47 47 0 0 0 163 85a35 35 0 0 0-51 77Z"
        fill="url(#heroFallbackCloud)"
        fillOpacity="0.22"
        stroke="url(#heroFallbackStroke)"
        strokeWidth="2.5"
      />
      <circle cx="80" cy="110" r="10" fill="#14122B" stroke="#00C8FF" strokeWidth="2" />
      <circle cx="282" cy="108" r="10" fill="#14122B" stroke="#A855F7" strokeWidth="2" />
      <circle cx="265" cy="182" r="9" fill="#14122B" stroke="#5CE65C" strokeWidth="2" />
      <circle cx="95" cy="182" r="9" fill="#14122B" stroke="#FF9900" strokeWidth="2" />
      <line x1="90" y1="115" x2="128" y2="132" stroke="#00C8FF" strokeOpacity="0.45" strokeDasharray="4 4" />
      <line x1="272" y1="114" x2="236" y2="132" stroke="#A855F7" strokeOpacity="0.45" strokeDasharray="4 4" />
      <defs>
        <linearGradient id="heroFallbackCloud" x1="88" y1="70" x2="275" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00C8FF" />
          <stop offset="1" stopColor="#A855F7" />
        </linearGradient>
        <linearGradient id="heroFallbackStroke" x1="88" y1="70" x2="275" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00C8FF" />
          <stop offset="0.55" stopColor="#60A5FA" />
          <stop offset="1" stopColor="#A855F7" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

interface CloudClusterProps {
  reducedMotion: boolean;
}

const CloudCluster: React.FC<CloudClusterProps> = ({ reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;
    const targetRotY = state.pointer.x * 0.22;
    const targetRotX = -state.pointer.y * 0.1;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, Math.min(1, delta * 3));
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, Math.min(1, delta * 3));

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.18;
    }
  });

  const cloudPuffs: { pos: [number, number, number]; scale: [number, number, number] }[] = useMemo(
    () => [
      { pos: [0, 0.35, 0], scale: [1.08, 0.92, 0.92] },
      { pos: [-0.95, 0.08, 0.05], scale: [0.78, 0.72, 0.76] },
      { pos: [0.98, 0.1, -0.05], scale: [0.82, 0.74, 0.76] },
      { pos: [-0.42, 0.62, -0.1], scale: [0.72, 0.68, 0.72] },
      { pos: [0.46, 0.56, 0.12], scale: [0.68, 0.64, 0.68] },
      { pos: [0, -0.05, 0.18], scale: [1.25, 0.56, 0.78] },
    ],
    []
  );

  const nodePositions: [number, number, number][] = useMemo(
    () => [
      [-2.1, 0.85, 0.4],   // Compute Server
      [2.15, 0.9, 0.35],   // Database
      [-1.85, -0.45, 0.9], // Shield
      [1.95, -0.4, 0.85],  // Analytics
      [0, 1.55, -0.5],     // Network Core
      [0, -0.65, 1.35],    // Automation
    ],
    []
  );

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      {/* Metallic Technological Platform */}
      <group position={[0, -1.45, 0]}>
        <mesh receiveShadow>
          <cylinderGeometry args={[2.35, 2.55, 0.22, 48]} />
          <meshStandardMaterial color="#0b1b36" metalness={0.82} roughness={0.28} />
        </mesh>
        {/* Fine AWS-inspired orange light ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.12, 0]}>
          <ringGeometry args={[2.12, 2.24, 64]} />
          <meshBasicMaterial color="#FF9900" transparent opacity={0.88} side={THREE.DoubleSide} />
        </mesh>
        {/* Inner electric blue ring */}
        <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.125, 0]}>
          <ringGeometry args={[1.42, 1.48, 48]} />
          <meshBasicMaterial color="#00C8FF" transparent opacity={0.65} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Luminous Floating Cloud */}
      <Float
        speed={reducedMotion ? 0 : 1.8}
        rotationIntensity={reducedMotion ? 0 : 0.08}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        <group position={[0, 0.15, 0]}>
          {cloudPuffs.map((puff, idx) => (
            <mesh key={idx} position={puff.pos} scale={puff.scale}>
              <icosahedronGeometry args={[0.82, 3]} />
              <meshPhysicalMaterial
                color="#0ea5e9"
                emissive="#00C8FF"
                emissiveIntensity={0.35}
                roughness={0.18}
                metalness={0.12}
                transmission={0.25}
                transparent
                opacity={0.9}
              />
            </mesh>
          ))}

          {/* Subtle eco-green sustainability core accent */}
          <mesh position={[0.1, 0.12, 0.65]}>
            <octahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial color="#5CE65C" emissive="#5CE65C" emissiveIntensity={0.7} roughness={0.2} />
          </mesh>
        </group>
      </Float>

      {/* Connection Lines from Cloud Center to Floating Tech Nodes */}
      {nodePositions.map((pos, idx) => (
        <Line
          key={`line-${idx}`}
          points={[
            [0, 0.2, 0],
            pos,
          ]}
          color={idx % 2 === 0 ? '#00C8FF' : '#A855F7'}
          lineWidth={1.2}
          transparent
          opacity={0.42}
        />
      ))}

      {/* Floating Tech Nodes */}
      {/* 1. Compute Server */}
      <Float speed={reducedMotion ? 0 : 2.1} floatIntensity={reducedMotion ? 0 : 0.25}>
        <mesh position={nodePositions[0]}>
          <boxGeometry args={[0.42, 0.56, 0.42]} />
          <meshStandardMaterial color="#14122B" emissive="#00C8FF" emissiveIntensity={0.45} metalness={0.7} roughness={0.25} />
        </mesh>
      </Float>

      {/* 2. Database Cylinder */}
      <Float speed={reducedMotion ? 0 : 2.3} floatIntensity={reducedMotion ? 0 : 0.25}>
        <mesh position={nodePositions[1]}>
          <cylinderGeometry args={[0.26, 0.26, 0.52, 24]} />
          <meshStandardMaterial color="#14122B" emissive="#FF9900" emissiveIntensity={0.45} metalness={0.65} roughness={0.25} />
        </mesh>
      </Float>

      {/* 3. Security Shield Octahedron */}
      <Float speed={reducedMotion ? 0 : 1.9} floatIntensity={reducedMotion ? 0 : 0.22}>
        <mesh position={nodePositions[2]}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial color="#14122B" emissive="#5CE65C" emissiveIntensity={0.5} metalness={0.6} roughness={0.25} />
        </mesh>
      </Float>

      {/* 4. Analytics Node */}
      <Float speed={reducedMotion ? 0 : 2.0} floatIntensity={reducedMotion ? 0 : 0.22}>
        <mesh position={nodePositions[3]}>
          <dodecahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial color="#14122B" emissive="#A855F7" emissiveIntensity={0.5} metalness={0.65} roughness={0.25} />
        </mesh>
      </Float>

      {/* 5. Network Core */}
      <Float speed={reducedMotion ? 0 : 1.7} floatIntensity={reducedMotion ? 0 : 0.2}>
        <mesh position={nodePositions[4]}>
          <sphereGeometry args={[0.24, 20, 20]} />
          <meshStandardMaterial color="#00C8FF" emissive="#00C8FF" emissiveIntensity={0.65} />
        </mesh>
      </Float>

      {/* 6. Automation Ring */}
      <Float speed={reducedMotion ? 0 : 2.2} floatIntensity={reducedMotion ? 0 : 0.2}>
        <mesh position={nodePositions[5]} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[0.24, 0.07, 12, 28]} />
          <meshStandardMaterial color="#FF9900" emissive="#FF9900" emissiveIntensity={0.55} metalness={0.7} roughness={0.2} />
        </mesh>
      </Float>

      {/* Subtle Data Particles */}
      {!reducedMotion && (
        <Sparkles
          count={38}
          scale={[5.5, 3.6, 4.5]}
          size={2.2}
          speed={0.3}
          opacity={0.55}
          color="#00C8FF"
        />
      )}
    </group>
  );
};

export const CloudScene: React.FC = () => {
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
    return <StaticCloudFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticCloudFallback />}>
      <div
        className="relative w-full h-[360px] sm:h-[440px] lg:h-[500px] rounded-3xl border border-[#233957]/80 bg-gradient-to-b from-[#07152D]/60 to-[#020817]/80 overflow-hidden"
        aria-label="Interactive 3D cloud infrastructure visualization"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(0, 200, 255, 0.14), rgba(168, 85, 247, 0.08) 45%, transparent 72%)',
          }}
        />
        <Suspense fallback={<StaticCloudFallback />}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.5, 6.2], fov: 44 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <ambientLight intensity={0.6} />
            <directionalLight position={[4, 6, 5]} intensity={1.4} color="#e0f2fe" />
            <pointLight position={[-4, 2, 3]} intensity={1.6} color="#00C8FF" />
            <pointLight position={[4, 1, -2]} intensity={1.4} color="#A855F7" />
            <pointLight position={[0, -2.5, 2]} intensity={1.2} color="#FF9900" />
            <CloudCluster reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>

        {/* Subtle interactive hint */}
        <div className="pointer-events-none absolute bottom-3 right-4 text-[11px] text-[#A8B4C9]/80 bg-[#020817]/70 px-2.5 py-1 rounded-full border border-[#233957]/60">
          Interactive 3D Cloud Topology
        </div>
      </div>
    </WebGLErrorBoundary>
  );
};

