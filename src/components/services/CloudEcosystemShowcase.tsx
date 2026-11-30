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
  ArrowRight,
  Check,
} from 'lucide-react';
import { withBase } from '../../utils/url';

interface EcosystemNode {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  outcomes: string[];
  technologies: string[];
  href: string;
}

const ecosystemNodes: EcosystemNode[] = [
  {
    id: 'infrastructure',
    label: 'Cloud Infrastructure',
    icon: Server,
    description:
      'Multi-AZ compute, segmented VPC networking, and repeatable Terraform landing zones built for enterprise reliability.',
    outcomes: ['Multi-AZ fault tolerance', 'Standardized AWS account guardrails', 'Zero manual console drift'],
    technologies: ['Amazon EC2', 'Amazon VPC', 'AWS Control Tower', 'Terraform'],
    href: '/cloud-services/#compute',
  },
  {
    id: 'migration',
    label: 'Cloud Migration',
    icon: ArrowUpRight,
    description:
      'Structured discovery, dependency mapping, wave sequencing, and validated cutovers from on-premises to AWS.',
    outcomes: ['Predictable wave scheduling', 'Pre-tested rollback runbooks', 'Minimal operational disruption'],
    technologies: ['AWS MGN', 'AWS DMS', 'Landing Zones', 'Amazon S3'],
    href: '/solutions/#core-solutions',
  },
  {
    id: 'devops',
    label: 'DevOps & Automation',
    icon: GitBranch,
    description:
      'Automated CI/CD pipelines, Docker containers, Kubernetes orchestration, and GitOps release workflows.',
    outcomes: ['Repeatable build & release gates', 'Automated security scanning', 'Consistent staging/prod parity'],
    technologies: ['GitHub Actions', 'Amazon EKS', 'Amazon ECS', 'Docker'],
    href: '/technology-practices/#devops',
  },
  {
    id: 'security',
    label: 'Cloud Security',
    icon: ShieldCheck,
    description:
      'Least-privilege IAM governance, KMS encryption, network segmentation, and centralized threat monitoring.',
    outcomes: ['Role-based federated access', 'Encryption at rest and in transit', 'Centralized audit logging'],
    technologies: ['AWS IAM', 'AWS KMS', 'Amazon GuardDuty', 'AWS Security Hub'],
    href: '/cloud-services/#security',
  },
  {
    id: 'data-ai',
    label: 'Data Analytics & AI',
    icon: BrainCircuit,
    description:
      'Governed Amazon S3 data lakes, serverless ETL pipelines, analytical warehousing, and practical AI workflows.',
    outcomes: ['Unified reporting datasets', 'Offloaded transactional DB pressure', 'Governed private data access'],
    technologies: ['Amazon S3', 'AWS Glue', 'Amazon Redshift', 'Amazon Bedrock'],
    href: '/cloud-services/#data-ai',
  },
  {
    id: 'managed',
    label: 'Managed Cloud Services',
    icon: Headset,
    description:
      'Ongoing operational stewardship covering OS patching, centralized logging, and structured incident workflows.',
    outcomes: ['Scheduled patch hygiene', 'Actionable alerting thresholds', 'Clear operational runbooks'],
    technologies: ['AWS Systems Manager', 'Amazon CloudWatch', 'AWS CloudTrail'],
    href: '/solutions/#business-enablers',
  },
  {
    id: 'backup-dr',
    label: 'Backup & Disaster Recovery',
    icon: HardDriveDownload,
    description:
      'Immutable backup vaults, cross-region replication, and documented recovery drills aligned to RTO/RPO goals.',
    outcomes: ['Ransomware-resilient retention', 'Documented failover procedures', 'Regular restoration verification'],
    technologies: ['AWS Backup', 'S3 Object Lock', 'Elastic Disaster Recovery'],
    href: '/cloud-services/#disaster-recovery',
  },
  {
    id: 'finops',
    label: 'Cost Optimization & FinOps',
    icon: TrendingDown,
    description:
      'Tagging governance, compute rightsizing, S3 lifecycle tiering, and Savings Plans evaluation for cloud value.',
    outcomes: ['Clear cost attribution by team', 'Elimination of idle compute', 'Proactive budget alerts'],
    technologies: ['AWS Cost Explorer', 'AWS Budgets', 'Savings Plans', 'Graviton'],
    href: '/solutions/#core-solutions',
  },
];

export const CloudEcosystemShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(ecosystemNodes[0].id);
  const active = ecosystemNodes.find((n) => n.id === activeId) || ecosystemNodes[0];
  const ActiveIcon = active.icon;

  return (
    <section className="py-16 sm:py-24 bg-[var(--bg-secondary)] border-b border-[var(--border-theme)]">
      <div className="eco-container">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)] mb-2">
            Core Capabilities
          </p>
          <h2 className="heading-section font-heading font-bold text-[var(--text-primary)] mb-3">
            Cloud Services Built Around Practical Engineering
          </h2>
          <p className="text-base text-[var(--text-secondary)]">
            Select a practice area to review its deliverables, AWS technologies, and business focus.
          </p>
        </div>

        {/* Clean Two-Column Consulting Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--border-theme)] rounded-2xl overflow-hidden bg-[var(--bg-main)]">
          {/* Left: Interactive Practice List */}
          <div
            role="tablist"
            aria-label="Cloud service capabilities"
            className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--border-theme)] divide-y divide-[var(--border-theme)]"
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
                  className={`w-full px-5 py-4 text-left flex items-center justify-between gap-3 transition-colors ${
                    isSelected
                      ? 'bg-[var(--bg-secondary)] border-l-2 border-l-[var(--accent-primary)]'
                      : 'hover:bg-[var(--bg-secondary)]/60'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-heading text-sm font-semibold truncate ${
                        isSelected ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {node.label}
                    </span>
                  </span>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'text-[var(--accent-primary)] translate-x-0.5' : 'text-[var(--text-secondary)]/50'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Editorial Detail Panel */}
          <div role="tabpanel" className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-theme)] flex items-center justify-center text-[var(--accent-primary)]">
                  <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
                  {active.label}
                </h3>
              </div>

              <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
                {active.description}
              </p>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-3">
                  Key Focus Areas
                </p>
                <ul className="space-y-2">
                  {active.outcomes.map((o) => (
                    <li key={o} className="flex items-center gap-2.5 text-sm text-[var(--text-primary)]">
                      <Check className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2.5">
                  Technologies Implemented
                </p>
                <div className="flex flex-wrap gap-2">
                  {active.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-theme)] text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-theme)]">
              <a
                href={withBase(active.href)}
                className="btn-primary px-5 py-3 rounded-lg text-sm inline-flex items-center gap-2"
              >
                <span>Explore {active.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
