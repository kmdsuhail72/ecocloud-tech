import React, { useState } from 'react';
import { industrySolutions } from '../../content/industries';
import {
  Factory,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Car,
  Code2,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { withBase } from '../../utils/url';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Factory,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Car,
  Code2,
};

export const IndustryExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState(industrySolutions[0].id);
  const current = industrySolutions.find((i) => i.id === selectedId) || industrySolutions[0];
  const ActiveIcon = iconMap[current.icon] || Factory;

  return (
    <section className="py-16 sm:py-24 bg-[#07152D]/45 border-y border-[#233957]/60">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9900] mb-2">
            Interactive Explorer
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-3">
            Explore Solutions Designed for Your Industry.
          </h2>
          <p className="text-base text-[#A8B4C9]">
            Compare sector-specific challenges, AWS service recommendations, and our engineering approach.
          </p>
        </div>

        {/* Mobile Accessible Selector */}
        <div className="md:hidden mb-6">
          <label htmlFor="industry-mobile-select" className="block text-xs font-semibold text-[#A8B4C9] mb-2">
            Select an Industry
          </label>
          <select
            id="industry-mobile-select"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#020817] border border-[#233957] text-sm text-white focus:border-[#00C8FF] focus:outline-none"
          >
            {industrySolutions.map((ind) => (
              <option key={ind.id} value={ind.id}>
                {ind.name}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop Horizontal Tabs */}
        <div
          role="tablist"
          aria-label="Select industry sector"
          className="hidden md:flex flex-wrap gap-2 mb-8 p-1.5 rounded-2xl bg-[#020817]/75 border border-[#233957]"
        >
          {industrySolutions.map((ind) => {
            const isSelected = ind.id === selectedId;
            const TabIcon = iconMap[ind.icon] || Factory;
            return (
              <button
                key={ind.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="industry-explorer-panel"
                onClick={() => setSelectedId(ind.id)}
                className={`flex-1 min-w-[140px] px-4 py-2.5 rounded-xl text-xs lg:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all ${
                  isSelected
                    ? 'bg-[#14122B] text-white border border-[#00C8FF]/60 shadow-[0_0_20px_-6px_rgba(0,200,255,0.4)]'
                    : 'text-[#A8B4C9] hover:text-white border border-transparent'
                }`}
              >
                <TabIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{ind.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Panel */}
        <div
          id="industry-explorer-panel"
          role="tabpanel"
          className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 transition-all duration-300"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center border shrink-0"
                  style={{
                    backgroundColor: `${current.accentColor}1A`,
                    borderColor: `${current.accentColor}55`,
                    color: current.accentColor,
                  }}
                >
                  <ActiveIcon className="w-7 h-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#00C8FF]">
                    {current.name}
                  </p>
                  <h3 className="font-heading text-2xl font-bold text-white">{current.cardTitle}</h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#A8B4C9] leading-relaxed">{current.description}</p>

              <div className="p-4 rounded-2xl bg-[#020817]/75 border border-[#233957]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5CE65C] mb-1.5">
                  Proposed Cloud Approach
                </p>
                <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">{current.cloudApproach}</p>
              </div>

              {current.complianceNote && (
                <p className="text-xs text-[#94A3B8] border-l-2 border-[#5CE65C]/60 pl-3">
                  {current.complianceNote}
                </p>
              )}

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={withBase(`/industries/${current.slug}/`)}
                  className="btn-primary px-5 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2"
                >
                  <span>View {current.name} Solutions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={withBase(`/contact/?interest=${encodeURIComponent(current.name)}`)}
                  className="btn-secondary px-5 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2"
                >
                  <span>Consult on {current.name}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-[#020817]/70 border border-[#233957]">
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF9900] mb-3.5">
                  <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                  <span>Key Business Challenges</span>
                </h4>
                <ul className="space-y-3">
                  {current.challenges.map((ch) => (
                    <li key={ch} className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF9900] mt-2 shrink-0" aria-hidden="true" />
                      <span>{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-[#020817]/70 border border-[#233957] flex flex-col justify-between">
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00C8FF] mb-3.5">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Core Cloud Services</span>
                  </h4>
                  <ul className="space-y-2 mb-5">
                    {current.keyServices.map((svc) => (
                      <li key={svc} className="text-xs sm:text-sm text-[#E2E8F0] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#5CE65C] shrink-0" aria-hidden="true" />
                        <span>{svc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A8B4C9] mb-2">
                    Relevant AWS Technologies
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {current.awsServices.map((aws) => (
                      <span
                        key={aws}
                        className="px-2.5 py-1 rounded-md bg-[#14122B] border border-[#233957] text-[11px] text-white"
                      >
                        {aws}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

