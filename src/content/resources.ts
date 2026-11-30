export interface ResourceArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  summary: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    table?: {
      headers: string[];
      rows: string[][];
    };
  }[];
  relatedSlugs: string[];
}

export const resourceArticles: ResourceArticle[] = [
  {
    slug: 'planning-secure-aws-cloud-migration',
    title: 'Planning a Secure AWS Cloud Migration',
    category: 'Cloud Migration Checklist',
    readTime: '6 min read',
    publishedLabel: 'Architecture Guide',
    summary:
      'A practical framework for discovering dependencies, establishing a secure AWS landing zone, and executing low-risk migration waves.',
    keyTakeaways: [
      'Build the multi-account landing zone and IAM guardrails before moving production workloads.',
      'Group applications into migration waves based on business criticality and dependency mapping.',
      'Always validate rollback procedures and post-cutover monitoring before decommissioning source servers.',
    ],
    sections: [
      {
        heading: '1. Discovery and Dependency Mapping',
        paragraphs: [
          'Successful migrations begin with an accurate inventory of compute, storage, database versions, network ports, and external integrations. Moving an application without understanding its upstream and downstream dependencies often leads to unexpected latency or broken authentication.',
          'Assign each workload a clear disposition—Rehost, Replatform, Refactor, Retain, or Retire—based on business value and technical readiness rather than rushing every system into a full rewrite.',
        ],
      },
      {
        heading: '2. Landing Zone and Security Baseline',
        paragraphs: [
          'Before migrating data, establish a multi-account AWS structure separating Shared Services, Security/Logging, Production, and Non-Production environments. Enable centralized CloudTrail logging, AWS Config rules, and least-privilege federated access from day one.',
        ],
        table: {
          headers: ['Migration Phase', 'Primary Focus', 'Key Validation Gate'],
          rows: [
            ['Assess', 'Inventory, sizing, dependency map', 'Approved wave plan & risk register'],
            ['Mobilize', 'Landing zone, VPCs, IAM, CI/CD', 'Security & network connectivity sign-off'],
            ['Migrate', 'Replication, pilot cutover, testing', 'Functional, performance & rollback verification'],
            ['Optimize', 'Rightsizing, lifecycle rules, FinOps', 'Post-migration cost & reliability review'],
          ],
        },
      },
      {
        heading: '3. Wave Execution and Rollback Readiness',
        paragraphs: [
          'Start with low-risk internal or non-production workloads to validate your runbooks, DNS cutover timing, and monitoring alerts. Maintain a documented rollback window for every production wave so teams can revert cleanly if unexpected behavior occurs.',
        ],
      },
    ],
    relatedSlugs: ['building-resilient-three-tier-architecture', 'understanding-aws-cost-optimization'],
  },
  {
    slug: 'understanding-aws-cost-optimization',
    title: 'Understanding AWS Cost Optimization',
    category: 'Cost Optimization & FinOps',
    readTime: '5 min read',
    publishedLabel: 'FinOps Guide',
    summary:
      'How to establish tagging governance, rightsize compute, optimize storage lifecycles, and evaluate commitment plans without sacrificing reliability.',
    keyTakeaways: [
      'Cost visibility starts with consistent resource tagging across environments, owners, and cost centers.',
      'Address idle and oversized resources before purchasing Savings Plans or Reserved Instances.',
      'Storage lifecycle policies and Graviton instance evaluation often yield steady, low-risk efficiency gains.',
    ],
    sections: [
      {
        heading: '1. Visibility and Tagging Discipline',
        paragraphs: [
          'You cannot optimize what you cannot attribute. Enforce a minimal, practical tagging standard—such as Environment, Application, Owner, and CostCenter—using AWS Organizations tag policies and Infrastructure as Code templates.',
          'Enable AWS Budgets with threshold alerts so engineering and finance teams detect unexpected usage spikes early rather than at month-end.',
        ],
      },
      {
        heading: '2. Rightsizing and Elastic Scheduling',
        paragraphs: [
          'Review CPU, memory, network, and disk IOPS utilization over representative business cycles before resizing instances. Non-production development and staging environments rarely need to run 24/7; automated start/stop schedules via AWS Systems Manager or EventBridge eliminate unnecessary off-hours runtime.',
        ],
        table: {
          headers: ['Optimization Lever', 'Target Area', 'Typical Consideration'],
          rows: [
            ['Rightsizing', 'EC2, RDS, EBS volumes', 'Analyze 14–30 day peak & average utilization'],
            ['Scheduling', 'Dev / QA / Staging compute', 'Automate off-hours shutdowns'],
            ['Storage Tiering', 'Amazon S3, EBS snapshots', 'Apply S3 Intelligent-Tiering & snapshot retention'],
            ['Commitments', 'Steady-state baseline workloads', 'Evaluate Compute Savings Plans after rightsizing'],
          ],
        },
      },
      {
        heading: '3. Sustainable Efficiency',
        paragraphs: [
          'FinOps and sustainable cloud operations reinforce each other. Eliminating zombie volumes, unattached Elastic IPs, and idle compute lowers both monthly spend and underlying energy consumption.',
        ],
      },
    ],
    relatedSlugs: ['planning-secure-aws-cloud-migration', 'monitoring-cloud-workloads-effectively'],
  },
  {
    slug: 'building-resilient-three-tier-architecture',
    title: 'Building a Resilient Three-Tier Architecture',
    category: 'Cloud Architecture Guides',
    readTime: '6 min read',
    publishedLabel: 'AWS Best Practices',
    summary:
      'Designing segmented VPCs, load-balanced compute tiers, and Multi-AZ databases for enterprise web applications.',
    keyTakeaways: [
      'Separate public ingress, private application compute, and isolated database subnets.',
      'Deploy across at least two Availability Zones to survive single-zone disruptions.',
      'Use security groups as stateful micro-perimeters rather than broad CIDR rules.',
    ],
    sections: [
      {
        heading: '1. Network Segmentation Inside Amazon VPC',
        paragraphs: [
          'A resilient three-tier web application begins with clean subnet isolation. Place Application Load Balancers and NAT Gateways in public subnets, application servers or containers in private subnets, and relational databases in isolated subnets with no direct internet route.',
        ],
      },
      {
        heading: '2. Stateless Compute and Multi-AZ Data',
        paragraphs: [
          'Keep application instances stateless by externalizing user sessions to Amazon ElastiCache or DynamoDB and storing uploaded assets in Amazon S3. This allows Auto Scaling groups to replace or scale instances cleanly.',
          'For relational data, enable Amazon RDS Multi-AZ deployments so synchronous standby replication provides automatic failover during maintenance or zone events.',
        ],
      },
    ],
    relatedSlugs: ['designing-backup-disaster-recovery-aws', 'cicd-best-practices-cloud-applications'],
  },
  {
    slug: 'cicd-best-practices-cloud-applications',
    title: 'CI/CD Best Practices for Cloud Applications',
    category: 'DevOps Tutorials',
    readTime: '5 min read',
    publishedLabel: 'DevOps Guide',
    summary:
      'Structuring automated build, test, security scanning, and deployment pipelines for repeatable cloud software delivery.',
    keyTakeaways: [
      'Keep build artifacts immutable—build once and promote across environments.',
      'Embed static analysis, dependency checks, and container scanning into the pipeline.',
      'Use short-lived OIDC federation instead of static cloud access keys in CI runners.',
    ],
    sections: [
      {
        heading: '1. Immutable Artifacts and Environment Parity',
        paragraphs: [
          'Never rebuild application binaries separately for staging and production. Compile and package once—whether as a container image in Amazon ECR or a versioned deployment bundle—and inject environment-specific configuration at runtime via AWS Systems Manager Parameter Store or Secrets Manager.',
        ],
      },
      {
        heading: '2. Security Built Into the Pipeline (DevSecOps)',
        paragraphs: [
          'Integrate automated linting, unit tests, SAST, and container vulnerability scanning before artifacts reach deployment stages. Replace long-lived IAM user keys in GitHub Actions or GitLab CI with OpenID Connect (OIDC) role assumption.',
        ],
      },
    ],
    relatedSlugs: ['monitoring-cloud-workloads-effectively', 'planning-secure-aws-cloud-migration'],
  },
  {
    slug: 'designing-backup-disaster-recovery-aws',
    title: 'Designing Backup and Disaster Recovery on AWS',
    category: 'Security & Governance',
    readTime: '6 min read',
    publishedLabel: 'Resilience Guide',
    summary:
      'Aligning Recovery Time Objectives (RTO) and Recovery Point Objectives (RPO) with practical AWS backup and failover patterns.',
    keyTakeaways: [
      'Define RTO and RPO per workload tier rather than applying one expensive pattern everywhere.',
      'Protect backups from ransomware and accidental deletion using immutable vaults.',
      'Unverified backups are assumptions—schedule regular restoration drills.',
    ],
    sections: [
      {
        heading: '1. Matching DR Strategy to Business Criticality',
        paragraphs: [
          'Not every application requires active-active multi-region infrastructure. Categorize workloads by business impact and choose between Backup & Restore, Pilot Light, Warm Standby, or Multi-Site Active-Active accordingly.',
        ],
        table: {
          headers: ['Strategy', 'Relative Cost', 'Recovery Speed', 'Best Suited For'],
          rows: [
            ['Backup & Restore', 'Lowest', 'Hours', 'Non-critical internal tools & archives'],
            ['Pilot Light', 'Low–Moderate', 'Tens of minutes', 'Core business apps with moderate RTO'],
            ['Warm Standby', 'Moderate–High', 'Minutes', 'Customer-facing portals & revenue apps'],
            ['Multi-Site Active', 'Highest', 'Near-zero', 'Mission-critical, zero-downtime systems'],
          ],
        },
      },
      {
        heading: '2. Immutability and Regular Testing',
        paragraphs: [
          'Use AWS Backup Vault Lock and S3 Object Lock to enforce write-once-read-many (WORM) retention on critical recovery points. Document step-by-step recovery runbooks and execute periodic restore drills to measure actual recovery times.',
        ],
      },
    ],
    relatedSlugs: ['building-resilient-three-tier-architecture', 'planning-secure-aws-cloud-migration'],
  },
  {
    slug: 'monitoring-cloud-workloads-effectively',
    title: 'Monitoring Cloud Workloads Effectively',
    category: 'AWS Best Practices',
    readTime: '5 min read',
    publishedLabel: 'Observability Guide',
    summary:
      'Moving beyond noisy CPU alerts to actionable observability across metrics, logs, traces, and security events.',
    keyTakeaways: [
      'Alert on user-facing symptoms and saturation, not every minor resource fluctuation.',
      'Centralize application logs, VPC Flow Logs, and CloudTrail events with defined retention.',
      'Correlate infrastructure metrics with deployment events for faster root-cause analysis.',
    ],
    sections: [
      {
        heading: '1. Signal Over Noise',
        paragraphs: [
          'Alert fatigue causes teams to ignore critical warnings. Focus paging alerts on actionable conditions: elevated 5xx error rates, failing health checks, exhausted database connections, or stalled background queues.',
        ],
      },
      {
        heading: '2. Unified Telemetry and Audit Trails',
        paragraphs: [
          'Combine Amazon CloudWatch metrics and structured application logs with AWS CloudTrail for API auditing. Set explicit log retention policies so diagnostic history is preserved without accumulating unbounded storage costs.',
        ],
      },
    ],
    relatedSlugs: ['cicd-best-practices-cloud-applications', 'understanding-aws-cost-optimization'],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const resourceFaqs: FaqItem[] = [
  {
    question: 'What is EcoCloud Tech’s primary cloud focus?',
    answer:
      'Our primary engineering focus is Amazon Web Services (AWS), covering infrastructure architecture, cloud migration, DevOps automation, security, FinOps, and managed operations. We also support Microsoft Azure, Google Cloud, and hybrid cloud environments where customer requirements call for multi-cloud delivery.',
  },
  {
    question: 'How does EcoCloud Tech approach cloud security and compliance?',
    answer:
      'We design architectures around least-privilege IAM, network segmentation, encryption at rest and in transit, and centralized audit logging. Because security and regulatory compliance depend on each organization’s shared responsibility model, governance, and implementation scope, we tailor controls to your specific workload requirements.',
  },
  {
    question: 'Can you work alongside our internal IT or software engineering team?',
    answer:
      'Yes. We frequently partner with internal engineering and operations teams—providing architecture design, Infrastructure as Code foundations, CI/CD pipelines, and knowledge transfer so your team retains full operational ownership.',
  },
  {
    question: 'How do you start a cloud migration or modernization engagement?',
    answer:
      'Every engagement starts with structured discovery and assessment: reviewing your current workloads, dependencies, security posture, and business goals before proposing a phased architecture and migration plan.',
  },
];

