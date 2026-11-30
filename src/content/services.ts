export interface LifecycleStage {
  step: string;
  title: string;
  description: string;
  accentColor: string;
  deliverables: string[];
}

export const lifecycleStages: LifecycleStage[] = [
  {
    step: '01',
    title: 'Assess',
    description:
      'Understand business requirements, existing infrastructure, risks, dependencies, cloud readiness, and technology objectives.',
    accentColor: '#00C8FF',
    deliverables: ['Workload inventory', 'Dependency mapping', 'Readiness & risk profile'],
  },
  {
    step: '02',
    title: 'Design',
    description:
      'Develop secure and scalable cloud architectures based on workload requirements, resiliency needs, governance, and cost considerations.',
    accentColor: '#38BDF8',
    deliverables: ['Target VPC & account topology', 'IAM & security controls', 'Cost & capacity model'],
  },
  {
    step: '03',
    title: 'Migrate',
    description:
      'Plan and execute workload, application, and data migrations with validation, rollback planning, and carefully managed disruption.',
    accentColor: '#FF9900',
    deliverables: ['Wave sequencing', 'Data replication & sync', 'Cutover & rollback runbooks'],
  },
  {
    step: '04',
    title: 'Modernize',
    description:
      'Adopt containers, managed services, automation, and cloud-native architecture where justified by business needs.',
    accentColor: '#A855F7',
    deliverables: ['Containerization (ECS/EKS)', 'Managed database adoption', 'Serverless & event workflows'],
  },
  {
    step: '05',
    title: 'Operate',
    description:
      'Support infrastructure operations, monitoring, logging, incident response, security processes, and ongoing maintenance.',
    accentColor: '#5CE65C',
    deliverables: ['Centralized observability', 'Patch & backup verification', 'Structured incident response'],
  },
  {
    step: '06',
    title: 'Optimize',
    description:
      'Review performance, reliability, cloud spending, and operational maturity to identify meaningful improvements.',
    accentColor: '#00C8FF',
    deliverables: ['Rightsizing & FinOps reviews', 'Architecture resilience checks', 'Energy & resource efficiency'],
  },
];

export interface CloudCapability {
  id: string;
  title: string;
  icon: string;
  summary: string;
  technicalDetail: string;
  href: string;
  accent: 'blue' | 'orange' | 'purple' | 'green';
}

