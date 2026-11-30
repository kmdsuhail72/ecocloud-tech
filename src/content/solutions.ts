export interface SolutionItem {
  title: string;
  category: 'core' | 'business' | 'sector';
  summary: string;
  outcomes: string[];
  technologies: string[];
  href: string;
}

export const coreSolutions: SolutionItem[] = [
  {
    title: 'Cloud Migration & Modernization',
    category: 'core',
    summary:
      'Transition legacy servers, databases, and line-of-business applications to AWS with structured discovery, wave planning, and validated cutovers.',
    outcomes: ['Predictable migration waves', 'Reduced hardware lifecycle risk', 'Documented rollback plans'],
    technologies: ['AWS MGN', 'AWS DMS', 'Amazon EC2', 'AWS Control Tower'],
    href: '/contact/?interest=AWS+Cloud+Migration',
  },
  {
    title: 'Application Modernization',
    category: 'core',
    summary:
      'Decompose tightly coupled applications into containerized or serverless services that deploy independently and scale efficiently.',
    outcomes: ['Faster feature delivery', 'Isolated service scaling', 'Reduced maintenance friction'],
    technologies: ['Amazon ECS', 'Amazon EKS', 'AWS Lambda', 'API Gateway'],
    href: '/contact/?interest=DevOps+%26+Automation',
  },
  {
    title: 'Infrastructure Modernization',
    category: 'core',
    summary:
      'Replace manual server provisioning with version-controlled Infrastructure as Code, multi-AZ resilience, and standardized landing zones.',
    outcomes: ['Consistent environments', 'Automated drift detection', 'Multi-AZ fault tolerance'],
    technologies: ['Terraform', 'AWS CloudFormation', 'Amazon VPC', 'AWS Transit Gateway'],
    href: '/contact/?interest=Cloud+Infrastructure',
  },
  {
    title: 'Security & Governance',
    category: 'core',
    summary:
      'Establish least-privilege access, centralized logging, network segmentation, and continuous security posture monitoring.',
    outcomes: ['Stronger access controls', 'Centralized audit trails', 'Proactive misconfiguration alerts'],
    technologies: ['AWS IAM', 'AWS Security Hub', 'Amazon GuardDuty', 'AWS KMS'],
    href: '/contact/?interest=Security',
  },
  {
    title: 'DevOps & Automation',
    category: 'core',
    summary:
      'Implement automated CI/CD pipelines, container workflows, and integrated security checks so teams ship reliably.',
    outcomes: ['Repeatable releases', 'Automated quality gates', 'Shorter provisioning cycles'],
    technologies: ['GitHub Actions', 'GitLab CI', 'Docker', 'Kubernetes'],
    href: '/contact/?interest=DevOps+%26+Automation',
  },
  {
    title: 'FinOps & Cost Optimization',
    category: 'core',
    summary:
      'Gain clear visibility into cloud spending with tagging governance, rightsizing analysis, and commitment planning.',
    outcomes: ['Accurate cost allocation', 'Elimination of idle waste', 'Budget anomaly alerts'],
    technologies: ['AWS Cost Explorer', 'AWS Budgets', 'Savings Plans', 'S3 Lifecycle'],
    href: '/contact/?interest=Cost+Optimization',
  },
];

export const businessSolutions: SolutionItem[] = [
  {
    title: 'Data and AI Platforms',
    category: 'business',
    summary:
      'Unify fragmented data sources into governed S3 data lakes, analytical warehouses, and controlled generative AI workflows.',
    outcomes: ['Single source of analytical truth', 'Governed data access', 'Practical AI integration'],
    technologies: ['Amazon S3', 'AWS Glue', 'Amazon Redshift', 'Amazon Bedrock'],
    href: '/contact/?interest=Data+%26+Analytics',
  },
  {
    title: 'Hybrid & Multi-Cloud Connectivity',
    category: 'business',
    summary:
      'Connect on-premises data centers and multi-cloud workloads securely with consistent identity, networking, and operational tooling.',
    outcomes: ['Secure private connectivity', 'Phased cloud adoption', 'Unified operational visibility'],
    technologies: ['AWS Direct Connect', 'AWS Site-to-Site VPN', 'Azure', 'Google Cloud'],
    href: '/technology-practices/',
  },
  {
    title: 'Managed Cloud Services',
    category: 'business',
    summary:
      'Offload routine patching, monitoring, backup verification, and incident triage to structured cloud operations engineers.',
    outcomes: ['Predictable operational cadence', 'Proactive health monitoring', 'Freed internal engineering time'],
    technologies: ['AWS Systems Manager', 'Amazon CloudWatch', 'AWS CloudTrail'],
    href: '/contact/?interest=Managed+Cloud+Services',
  },
  {
    title: 'Backup & Disaster Recovery',
    category: 'business',
    summary:
      'Protect critical business data with encrypted, immutable backups and tested cross-region recovery strategies.',
    outcomes: ['Defined RTO/RPO alignment', 'Ransomware-resilient vaults', 'Verified recovery runbooks'],
    technologies: ['AWS Backup', 'S3 Object Lock', 'AWS Elastic Disaster Recovery'],
    href: '/contact/?interest=Backup+%26+Disaster+Recovery',
  },
  {
    title: 'Business Process Automation',
    category: 'business',
    summary:
      'Automate repetitive document processing, approvals, and system integrations using event-driven cloud workflows.',
    outcomes: ['Reduced manual handoffs', 'Consistent execution', 'Auditable workflow state'],
    technologies: ['AWS Step Functions', 'Amazon EventBridge', 'AWS Lambda'],
    href: '/contact/?interest=General+Consultation',
  },
  {
    title: 'Digital Platforms & Web Scale',
    category: 'business',
    summary:
      'Architect customer-facing portals, APIs, and SaaS platforms capable of handling seasonal or unpredictable traffic spikes.',
    outcomes: ['Edge-accelerated delivery', 'Auto-scaling compute tiers', 'Resilient data persistence'],
    technologies: ['Amazon CloudFront', 'AWS WAF', 'Application Load Balancer', 'Amazon Aurora'],
    href: '/contact/?interest=Cloud+Infrastructure',
  },
];

