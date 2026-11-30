import React, { useState } from 'react';
import { Calendar, Layers, Cloud, Compass } from 'lucide-react';

interface Milestone {
  id: string;
  label: string;
  title: string;
  summary: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}

const milestones: Milestone[] = [
  {
    id: 'foundation-2015',
    label: '2015',
    title: 'Company Foundation in 2015',
    summary:
      'Ecocloud Services Private Limited was founded in 2015 to help businesses modernize IT operations with dependable infrastructure and software foundations.',
    highlights: [
      'Established core enterprise advisory & IT delivery',
      'Built long-term client relationships grounded in reliability',
    ],
    icon: Calendar,
    accent: '#00C8FF',
  },
  {
    id: 'microsoft-licensing',
    label: 'Phase 02',
    title: 'Initial Microsoft Licensing & Workplace Focus',
    summary:
      'Early engagements centered on Microsoft licensing, productivity platforms, and structured workplace IT deployments for growing organizations.',
    highlights: [
      'Microsoft licensing advisory & governance',
      'Microsoft 365 & identity foundation rollouts',
    ],
    icon: Layers,
    accent: '#FF9900',
  },
  {
    id: 'cloud-expansion',
    label: 'Phase 03',
    title: 'Expansion into Cloud Services',
    summary:
      'Expanded into Amazon Web Services (AWS) infrastructure, cloud migration, backup & disaster recovery, and security-first architectures.',
    highlights: [
      'AWS landing zones & workload migrations',
      'Automated backup, disaster recovery & security controls',
    ],
    icon: Cloud,
    accent: '#9561FF',
  },
  {
    id: 'multi-cloud-consulting',
    label: 'Today',
    title: 'Broader Technology & Multi-Cloud Consulting',
    summary:
      'Today, EcoCloud Tech delivers end-to-end consulting across AWS, Azure, Microsoft 365, Google Cloud, DevOps automation, Data & AI, and FinOps.',
    highlights: [
      'DevOps CI/CD, Kubernetes & Infrastructure as Code',
      'Cost-aware, sustainable cloud engineering',
    ],
    icon: Compass,
    accent: '#66E6A0',
  },
];

export const CompanyTimeline: React.FC = () => {
  const [activeId, setActiveId] = useState(milestones[0].id);
  const active = milestones.find((m) => m.id === activeId) || milestones[0];
  const ActiveIcon = active.icon;

  return (
    <section className="py-14 sm:py-20 bg-[#071127]/45 border-y border-[#1E324D]/70">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9900] mb-2">
            Our Evolution
          </p>
          <h2 className="heading-section font-heading font-bold text-[#F5F9FF]">
            Our Journey Since 2015
          </h2>
        </div>

        {/* Horizontal Milestone Selector */}
        <div
          role="tablist"
          aria-label="Company timeline milestones"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
        >
          {milestones.map((m, idx) => {
            const selected = m.id === activeId;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(m.id)}
                className={`p-4 rounded-2xl text-left border transition-all ${
                  selected
                    ? 'bg-[#14122B] border-[#00C8FF] shadow-[0_0_24px_-6px_rgba(0,200,255,0.4)] -translate-y-0.5'
                    : 'bg-[#030712]/75 border-[#1E324D] hover:border-[#00C8FF]/50'
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: m.accent }}>
                  {m.label}
                </span>
                <p className="font-heading text-sm font-bold text-[#F5F9FF] mt-1 line-clamp-2">
                  {m.title}
                </p>
                <span className="text-[11px] text-[#A7B7CC] mt-1 block">Step 0{idx + 1}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Milestone Detail Panel */}
        <div role="tabpanel" className="surface-gradient-panel rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center border"
                  style={{
                    backgroundColor: `${active.accent}1E`,
                    borderColor: `${active.accent}55`,
                    color: active.accent,
                  }}
                >
                  <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: active.accent }}>
                  {active.label}
                </span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F9FF]">
                {active.title}
              </h3>
              <p className="text-sm sm:text-base text-[#A7B7CC] leading-relaxed">{active.summary}</p>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              {active.highlights.map((hl) => (
                <div
                  key={hl}
                  className="p-3.5 rounded-xl bg-[#030712]/80 border border-[#1E324D] text-xs sm:text-sm text-[#F5F9FF]"
                >
                  {hl}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