export const cloudCapabilities: CloudCapability[] = [
  {
    id: 'migration-consolidation',
    title: 'Cloud Migration & Consolidation',
    icon: 'ArrowUpRight',
    summary: 'Structured workload transitions from on-premises or fragmented environments into unified cloud foundations.',
    technicalDetail: 'AWS Application Migration Service, AWS DMS, landing zone design, and phased cutover validation.',
    href: '/solutions/#core-solutions',
    accent: 'blue',
  },
  {
    id: 'app-modernization',
    title: 'Application Modernization',
    icon: 'Boxes',
    summary: 'Refactor monolithic systems into resilient, modular services that scale cleanly with demand.',
    technicalDetail: 'Amazon ECS, Amazon EKS, AWS Lambda, API Gateway, and decoupled event-driven patterns.',
    href: '/solutions/#core-solutions',
    accent: 'purple',
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud Infrastructure',
    icon: 'Server',
    summary: 'Multi-AZ compute, segmented networking, and repeatable landing zones engineered for enterprise reliability.',
    technicalDetail: 'Amazon EC2, Amazon VPC, AWS Transit Gateway, AWS Control Tower, and Terraform IaC.',
    href: '/cloud-services/#compute',
    accent: 'blue',
  },
  {
    id: 'database-management',
    title: 'Database Management',
    icon: 'Database',
    summary: 'Managed relational and NoSQL data tiers with automated backups, failover, and performance tuning.',
    technicalDetail: 'Amazon RDS, Amazon Aurora, Amazon DynamoDB, Amazon ElastiCache, and Parameter Group tuning.',
    href: '/cloud-services/#databases',
    accent: 'orange',
  },
  {
    id: 'data-analytics-ai',
    title: 'Data Analytics & AI',
    icon: 'BrainCircuit',
    summary: 'Modern data lakes, governed pipelines, and practical machine learning workflows built on clean data.',
    technicalDetail: 'Amazon S3, AWS Glue, Amazon Redshift, Amazon Athena, and managed AWS AI services.',
    href: '/cloud-services/#data-ai',
    accent: 'purple',
  },
  {
    id: 'devops-automation',
    title: 'DevOps & Automation',
    icon: 'GitBranch',
    summary: 'Automated build, test, security scanning, and infrastructure provisioning pipelines for faster, safer releases.',
    technicalDetail: 'GitHub Actions, GitLab CI, Terraform, Docker, Kubernetes, and GitOps delivery.',
    href: '/technology-practices/#devops',
    accent: 'orange',
  },
  {
    id: 'security-compliance',
    title: 'Security & Compliance',
    icon: 'ShieldCheck',
    summary: 'Defense-in-depth controls protecting identities, networks, workloads, and sensitive enterprise data.',
    technicalDetail: 'AWS IAM, AWS KMS, AWS WAF, Amazon GuardDuty, AWS Security Hub, and AWS Config.',
    href: '/cloud-services/#security',
    accent: 'green',
  },
  {
    id: 'backup-dr',
    title: 'Backup & Disaster Recovery',
    icon: 'HardDriveDownload',
    summary: 'Documented recovery objectives, immutable backups, and tested failover strategies for business continuity.',
    technicalDetail: 'AWS Backup, Amazon S3 Object Lock, cross-region replication, and DR drill runbooks.',
    href: '/cloud-services/#disaster-recovery',
    accent: 'blue',
  },
  {
    id: 'managed-cloud',
    title: 'Managed Cloud Services',
    icon: 'Headset',
    summary: 'Ongoing operational stewardship covering patching, monitoring, configuration drift, and incident escalation.',
    technicalDetail: 'AWS Systems Manager, Amazon CloudWatch, SLA-aligned runbooks, and scheduled health reviews.',
    href: '/solutions/#business-enablers',
    accent: 'orange',
  },
  {
    id: 'monitoring-observability',
    title: 'Monitoring & Observability',
    icon: 'Activity',
    summary: 'Unified metrics, centralized logs, and actionable alerting to detect bottlenecks before users feel them.',
    technicalDetail: 'Amazon CloudWatch, AWS CloudTrail, OpenTelemetry, Prometheus, and Grafana dashboards.',
    href: '/cloud-services/#management',
    accent: 'purple',
  },
  {
    id: 'cost-optimization-finops',
    title: 'Cost Optimization & FinOps',
    icon: 'TrendingDown',
    summary: 'Transparent cloud cost allocation, rightsizing, and commitment planning aligned with business priorities.',
    technicalDetail: 'AWS Cost Explorer, AWS Budgets, Savings Plans analysis, S3 Intelligent-Tiering, and tagging.',
    href: '/solutions/#core-solutions',
    accent: 'green',
  },
  {
    id: 'sustainable-cloud',
    title: 'Sustainable Cloud Operations',
    icon: 'Leaf',
    summary: 'Eliminate idle compute, optimize storage lifecycles, and adopt efficient architectures to lower energy waste.',
    technicalDetail: 'AWS Graviton adoption, Auto Scaling, compute scheduling, and Customer Carbon Footprint review.',
    href: '/about/#approach',
    accent: 'green',
  },
];

export interface AwsServiceCategory {
  id: string;
  title: string;
  icon: string;
  services: string[];
  explanation: string;
  useCases: string[];
  benefits: string[];
}

