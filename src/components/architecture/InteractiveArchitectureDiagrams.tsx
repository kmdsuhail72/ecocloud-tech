import React, { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';

interface DiagramNode {
  id: string;
  label: string;
  sub: string;
  tooltip: string;
}

interface ArchitecturePattern {
  id: string;
  title: string;
  category: string;
  summary: string;
  nodes: DiagramNode[];
}

const patterns: ArchitecturePattern[] = [
  {
    id: 'three-tier',
    title: 'Three-Tier AWS Architecture',
    category: 'Web & SaaS Scale',
    summary: 'Edge-cached, load-balanced compute isolated in private subnets with Multi-AZ relational persistence.',
    nodes: [
      { id: 'users', label: 'Users', sub: 'HTTPS', tooltip: 'End users accessing web and API endpoints over TLS.' },
      { id: 'cf', label: 'CloudFront', sub: 'Edge CDN', tooltip: 'Caches static assets globally and terminates edge HTTPS.' },
      { id: 'alb', label: 'Load Balancer', sub: 'Multi-AZ', tooltip: 'Distributes traffic evenly across healthy compute targets.' },
      { id: 'app', label: 'Application Tier', sub: 'Private VPC', tooltip: 'Auto-scaling EC2 or ECS/EKS containers in private subnets.' },
      { id: 'db', label: 'Database', sub: 'RDS Multi-AZ', tooltip: 'Isolated relational database with synchronous standby failover.' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps CI/CD',
    category: 'Automated Delivery',
    summary: 'Repeatable Git-to-production pipeline embedding automated security scans and observability.',
    nodes: [
      { id: 'code', label: 'Source Code', sub: 'Git & PRs', tooltip: 'Version-controlled application code and Terraform IaC.' },
      { id: 'build', label: 'Build', sub: 'Containers', tooltip: 'Builds immutable Docker images and reproducible artifacts.' },
      { id: 'scan', label: 'Security Scan', sub: 'DevSecOps', tooltip: 'Runs SAST, dependency checks, and image vulnerability scans.' },
      { id: 'test', label: 'Test', sub: 'Automated QA', tooltip: 'Executes unit, integration, and IaC plan validation.' },
      { id: 'deploy', label: 'Deploy', sub: 'Rolling / Blue-Green', tooltip: 'Zero-downtime release to ECS, EKS, or serverless targets.' },
      { id: 'monitor', label: 'Monitor', sub: 'Observability', tooltip: 'Tracks CloudWatch metrics, logs, and rollback triggers.' },
    ],
  },
  {
    id: 'nas-s3',
    title: 'NAS Backup to S3',
    category: 'Backup & Resilience',
    summary: 'Encrypted off-site backup replacing tape and local NAS replication with lifecycle-tiered S3 storage.',
    nodes: [
      { id: 'nas', label: 'On-Premises NAS', sub: 'File Shares', tooltip: 'Local enterprise file servers and shared volumes.' },
      { id: 'transfer', label: 'Secure Transfer', sub: 'DataSync / TLS', tooltip: 'Bandwidth-controlled encrypted replication to AWS.' },
      { id: 's3', label: 'Amazon S3', sub: 'KMS + Object Lock', tooltip: 'Durable object storage with immutability protection.' },
      { id: 'lifecycle', label: 'Lifecycle Storage', sub: 'Glacier Tiers', tooltip: 'Automated transitions to lower-cost archival storage.' },
      { id: 'recovery', label: 'Recovery', sub: 'Tested Drills', tooltip: 'Verified file-level and full-volume restoration runbooks.' },
    ],
  },
  {
    id: 'data-eng',
    title: 'Data Engineering',
    category: 'Analytics & AI',
    summary: 'Consolidating siloed operational exports into a governed S3 data lake and analytical warehouse.',
    nodes: [
      { id: 'sources', label: 'Sources', sub: 'ERP / Apps', tooltip: 'Transactional databases, SaaS APIs, and operational files.' },
      { id: 'ingest', label: 'Ingestion', sub: 'Glue / DMS', tooltip: 'Incremental batch and streaming data ingestion.' },
      { id: 'lake', label: 'Data Lake', sub: 'Amazon S3', tooltip: 'Raw, cleansed, and curated partitioned S3 storage zones.' },
      { id: 'process', label: 'Processing', sub: 'ETL & Catalog', tooltip: 'Serverless transformation and schema governance.' },
      { id: 'analytics', label: 'Analytics', sub: 'Redshift / BI', tooltip: 'Fast SQL querying and executive reporting dashboards.' },
    ],
  },
  {
    id: 'm365-sec',
    title: 'Microsoft 365 Security',
    category: 'Modern Workplace',
    summary: 'Zero-trust identity, conditional access policies, and continuous monitoring for Microsoft 365.',
    nodes: [
      { id: 'u', label: 'Users', sub: 'Hybrid Workforce', tooltip: 'Employees accessing mail, files, and Teams from anywhere.' },
      { id: 'entra', label: 'Entra ID', sub: 'Identity Core', tooltip: 'Centralized SSO, MFA, and identity lifecycle governance.' },
      { id: 'ca', label: 'Conditional Access', sub: 'Policy Gate', tooltip: 'Evaluates device posture, location, and session risk.' },
      { id: 'm365', label: 'Microsoft 365', sub: 'Protected Apps', tooltip: 'Exchange, SharePoint, OneDrive, and Teams collaboration.' },
      { id: 'secmon', label: 'Security Monitoring', sub: 'Audit & Alerts', tooltip: 'Centralized sign-in auditing and anomalous activity alerts.' },
    ],
  },
];

export const InteractiveArchitectureDiagrams: React.FC = () => {
  const [activePatternId, setActivePatternId] = useState(patterns[0].id);
  const current = patterns.find((p) => p.id === activePatternId) || patterns[0];
  const [activeNodeId, setActiveNodeId] = useState(current.nodes[0].id);

  const handleSelectPattern = (id: string) => {
    setActivePatternId(id);
    const next = patterns.find((p) => p.id === id) || patterns[0];
    setActiveNodeId(next.nodes[0].id);
  };

  const activeNode = current.nodes.find((n) => n.id === activeNodeId) || current.nodes[0];

  return (
    <section className="py-16 sm:py-24 border-b border-[var(--border-theme)]">
      <div className="eco-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)] mb-2">
              Reference Blueprints
            </p>
            <h2 className="heading-section font-heading font-bold text-[var(--text-primary)] mb-3">
              How Ecocloud Tech Architectures Work
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Switch between architecture blueprints and select any stage to inspect its role in the end-to-end flow.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {patterns.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPattern(p.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors border ${
                  p.id === activePatternId
                    ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                    : 'bg-[var(--bg-secondary)] border-[var(--border-theme)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border-theme)] bg-[var(--bg-secondary)] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-theme)]">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                {current.category}
              </span>
              <h3 className="font-heading text-xl font-bold text-[var(--text-primary)]">{current.title}</h3>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md">{current.summary}</p>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
            {current.nodes.map((node, idx) => {
              const selected = node.id === activeNode.id;
              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    className={`flex-1 p-4 rounded-xl text-left border transition-colors ${
                      selected
                        ? 'bg-[var(--bg-main)] border-[var(--accent-primary)]'
                        : 'bg-[var(--bg-main)]/70 border-[var(--border-theme)] hover:border-[var(--accent-primary)]/60'
                    }`}
                  >
                    <span className="text-[11px] font-mono text-[var(--accent-primary)]">0{idx + 1}</span>
                    <p className="font-heading text-sm font-bold text-[var(--text-primary)] mt-0.5">{node.label}</p>
                    <p className="text-xs text-[var(--text-secondary)] mt-1">{node.sub}</p>
                  </button>
                  {idx < current.nodes.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block w-4 h-4 text-[var(--text-secondary)] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-[var(--bg-main)] border border-[var(--border-theme)] flex items-start gap-3">
            <Info className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">{activeNode.label}:</strong> {activeNode.tooltip}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
