import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { CloudServiceNodeData } from '../../../content/cloudExperience';

interface CloudCameraProps {
  selectedNode: CloudServiceNodeData | null;
  zoomLevel: number;
  reducedMotion: boolean;
}

export const CloudCamera: React.FC<CloudCameraProps> = ({
  selectedNode,
  zoomLevel,
  reducedMotion,
}) => {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const targetLookAt = useRef(new THREE.Vector3(0, 0.2, 0));

  useEffect(() => {
    if (selectedNode) {
      targetLookAt.current.set(
        selectedNode.position[0] * 0.35,
        selectedNode.position[1] * 0.4 + 0.15,
        selectedNode.position[2] * 0.35
      );
    } else {
      targetLookAt.current.set(0, 0.2, 0);
    }
  }, [selectedNode]);

  useFrame((_, delta) => {
    if (controlsRef.current) {
      const lerpSpeed = reducedMotion ? 1 : Math.min(1, delta * 3.5);
      controlsRef.current.target.lerp(targetLookAt.current, lerpSpeed);
      controlsRef.current.update();
    }

    // Controlled zoom distance from accessible +/- buttons without hijacking page scroll
    const desiredDist = THREE.MathUtils.clamp(7.4 - zoomLevel * 0.9, 4.6, 9.5);
    const currentDist = camera.position.length();
    if (Math.abs(currentDist - desiredDist) > 0.02) {
      const nextDist = THREE.MathUtils.lerp(currentDist, desiredDist, reducedMotion ? 1 : Math.min(1, delta * 4));
      camera.position.setLength(nextDist);
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableZoom={false}
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      minPolarAngle={Math.PI / 4.2}
      maxPolarAngle={Math.PI / 2.25}
      rotateSpeed={0.55}
    />
  );
};