export const awsServiceCategories: AwsServiceCategory[] = [
  {
    id: 'compute',
    title: 'Compute Services',
    icon: 'Cpu',
    services: ['Amazon EC2', 'EC2 Auto Scaling', 'AWS Lambda', 'Amazon ECS', 'Amazon EKS', 'AWS Elastic Beanstalk'],
    explanation:
      'Right-sized virtual machines, serverless functions, and managed container orchestration engineered for predictable workload performance.',
    useCases: [
      'Enterprise ERP and line-of-business application hosting',
      'Microservices and containerized API platforms on ECS or EKS',
      'Event-driven automation and scheduled background tasks via Lambda',
    ],
    benefits: [
      'Elastic capacity scaling aligned with actual demand',
      'Reduced operational overhead with managed container control planes',
      'Improved price-performance using modern instance families including Graviton',
    ],
  },
  {
    id: 'storage',
    title: 'Storage Services',
    icon: 'HardDrive',
    services: ['Amazon S3', 'Amazon EBS', 'Amazon EFS', 'Amazon FSx', 'AWS Backup'],
    explanation:
      'Durable object, block, and shared file storage configured with encryption, lifecycle tiering, and retention governance.',
    useCases: [
      'Centralized object storage and data lake foundations on Amazon S3',
      'High-throughput block volumes for transactional databases',
      'Shared POSIX and Windows file systems for enterprise applications',
    ],
    benefits: [
      'Automated lifecycle transitions to lower-cost archival tiers',
      'Default encryption at rest using AWS KMS keys',
      'Consistent retention and immutability policies across environments',
    ],
  },
  {
    id: 'databases',
    title: 'Database Services',
    icon: 'Database',
    services: ['Amazon RDS', 'Amazon Aurora', 'Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon Redshift'],
    explanation:
      'Managed relational, NoSQL, in-memory, and analytical data stores configured for high availability and automated patching.',
    useCases: [
      'Multi-AZ PostgreSQL, MySQL, or SQL Server workloads on Amazon RDS',
      'High-throughput application backends using Aurora or DynamoDB',
      'Sub-millisecond session and query caching with ElastiCache',
    ],
    benefits: [
      'Automated minor-version patching and point-in-time recovery',
      'Read replicas and caching to offload primary database pressure',
      'Clear separation of transactional and analytical workloads',
    ],
  },
  {
    id: 'networking',
    title: 'Networking Services',
    icon: 'Network',
    services: ['Amazon VPC', 'Elastic Load Balancing', 'Amazon Route 53', 'Amazon CloudFront', 'AWS Transit Gateway'],
    explanation:
      'Segmented private networks, hybrid connectivity, intelligent DNS routing, and global edge delivery.',
    useCases: [
      'Multi-tier VPC isolation with public, private, and database subnets',
      'Hub-and-spoke multi-account connectivity via Transit Gateway',
      'Low-latency content delivery and DDoS edge protection with CloudFront',
    ],
    benefits: [
      'Strict blast-radius containment between application tiers',
      'High availability across multiple Availability Zones',
      'Private service-to-service communication without public internet exposure',
    ],
  },
  {
    id: 'security',
    title: 'Security Services',
    icon: 'ShieldCheck',
    services: ['AWS IAM', 'AWS KMS', 'AWS WAF', 'Amazon GuardDuty', 'AWS Security Hub', 'Amazon Inspector', 'AWS Config'],
    explanation:
      'Identity governance, cryptographic key management, perimeter filtering, and continuous posture visibility.',
    useCases: [
      'Least-privilege IAM role design and federated SSO access',
      'Automated threat detection and centralized security findings aggregation',
      'Configuration drift detection and continuous compliance checks',
    ],
    benefits: [
      'Reduced credential risk through short-lived role-based access',
      'Faster visibility into misconfigurations and anomalous API activity',
      'Audit-ready logging and encryption key lifecycle control',
    ],
  },
  {
    id: 'management',
    title: 'Management & Operations',
    icon: 'Activity',
    services: ['Amazon CloudWatch', 'AWS CloudTrail', 'AWS Systems Manager', 'AWS Organizations', 'AWS Control Tower', 'AWS Cost Explorer'],
    explanation:
      'Multi-account governance, automated fleet management, full API audit trails, and unified operational observability.',
    useCases: [
      'Landing zone provisioning and guardrails via AWS Control Tower',
      'Automated OS patching and secure shell-free access with Session Manager',
      'Centralized dashboards, log retention, and budget threshold alerting',
    ],
    benefits: [
      'Standardized account baselines across dev, staging, and production',
      'Elimination of bastion hosts through Systems Manager Session Manager',
      'Clear operational accountability and cost attribution by tag',
    ],
  },
  {
    id: 'data-ai',
    title: 'Data & AI Services',
    icon: 'BrainCircuit',
    services: ['Amazon S3', 'AWS Glue', 'Amazon Athena', 'Amazon Redshift', 'Amazon Bedrock', 'Amazon SageMaker'],
    explanation:
      'Governed data ingestion, serverless ETL transformation, analytical warehousing, and managed generative AI integration.',
    useCases: [
      'Consolidating siloed operational data into an S3 data lake',
      'Serverless SQL querying and BI dashboarding with Athena and Redshift',
      'Enterprise retrieval-augmented generation (RAG) workflows with Bedrock',
    ],
    benefits: [
      'Pay-per-query analytics without managing idle cluster capacity',
      'Strong data access governance and encryption across pipelines',
      'Practical AI adoption grounded in private enterprise data',
    ],
  },
  {
    id: 'disaster-recovery',
    title: 'Disaster Recovery & Continuity',
    icon: 'HardDriveDownload',
    services: ['AWS Backup', 'AWS Elastic Disaster Recovery', 'Amazon Route 53', 'S3 Cross-Region Replication'],
    explanation:
      'Resilient architectures, automated backup policies, cross-region replication, and documented recovery testing.',
    useCases: [
      'Pilot-light or warm-standby architectures for critical workloads',
      'Immutable vault backups protected against accidental or malicious deletion',
      'Scheduled recovery drills to validate RTO and RPO targets',
    ],
    benefits: [
      'Predictable recovery procedures documented in tested runbooks',
      'Protection against regional outages and data corruption events',
      'Alignment between recovery investment and actual business criticality',
    ],
  },
];

