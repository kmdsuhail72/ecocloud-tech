import React, { useState } from 'react';
import {
  Server,
  ArrowUpRight,
  GitBranch,
  ShieldCheck,
  BrainCircuit,
  Headset,
  HardDriveDownload,
  TrendingDown,
  Cloud,
  ArrowRight,
} from 'lucide-react';
import { withBase } from '../../utils/url';

interface EcosystemNode {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  description: string;
  technologies: string[];
  href: string;
}

const ecosystemNodes: EcosystemNode[] = [
  {
    id: 'infrastructure',
    label: 'Cloud Infrastructure',
    icon: Server,
    color: '#00C8FF',
    description:
      'Multi-AZ compute, segmented VPC networking, and repeatable Terraform landing zones built for enterprise reliability.',
    technologies: ['Amazon EC2', 'Amazon VPC', 'AWS Control Tower', 'Terraform'],
    href: '/cloud-services/#compute',
  },
  {
    id: 'migration',
    label: 'Migration',
    icon: ArrowUpRight,
    color: '#FF9900',
    description:
      'Structured discovery, dependency mapping, wave sequencing, and validated cutovers from on-premises to AWS.',
    technologies: ['AWS MGN', 'AWS DMS', 'Landing Zones', 'Rollback Runbooks'],
    href: '/solutions/#core-solutions',
  },
  {
    id: 'devops',
    label: 'DevOps',
    icon: GitBranch,
    color: '#9561FF',
    description:
      'Automated CI/CD pipelines, Docker containers, Kubernetes orchestration, and GitOps release workflows.',
    technologies: ['GitHub Actions', 'Amazon EKS', 'Amazon ECS', 'Docker'],
    href: '/technology-practices/#devops',
  },
  {
    id: 'security',
    label: 'Security',
    icon: ShieldCheck,
    color: '#66E6A0',
    description:
      'Least-privilege IAM governance, KMS encryption, network segmentation, and centralized threat monitoring.',
    technologies: ['AWS IAM', 'AWS KMS', 'Amazon GuardDuty', 'AWS Security Hub'],
    href: '/cloud-services/#security',
  },
  {
    id: 'data-ai',
    label: 'Data & AI',
    icon: BrainCircuit,
    color: '#9561FF',
    description:
      'Governed Amazon S3 data lakes, serverless ETL pipelines, analytical warehousing, and practical AI workflows.',
    technologies: ['Amazon S3', 'AWS Glue', 'Amazon Redshift', 'Amazon Bedrock'],
    href: '/cloud-services/#data-ai',
  },
  {
    id: 'managed',
    label: 'Managed Services',
    icon: Headset,
    color: '#00C8FF',
    description:
      'Ongoing operational stewardship covering OS patching, centralized logging, and structured incident workflows.',
    technologies: ['AWS Systems Manager', 'Amazon CloudWatch', 'AWS CloudTrail'],
    href: '/solutions/#business-enablers',
  },
  {
    id: 'backup-dr',
    label: 'Backup & DR',
    icon: HardDriveDownload,
    color: '#FF9900',
    description:
      'Immutable backup vaults, cross-region replication, and documented recovery drills aligned to RTO/RPO goals.',
    technologies: ['AWS Backup', 'S3 Object Lock', 'Elastic Disaster Recovery'],
    href: '/cloud-services/#disaster-recovery',
  },
  {
    id: 'finops',
    label: 'Cost Optimization',
    icon: TrendingDown,
    color: '#66E6A0',
    description:
      'Tagging governance, compute rightsizing, S3 lifecycle tiering, and Savings Plans evaluation for cloud value.',
    technologies: ['AWS Cost Explorer', 'AWS Budgets', 'Savings Plans', 'Graviton'],
    href: '/solutions/#core-solutions',
  },
];

export const CloudEcosystemShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(ecosystemNodes[0].id);
  const active = ecosystemNodes.find((n) => n.id === activeId) || ecosystemNodes[0];
  const ActiveIcon = active.icon;

  return (
    <section className="relative py-16 sm:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00C8FF] mb-2">
            Interactive Cloud Ecosystem
          </p>
          <h2 className="heading-section font-heading font-bold text-[#F5F9FF] mb-3">
            Connected Cloud Services Engineered as One System
          </h2>
          <p className="text-base sm:text-lg text-[#A7B7CC]">
            Select any capability node to inspect how it connects to your central cloud platform, the AWS technologies involved, and where to explore further.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Central Cloud Hub + 8 Selectable Nodes */}
          <div className="lg:col-span-7 surface-3d-stage rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <img
              src={withBase('/images/digital-cloud-left.jpg')}
              alt=""
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-25"
              loading="lazy"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#020817]/55 via-[#020817]/70 to-[#020817]/90"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute inset-0 bg-cloud-grid opacity-20" aria-hidden="true" />

            {/* Central Cloud Hub */}
            <div className="relative flex flex-col items-center justify-center mb-6">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center border transition-all duration-300 shadow-lg"
                style={{
                  backgroundColor: `${active.color}1F`,
                  borderColor: `${active.color}88`,
                  boxShadow: `0 0 36px -6px ${active.color}66`,
                }}
              >
                <Cloud className="w-9 h-9 text-[#F5F9FF]" aria-hidden="true" />
              </div>
              <span className="mt-2.5 text-xs font-semibold uppercase tracking-widest text-[#A7B7CC]">
                Central Cloud Platform
              </span>
              {/* Animated Connection Pulse Bar */}
              <div
                className="mt-2 h-0.5 w-32 rounded-full transition-colors duration-300"
                style={{
                  background: `linear-gradient(90deg, transparent, ${active.color}, transparent)`,
                }}
                aria-hidden="true"
              />
            </div>

            {/* 8 Selectable Service Nodes */}
            <div
              role="tablist"
              aria-label="Cloud ecosystem services"
              className="relative grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {ecosystemNodes.map((node) => {
                const Icon = node.icon;
                const isSelected = node.id === activeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(node.id)}
                    className={`p-3.5 rounded-2xl text-left transition-all duration-200 border flex flex-col gap-2 ${
                      isSelected
                        ? 'bg-[#14122B] border-[#00C8FF] shadow-[0_0_24px_-6px_rgba(0,200,255,0.45)] -translate-y-0.5'
                        : 'bg-[#071127]/75 border-[#1E324D] hover:border-[#00C8FF]/50'
                    }`}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center border"
                      style={{
                        backgroundColor: `${node.color}18`,
                        borderColor: `${node.color}55`,
                        color: node.color,
                      }}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="font-heading text-xs sm:text-sm font-bold text-[#F5F9FF]">
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Dynamic Detail Panel */}
          <div
            role="tabpanel"
            className="lg:col-span-5 surface-gradient-panel rounded-3xl p-7 sm:p-8 space-y-6"
          >
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center border shrink-0"
                style={{
                  backgroundColor: `${active.color}1E`,
                  borderColor: `${active.color}66`,
                  color: active.color,
                }}
              >
                <ActiveIcon className="w-7 h-7" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#00C8FF]">
                  Selected Capability
                </p>
                <h3 className="font-heading text-2xl font-bold text-[#F5F9FF]">{active.label}</h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#A7B7CC] leading-relaxed">
              {active.description}
            </p>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF9900] mb-2.5">
                Relevant Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {active.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-[#030712]/80 border border-[#1E324D] text-xs font-medium text-[#F5F9FF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <a
                href={withBase(active.href)}
                className="btn-primary px-5 py-3 rounded-xl text-sm inline-flex items-center gap-2"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

