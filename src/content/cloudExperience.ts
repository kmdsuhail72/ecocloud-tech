export interface CloudServiceNodeData {
  id: string;
  title: string;
  shortLabel: string;
  iconKey: 'Cloud' | 'Server' | 'Globe' | 'GitBranch' | 'ShieldCheck' | 'Database' | 'BrainCircuit' | 'HardDriveDownload';
  geometryType: 'box' | 'octahedron' | 'dodecahedron' | 'torus' | 'shield' | 'cylinder' | 'icosahedron' | 'cone';
  color: string;
  description: string;
  technologies: string[];
  benefits: [string, string, string];
  ctaLabel: string;
  href: string;
  position: [number, number, number];
}

export const cloudExperienceNodes: CloudServiceNodeData[] = [
  {
    id: 'aws-infrastructure',
    title: 'AWS Infrastructure',
    shortLabel: 'AWS',
    iconKey: 'Cloud',
    geometryType: 'box',
    color: '#FF9900',
    description: 'Build scalable, secure, and resilient cloud foundations with Amazon Web Services.',
    technologies: ['Amazon EC2', 'Amazon VPC', 'Amazon S3', 'Amazon RDS', 'Amazon EKS'],
    benefits: [
      'Multi-AZ fault tolerance for business-critical workloads',
      'Repeatable Infrastructure as Code landing zones',
      'Right-sized compute and storage cost governance',
    ],
    ctaLabel: 'Explore AWS Services',
    href: '/cloud-services/',
    position: [-2.45, 0.55, 1.35],
  },
  {
    id: 'microsoft-azure',
    title: 'Microsoft Azure',
    shortLabel: 'Azure',
    iconKey: 'Server',
    geometryType: 'octahedron',
    color: '#00C8FF',
    description: 'Modernize enterprise Windows, hybrid identity, and application workloads on Microsoft Azure.',
    technologies: ['Azure Virtual Network', 'Azure Kubernetes Service', 'Microsoft Entra ID', 'Azure SQL'],
    benefits: [
      'Seamless hybrid identity and Microsoft 365 integration',
      'Managed container and database operations',
      'Centralized governance across subscriptions',
    ],
    ctaLabel: 'Explore Azure Practice',
    href: '/technology-practices/#azure',
    position: [2.45, 0.55, 1.35],
  },
  {
    id: 'google-cloud',
    title: 'Google Cloud',
    shortLabel: 'GCP',
    iconKey: 'Globe',
    geometryType: 'dodecahedron',
    color: '#66E6A0',
    description: 'Support containerized workloads, analytics, and multi-cloud agility with Google Cloud.',
    technologies: ['Google Kubernetes Engine', 'BigQuery', 'Cloud VPC', 'Vertex AI'],
    benefits: [
      'Managed Kubernetes orchestration for cloud-native apps',
      'Serverless petabyte-scale analytical querying',
      'Flexible multi-cloud workload portability',
    ],
    ctaLabel: 'Explore GCP Practice',
    href: '/technology-practices/#gcp',
    position: [-2.75, 0.15, -0.45],
  },
  {
    id: 'devops-automation',
    title: 'DevOps & Automation',
    shortLabel: 'DevOps',
    iconKey: 'GitBranch',
    geometryType: 'torus',
    color: '#9561FF',
    description: 'Accelerate software delivery with automated CI/CD pipelines, containers, and Terraform IaC.',
    technologies: ['GitHub Actions', 'GitLab CI', 'Terraform', 'Docker', 'Kubernetes'],
    benefits: [
      'Repeatable, auditable release workflows',
      'Automated security and quality gates before deploy',
      'Faster environment provisioning without drift',
    ],
    ctaLabel: 'Explore DevOps Practice',
    href: '/technology-practices/#devops',
    position: [2.75, 0.15, -0.45],
  },
  {
    id: 'cloud-security',
    title: 'Cloud Security',
    shortLabel: 'Security',
    iconKey: 'ShieldCheck',
    geometryType: 'shield',
    color: '#66E6A0',
    description: 'Protect identities, networks, and data with least-privilege controls and continuous posture visibility.',
    technologies: ['AWS IAM', 'AWS KMS', 'AWS WAF', 'Amazon GuardDuty', 'AWS Security Hub'],
    benefits: [
      'Least-privilege access and federated SSO enforcement',
      'Automated threat detection and audit logging',
      'Segmented private networks reducing blast radius',
    ],
    ctaLabel: 'Explore Security Services',
    href: '/cloud-services/#security',
    position: [-1.75, 0.85, -2.05],
  },
  {
    id: 'databases-storage',
    title: 'Databases & Storage',
    shortLabel: 'Databases',
    iconKey: 'Database',
    geometryType: 'cylinder',
    color: '#FF9900',
    description: 'Run high-availability relational, NoSQL, and lifecycle-managed object storage tiers.',
    technologies: ['Amazon RDS', 'Amazon Aurora', 'Amazon DynamoDB', 'Amazon S3', 'Amazon EBS'],
    benefits: [
      'Automated backups and point-in-time recovery',
      'S3 lifecycle tiering to optimize long-term storage',
      'High-throughput data persistence across zones',
    ],
    ctaLabel: 'Explore Data Tiers',
    href: '/cloud-services/#databases',
    position: [1.75, 0.85, -2.05],
  },
  {
    id: 'data-analytics-ai',
    title: 'Data Analytics & AI',
    shortLabel: 'Data & AI',
    iconKey: 'BrainCircuit',
    geometryType: 'icosahedron',
    color: '#9561FF',
    description: 'Turn fragmented operational exports into governed data lakes, BI dashboards, and AI workflows.',
    technologies: ['Amazon S3', 'AWS Glue', 'Amazon Athena', 'Amazon Redshift', 'Amazon Bedrock'],
    benefits: [
      'Unified source of governed analytical truth',
      'Offloads reporting queries from production apps',
      'Practical generative AI grounded in private data',
    ],
    ctaLabel: 'Explore Data & AI',
    href: '/cloud-services/#data-ai',
    position: [-0.95, -0.35, 2.45],
  },
  {
    id: 'backup-dr',
    title: 'Backup & Disaster Recovery',
    shortLabel: 'Backup & DR',
    iconKey: 'HardDriveDownload',
    geometryType: 'cone',
    color: '#00C8FF',
    description: 'Safeguard business continuity with encrypted immutable backups and tested recovery runbooks.',
    technologies: ['AWS Backup', 'S3 Object Lock', 'AWS Elastic Disaster Recovery', 'Route 53'],
    benefits: [
      'Ransomware-resilient immutable backup vaults',
      'Defined RTO and RPO alignment per workload',
      'Scheduled failover drills verifying recovery speed',
    ],
    ctaLabel: 'Explore Backup & DR',
    href: '/cloud-services/#disaster-recovery',
    position: [0.95, -0.35, 2.45],
  },
];

