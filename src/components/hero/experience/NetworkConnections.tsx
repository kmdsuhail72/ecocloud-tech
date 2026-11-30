import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import type { CloudServiceNodeData } from '../../../content/cloudExperience';

interface NetworkConnectionsProps {
  nodes: CloudServiceNodeData[];
  selectedId: string | null;
  hoveredId: string | null;
  reducedMotion: boolean;
}

const CLOUD_CENTER: [number, number, number] = [0, 1.05, 0];

const DataPacket: React.FC<{
  from: [number, number, number];
  color: string;
  speedOffset: number;
  active: boolean;
}> = ({ from, color, speedOffset, active }) => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = ((state.clock.elapsedTime * (active ? 0.65 : 0.35) + speedOffset) % 1);
    ref.current.position.set(
      THREE.MathUtils.lerp(from[0], CLOUD_CENTER[0], t),
      THREE.MathUtils.lerp(from[1], CLOUD_CENTER[1], t),
      THREE.MathUtils.lerp(from[2], CLOUD_CENTER[2], t)
    );
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[active ? 0.065 : 0.045, 10, 10]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
};

export const NetworkConnections: React.FC<NetworkConnectionsProps> = ({
  nodes,
  selectedId,
  hoveredId,
  reducedMotion,
}) => {
  return (
    <group>
      {nodes.map((node, idx) => {
        const active = node.id === selectedId || node.id === hoveredId;
        return (
          <React.Fragment key={`conn-${node.id}`}>
            <Line
              points={[node.position, CLOUD_CENTER]}
              color={active ? node.color : '#38BDF8'}
              lineWidth={active ? 2.2 : 1.0}
              transparent
              opacity={active ? 0.9 : 0.32}
            />
            {!reducedMotion && (
              <DataPacket
                from={node.position}
                color={node.color}
                speedOffset={idx * 0.13}
                active={active}
              />
            )}
          </React.Fragment>
        );
      })}
    </group>
  );
};

