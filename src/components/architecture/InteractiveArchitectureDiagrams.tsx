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
    <section className="py-16 sm:py-24 bg-[#071127]/45 border-y border-[#1E324D]/70">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9561FF] mb-2">
              Interactive Architecture Diagrams
            </p>
            <h2 className="heading-section font-heading font-bold text-[#F5F9FF] mb-3">
              How EcoCloud Tech Architectures Work
            </h2>
            <p className="text-base text-[#A7B7CC]">
              Switch between reference blueprints and select any node to inspect its role in the end-to-end flow.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {patterns.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPattern(p.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  p.id === activePatternId
                    ? 'bg-[#00C8FF] text-[#030712]'
                    : 'bg-[#030712]/80 border border-[#1E324D] text-[#A7B7CC] hover:text-[#F5F9FF] hover:border-[#00C8FF]/60'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>
        </div>

        <div className="surface-card-elevated rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1E324D]">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FF9900]">
                {current.category}
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F9FF]">{current.title}</h3>
            </div>
            <p className="text-xs sm:text-sm text-[#A7B7CC] max-w-md">{current.summary}</p>
          </div>

          {/* Interactive Node Flow */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
            {current.nodes.map((node, idx) => {
              const selected = node.id === activeNode.id;
              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    className={`flex-1 p-4 rounded-2xl text-left border transition-all ${
                      selected
                        ? 'bg-[#14122B] border-[#00C8FF] shadow-[0_0_24px_-6px_rgba(0,200,255,0.45)] -translate-y-0.5'
                        : 'bg-[#030712]/80 border-[#1E324D] hover:border-[#00C8FF]/50'
                    }`}
                  >
                    <span className="text-[11px] font-mono text-[#FF9900]">0{idx + 1}</span>
                    <p className="font-heading text-sm font-bold text-[#F5F9FF] mt-0.5">{node.label}</p>
                    <p className="text-xs text-[#A7B7CC] mt-1">{node.sub}</p>
                  </button>
                  {idx < current.nodes.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block w-4 h-4 text-[#00C8FF] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Selected Node Tooltip / Explanation */}
          <div className="p-4 rounded-2xl bg-[#030712]/85 border border-[#1E324D] flex items-start gap-3">
            <Info className="w-4 h-4 text-[#00C8FF] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm text-[#A7B7CC]">
              <strong className="text-[#F5F9FF]">{activeNode.label}:</strong> {activeNode.tooltip}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

