import React, { useState } from 'react';
import { industrySolutions } from '../../content/industries';
import { ArrowRight, HardDrive, ShieldCheck, Activity, Layers } from 'lucide-react';

export const IndustryArchitecture: React.FC = () => {
  const [selectedId, setSelectedId] = useState(industrySolutions[3].id); // Default to Retail or first
  const current = industrySolutions.find((i) => i.id === selectedId) || industrySolutions[0];

  return (
    <section className="py-16 sm:py-24 bg-[#07152D]/45 border-y border-[#233957]/60">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00C8FF] mb-2">
              Reference Architectures
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-3">
              Cloud Architecture Built Around Business Needs.
            </h2>
            <p className="text-base text-[#A8B4C9]">
              Select an industry to inspect a technically coherent AWS reference architecture flow and its supporting security, storage, and monitoring layers.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {industrySolutions.map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedId(ind.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  ind.id === selectedId
                    ? 'bg-[#00C8FF] text-[#020817]'
                    : 'bg-[#020817]/80 border border-[#233957] text-[#A8B4C9] hover:text-white hover:border-[#00C8FF]/60'
                }`}
              >
                {ind.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#233957]">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-[#00C8FF]" aria-hidden="true" />
              <h3 className="font-heading text-xl font-bold text-white">
                {current.name} — Reference AWS Architecture
              </h3>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-[#14122B] border border-[#233957] text-[#A8B4C9]">
              Illustrative Pattern
            </span>
          </div>

          {/* Architecture Node Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {current.architectureFlow.map((node, idx) => (
              <div key={node.label} className="relative flex items-center">
                <div className="w-full h-full p-4 rounded-2xl bg-[#020817]/85 border border-[#233957] hover:border-[#00C8FF]/60 transition-colors flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono text-[#FF9900]">0{idx + 1}</span>
                    <p className="font-heading text-sm font-bold text-white mt-1">{node.label}</p>
                  </div>
                  <p className="text-xs text-[#A8B4C9] mt-2">{node.role}</p>
                </div>
                {idx < current.architectureFlow.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block w-4 h-4 text-[#00C8FF] shrink-0 mx-1"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Supporting Layers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-[#020817]/65 border border-[#233957]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00C8FF] mb-1.5">
                <HardDrive className="w-4 h-4" aria-hidden="true" />
                <span>Storage & Backup</span>
              </div>
              <p className="text-xs sm:text-sm text-[#E2E8F0]">{current.architectureSupporting.storage}</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#020817]/65 border border-[#233957]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5CE65C] mb-1.5">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Security Controls</span>
              </div>
              <p className="text-xs sm:text-sm text-[#E2E8F0]">{current.architectureSupporting.security}</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#020817]/65 border border-[#233957]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A855F7] mb-1.5">
                <Activity className="w-4 h-4" aria-hidden="true" />
                <span>Monitoring & Operations</span>
              </div>
              <p className="text-xs sm:text-sm text-[#E2E8F0]">{current.architectureSupporting.monitoring}</p>
            </div>
          </div>

          {/* Accessible Text Summary */}
          <p className="text-xs sm:text-sm text-[#A8B4C9] border-t border-[#233957]/70 pt-4 leading-relaxed">
            <strong className="text-white">Architecture Walkthrough:</strong> {current.architectureSummary}
          </p>
        </div>
      </div>
    </section>
  );
};

