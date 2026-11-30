import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface CloudModelProps {
  reducedMotion: boolean;
  accentColor: string;
}

export const CloudModel: React.FC<CloudModelProps> = ({ reducedMotion, accentColor }) => {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const puffs = useMemo(
    () => [
      { pos: [0, 0.35, 0] as [number, number, number], scale: [1.05, 0.85, 0.88] as [number, number, number] },
      { pos: [-0.88, 0.08, 0.08] as [number, number, number], scale: [0.76, 0.68, 0.72] as [number, number, number] },
      { pos: [0.9, 0.1, -0.06] as [number, number, number], scale: [0.8, 0.7, 0.72] as [number, number, number] },
      { pos: [-0.4, 0.62, -0.1] as [number, number, number], scale: [0.7, 0.65, 0.68] as [number, number, number] },
      { pos: [0.44, 0.58, 0.12] as [number, number, number], scale: [0.66, 0.62, 0.66] as [number, number, number] },
      { pos: [0, -0.06, 0.16] as [number, number, number], scale: [1.2, 0.52, 0.74] as [number, number, number] },
    ],
    []
  );

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
    }
    if (pulseRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.06;
      pulseRef.current.scale.set(s, s, s);
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.5}
      rotationIntensity={reducedMotion ? 0 : 0.06}
      floatIntensity={reducedMotion ? 0 : 0.28}
    >
      <group ref={groupRef} position={[0, 1.05, 0]}>
        {/* Sculpted Translucent Cloud Core */}
        {puffs.map((p, idx) => (
          <mesh key={`core-${idx}`} position={p.pos} scale={p.scale}>
            <icosahedronGeometry args={[0.78, 2]} />
            <meshPhysicalMaterial
              color="#0ea5e9"
              emissive="#00C8FF"
              emissiveIntensity={0.32}
              roughness={0.22}
              metalness={0.1}
              transmission={0.22}
              transparent
              opacity={0.78}
            />
          </mesh>
        ))}

        {/* Holographic Wireframe Edge Overlay */}
        {puffs.slice(0, 4).map((p, idx) => (
          <mesh key={`wire-${idx}`} position={p.pos} scale={[p.scale[0] * 1.03, p.scale[1] * 1.03, p.scale[2] * 1.03]}>
            <icosahedronGeometry args={[0.78, 1]} />
            <meshBasicMaterial color="#7DD3FC" wireframe transparent opacity={0.28} />
          </mesh>
        ))}

        {/* Subtle Inner Energy Core reacting to selected service accent */}
        <mesh ref={pulseRef} position={[0, 0.18, 0]}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.95}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Vertical Light Beam connecting Cloud to Platform */}
        <mesh position={[0, -0.95, 0]}>
          <cylinderGeometry args={[0.04, 0.14, 1.45, 16]} />
          <meshBasicMaterial color="#00C8FF" transparent opacity={0.35} />
        </mesh>
      </group>
    </Float>
  );
};

