import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { cloudExperienceNodes } from '../../../content/cloudExperience';
import { CloudModel } from './CloudModel';
import { CloudPlatform } from './CloudPlatform';
import { ServiceNode } from './ServiceNode';
import { NetworkConnections } from './NetworkConnections';
import { ParticleField } from './ParticleField';
import { CloudCamera } from './CloudCamera';
import { ServiceInformationPanel } from './ServiceInformationPanel';
import { CloudFallback } from './CloudFallback';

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

export const CloudExperience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [inView, setInView] = useState(true);

  const [selectedId, setSelectedId] = useState<string | null>(cloudExperienceNodes[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(0);

  useEffect(() => {
    setMounted(true);

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(motionMq.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionMq.addEventListener('change', onMotionChange);

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      motionMq.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', checkMobile);
      observer.disconnect();
    };
  }, []);

  const selectedNode = cloudExperienceNodes.find((n) => n.id === selectedId) || null;
  const activeAccent = selectedNode?.color || '#00C8FF';

  return (
    <div ref={containerRef} className="space-y-4">
      {/* 3D Canvas Stage */}
      <div className="relative">
        {!mounted || !webglSupported ? (
          <CloudFallback />
        ) : (
          <WebGLErrorBoundary fallback={<CloudFallback />}>
            <div
              className="relative w-full h-[380px] sm:h-[440px] lg:h-[480px] bg-transparent overflow-hidden"
              aria-label="Interactive 3D cloud infrastructure experience"
            >
              <Suspense fallback={<CloudFallback />}>
                <Canvas
                  frameloop={inView ? 'always' : 'demand'}
                  dpr={[1, isMobile ? 1.25 : 1.75]}
                  camera={{ position: [0, 2.1, 7.2], fov: 44 }}
                  gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
                  onPointerMissed={() => setHoveredId(null)}
                >
                  <ambientLight intensity={0.65} />
                  <directionalLight position={[5, 7, 5]} intensity={1.35} color="#e0f2fe" />
                  <pointLight position={[-4, 2, 3]} intensity={1.5} color="#00C8FF" />
                  <pointLight position={[4, 1.5, -3]} intensity={1.3} color="#9561FF" />
                  <pointLight position={[0, -2.2, 3]} intensity={1.2} color="#FF9900" />

                  <CloudModel reducedMotion={reducedMotion} accentColor={activeAccent} />
                  <CloudPlatform reducedMotion={reducedMotion} />
                  <NetworkConnections
                    nodes={cloudExperienceNodes}
                    selectedId={selectedId}
                    hoveredId={hoveredId}
                    reducedMotion={reducedMotion}
                  />

                  {cloudExperienceNodes.map((node) => (
                    <ServiceNode
                      key={node.id}
                      node={node}
                      isSelected={selectedId === node.id}
                      isHovered={hoveredId === node.id}
                      anyHovered={hoveredId !== null}
                      reducedMotion={reducedMotion}
                      onSelect={(id) => setSelectedId(id)}
                      onHover={(id) => setHoveredId(id)}
                    />
                  ))}

                  <ParticleField reducedMotion={reducedMotion} isMobile={isMobile} />
                  <CloudCamera
                    selectedNode={selectedNode}
                    zoomLevel={zoomLevel}
                    reducedMotion={reducedMotion}
                  />
                </Canvas>
              </Suspense>

              {/* Accessible Zoom & Reset Controls */}
              <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 z-10">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(2, z + 1))}
                  aria-label="Zoom in 3D cloud scene"
                  className="p-2 rounded-lg bg-[#030712]/80 border border-[#1E324D] text-[#A7B7CC] hover:text-[#F5F9FF] hover:border-[#00C8FF] transition-colors"
                >
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(-2, z - 1))}
                  aria-label="Zoom out 3D cloud scene"
                  className="p-2 rounded-lg bg-[#030712]/80 border border-[#1E324D] text-[#A7B7CC] hover:text-[#F5F9FF] hover:border-[#00C8FF] transition-colors"
                >
                  <ZoomOut className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoomLevel(0);
                    setSelectedId(null);
                  }}
                  aria-label="Reset 3D camera view"
                  className="p-2 rounded-lg bg-[#030712]/80 border border-[#1E324D] text-[#A7B7CC] hover:text-[#F5F9FF] hover:border-[#00C8FF] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="pointer-events-none absolute bottom-3 left-4 text-[11px] text-[#A7B7CC] bg-[#030712]/75 px-3 py-1 rounded-full border border-[#1E324D]">
                Drag to rotate • Click any node to inspect
              </div>
            </div>
          </WebGLErrorBoundary>
        )}
      </div>

      {/* Floating Glass Service Highlights (non-overlapping, interactive) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[
          {
            id: 'aws-infrastructure',
            title: 'Cloud Infrastructure',
            sub: 'Compute · Storage · Networking',
            accent: '#00C8FF',
          },
          {
            id: 'cloud-security',
            title: 'Security',
            sub: 'Identity · Encryption · Monitoring',
            accent: '#5CE65C',
          },
          {
            id: 'devops-automation',
            title: 'DevOps',
            sub: 'CI/CD · Containers · Automation',
            accent: '#A855F7',
          },
        ].map((pill) => {
          const isSelected = selectedId === pill.id;
          return (
            <button
              key={pill.id}
              type="button"
              onClick={() => setSelectedId(pill.id)}
              className={`eco-glass-secondary eco-glass-interactive px-3.5 py-2.5 text-left transition-all ${
                isSelected ? 'border-[#00C8FF]/70 bg-[#14122B]/85' : ''
              }`}
            >
              <span
                className="block text-xs font-bold text-white"
                style={{ color: isSelected ? pill.accent : '#FFFFFF' }}
              >
                {pill.title}
              </span>
              <span className="block text-[11px] text-[#B8C4D8] mt-0.5">{pill.sub}</span>
            </button>
          );
        })}
      </div>

      {/* Accessible Service Node Selector Strip (Keyboard & Mobile Friendly) */}
      <div
        role="tablist"
        aria-label="Select cloud service node"
        className="flex flex-wrap gap-1.5"
      >
        {cloudExperienceNodes.map((node) => {
          const active = selectedId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(node.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                active
                  ? 'bg-[#14122B] text-[#F5F9FF] border-[#00C8FF] shadow-[0_0_14px_-4px_rgba(0,200,255,0.45)]'
                  : 'bg-[#071127]/80 text-[#A7B7CC] border-[#1E324D] hover:text-[#F5F9FF] hover:border-[#00C8FF]/50'
              }`}
            >
              {node.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Interactive Service Information Panel */}
      {selectedNode && (
        <ServiceInformationPanel
          service={selectedNode}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
};

