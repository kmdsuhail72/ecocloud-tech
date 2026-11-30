import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CloudPlatformProps {
  reducedMotion: boolean;
}

export const CloudPlatform: React.FC<CloudPlatformProps> = ({ reducedMotion }) => {
  const upperRingRef = useRef<THREE.Mesh>(null);
  const lowerRingRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (upperRingRef.current) upperRingRef.current.rotation.z += delta * 0.14;
    if (lowerRingRef.current) lowerRingRef.current.rotation.z -= delta * 0.1;
  });

  return (
    <group position={[0, -0.85, 0]}>
      {/* Central Illuminated Pedestal */}
      <mesh position={[0, 0.52, 0]}>
        <boxGeometry args={[0.65, 0.18, 0.65]} />
        <meshStandardMaterial color="#0f172a" emissive="#00C8FF" emissiveIntensity={0.35} metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Tier 1 (Upper): Electric Blue Metallic Platform */}
      <group position={[0, 0.35, 0]}>
        <mesh receiveShadow>
          <cylinderGeometry args={[2.1, 2.25, 0.1, 56]} />
          <meshStandardMaterial color="#071127" metalness={0.84} roughness={0.26} />
        </mesh>
        <mesh ref={upperRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
          <ringGeometry args={[1.95, 2.06, 64]} />
          <meshBasicMaterial color="#00C8FF" transparent opacity={0.82} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Tier 2 (Middle): Digital Purple Deck */}
      <group position={[0, -0.15, 0]}>
        <mesh>
          <cylinderGeometry args={[2.75, 2.88, 0.09, 56]} />
          <meshStandardMaterial color="#0c1026" metalness={0.82} roughness={0.3} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.055, 0]}>
          <ringGeometry args={[2.62, 2.71, 64]} />
          <meshBasicMaterial color="#9561FF" transparent opacity={0.72} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Tier 3 (Lower): AWS Orange Orbital Base */}
      <group position={[0, -0.7, 0]}>
        <mesh>
          <cylinderGeometry args={[3.45, 3.6, 0.08, 64]} />
          <meshStandardMaterial color="#030712" metalness={0.8} roughness={0.35} />
        </mesh>
        <mesh ref={lowerRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
          <ringGeometry args={[3.28, 3.38, 64]} />
          <meshBasicMaterial color="#FF9900" transparent opacity={0.8} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Subtle Floor Grid */}
      <gridHelper args={[12, 24, '#1E324D', '#0B172B']} position={[0, -0.82, 0]} />
    </group>
  );
};

