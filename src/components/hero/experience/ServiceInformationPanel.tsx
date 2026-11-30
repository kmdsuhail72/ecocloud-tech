import React from 'react';
import {
  Cloud,
  Server,
  Globe,
  GitBranch,
  ShieldCheck,
  Database,
  BrainCircuit,
  HardDriveDownload,
  ArrowRight,
  CheckCircle2,
  X,
} from 'lucide-react';
import type { CloudServiceNodeData } from '../../../content/cloudExperience';
import { withBase } from '../../../utils/url';

interface ServiceInformationPanelProps {
  service: CloudServiceNodeData;
  onClose: () => void;
}

const iconMap: Record<CloudServiceNodeData['iconKey'], React.ComponentType<{ className?: string }>> = {
  Cloud,
  Server,
  Globe,
  GitBranch,
  ShieldCheck,
  Database,
  BrainCircuit,
  HardDriveDownload,
};

export const ServiceInformationPanel: React.FC<ServiceInformationPanelProps> = ({
  service,
  onClose,
}) => {
  const Icon = iconMap[service.iconKey] || Cloud;

  return (
    <div
      role="region"
      aria-label={`${service.title} details`}
      className="surface-card-elevated rounded-2xl p-5 sm:p-6 border border-[#00C8FF]/45 shadow-2xl transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0"
            style={{
              backgroundColor: `${service.color}1E`,
              borderColor: `${service.color}66`,
              color: service.color,
            }}
          >
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#00C8FF]">
              Cloud Service Node
            </p>
            <h3 className="font-heading text-lg font-bold text-[#F5F9FF]">{service.title}</h3>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${service.title} details`}
          className="p-1.5 rounded-lg border border-[#1E324D] text-[#A7B7CC] hover:text-[#F5F9FF] hover:border-[#00C8FF] transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <p className="text-xs sm:text-sm text-[#A7B7CC] leading-relaxed mb-4">
        {service.description}
      </p>

      <div className="mb-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF9900] mb-2">
          Technologies
        </p>
        <div className="flex flex-wrap gap-1.5">
          {service.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-[#030712]/80 border border-[#1E324D] text-[11px] text-[#F5F9FF]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#66E6A0] mb-2">
          Business Benefits
        </p>
        <ul className="space-y-1.5">
          {service.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2 text-xs text-[#F5F9FF]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#66E6A0] mt-0.5 shrink-0" aria-hidden="true" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={withBase(service.href)}
        className="btn-primary w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm inline-flex items-center justify-center gap-2"
      >
        <span>{service.ctaLabel}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </div>
  );
};

