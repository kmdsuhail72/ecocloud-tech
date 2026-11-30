import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import type { CloudServiceNodeData } from '../../../content/cloudExperience';

interface ServiceNodeProps {
  node: CloudServiceNodeData;
  isSelected: boolean;
  isHovered: boolean;
  anyHovered: boolean;
  reducedMotion: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

export const ServiceNode: React.FC<ServiceNodeProps> = ({
  node,
  isSelected,
  isHovered,
  anyHovered,
  reducedMotion,
  onSelect,
  onHover,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const targetScale = isSelected ? 1.24 : isHovered ? 1.15 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), Math.min(1, delta * 8));
    if (!reducedMotion) {
      meshRef.current.rotation.y += delta * (isHovered || isSelected ? 0.8 : 0.3);
    }
  });

  const dimmed = anyHovered && !isHovered && !isSelected;
  const emissiveIntensity = isSelected ? 1.05 : isHovered ? 0.85 : dimmed ? 0.18 : 0.48;

  const renderGeometry = () => {
    switch (node.geometryType) {
      case 'box':
        return <boxGeometry args={[0.38, 0.44, 0.38]} />;
      case 'octahedron':
        return <octahedronGeometry args={[0.28, 0]} />;
      case 'dodecahedron':
        return <dodecahedronGeometry args={[0.26, 0]} />;
      case 'torus':
        return <torusGeometry args={[0.22, 0.08, 12, 24]} />;
      case 'shield':
        return <octahedronGeometry args={[0.28, 1]} />;
      case 'cylinder':
        return <cylinderGeometry args={[0.22, 0.22, 0.42, 20]} />;
      case 'icosahedron':
        return <icosahedronGeometry args={[0.26, 0]} />;
      case 'cone':
        return <coneGeometry args={[0.24, 0.44, 20]} />;
      default:
        return <boxGeometry args={[0.34, 0.34, 0.34]} />;
    }
  };

  return (
    <Float speed={reducedMotion ? 0 : 1.7} floatIntensity={reducedMotion ? 0 : 0.2}>
      <group position={node.position}>
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(node.id);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
            onHover(node.id);
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'auto';
            onHover(null);
          }}
        >
          {renderGeometry()}
          <meshStandardMaterial
            color="#14122B"
            emissive={node.color}
            emissiveIntensity={emissiveIntensity}
            metalness={0.68}
            roughness={0.22}
            transparent
            opacity={dimmed ? 0.45 : 0.96}
          />
        </mesh>

        {/* Selection Ring */}
        {(isSelected || isHovered) && (
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]}>
            <ringGeometry args={[0.32, 0.38, 32]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.85} side={THREE.DoubleSide} />
          </mesh>
        )}

        {/* Tooltip / Label */}
        <Html center distanceFactor={9} position={[0, -0.5, 0]} style={{ pointerEvents: 'none' }}>
          <div
            className={`px-2.5 py-1 rounded-full border text-[10px] font-semibold whitespace-nowrap transition-all ${
              isSelected || isHovered
                ? 'bg-[#030712]/95 text-[#F5F9FF] border-[#00C8FF] shadow-[0_0_16px_rgba(0,200,255,0.4)] scale-105'
                : dimmed
                ? 'bg-[#030712]/60 text-[#A7B7CC]/60 border-[#1E324D]/50'
                : 'bg-[#030712]/85 text-[#F5F9FF] border-[#1E324D]'
            }`}
          >
            {node.shortLabel}
          </div>
        </Html>
      </group>
    </Float>
  );
};

