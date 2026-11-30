import React from 'react';
import { Sparkles } from '@react-three/drei';

interface ParticleFieldProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({ reducedMotion, isMobile }) => {
  if (reducedMotion) return null;

  return (
    <Sparkles
      count={isMobile ? 18 : 48}
      scale={[8.5, 5.2, 8.5]}
      size={isMobile ? 1.8 : 2.3}
      speed={0.28}
      opacity={0.48}
      color="#00C8FF"
    />
  );
};

