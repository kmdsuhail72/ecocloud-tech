export interface ReferenceArchitecture {
  id: string;
  label: 'Reference Architecture' | 'Example Solution';
  title: string;
  industry: string;
  summary: string;
  businessProblem: string;
  proposedArchitecture: string;
  awsServices: string[];
  implementationApproach: string[];
  expectedBenefits: string[];
  disclaimer: string;
  diagramType: 'nas-backup' | 'sap-aws' | 'three-tier' | 'data-eng' | 'devops-cicd';
}

export const referenceArchitectures: ReferenceArchitecture[] = [
  {
    id: 'nas-backup-s3',
    label: 'Reference Architecture',
    title: 'On-Premises NAS Backup to Amazon S3',
    industry: 'Cross-Industry Infrastructure',
    summary:
      'Replacing tape and secondary local NAS appliances with encrypted, lifecycle-managed off-site backups on Amazon S3.',
    businessProblem:
      'Organizations running on-premises NAS storage often face rising hardware refresh costs, limited physical disaster resilience, and manual tape or local replication workflows.',
    proposedArchitecture:
      'Deploy AWS DataSync or Storage Gateway alongside encrypted TLS transfer into Amazon S3, protected by AWS KMS encryption, S3 Object Lock for immutability, and automated S3 Lifecycle transitions to Glacier tiers.',
    awsServices: ['Amazon S3', 'AWS DataSync', 'AWS KMS', 'S3 Glacier Flexible Retrieval', 'Amazon CloudWatch'],
    implementationApproach: [
      'Audit on-premises NAS share sizes, file change rates, and network bandwidth.',
      'Configure encrypted transfer schedules with bandwidth throttling during business hours.',
      'Enable S3 Versioning, Object Lock (WORM), and KMS customer-managed keys.',
      'Set CloudWatch alarms on failed sync jobs and test file-level restoration drills.',
    ],
    expectedBenefits: [
      'Off-site durability separated from local facility risks',
      'Automated storage tiering to reduce long-term archival expenses',
      'Verifiable backup integrity and scheduled restore testing',
    ],
    disclaimer: 'Illustrative reference architecture. Actual recovery objectives and storage costs depend on data volume and network capacity.',
    diagramType: 'nas-backup',
  },
  {
    id: 'sap-workload-aws',
    label: 'Reference Architecture',
    title: 'Resilient SAP Workload Architecture on AWS',
    industry: 'Manufacturing & Enterprise',
    summary:
      'Designing segmented VPC networking, high-availability compute, and automated backup for business-critical SAP systems.',
    businessProblem:
      'Aging on-premises SAP hardware introduces capacity bottlenecks, prolonged maintenance windows, and complex disaster recovery testing.',
    proposedArchitecture:
      'Provision dedicated production and non-production subnets inside an isolated Amazon VPC, running memory-optimized EC2 instances, high-IOPS EBS volumes, Amazon EFS for shared transport directories, and AWS Backup for scheduled snapshots.',
    awsServices: ['Amazon EC2', 'Amazon EBS', 'Amazon EFS', 'Amazon VPC', 'AWS Backup', 'Amazon CloudWatch'],
    implementationApproach: [
      'Map SAP landscape tiers (Sandbox, Dev, QA, Production) and sizing requirements.',
      'Design Multi-AZ network topology with private subnets and Bastion-free Systems Manager access.',
      'Configure automated volume snapshots, log backups, and cross-region replication.',
      'Validate failover runbooks and monitoring thresholds prior to production cutover.',
    ],
    expectedBenefits: [
      'Consistent environment provisioning across non-production and production tiers',
      'Improved operational visibility into OS, storage, and network telemetry',
      'Repeatable backup and recovery testing without procuring duplicate physical hardware',
    ],
    disclaimer: 'Illustrative architecture pattern. Specific SAP workload sizing and vendor supportability require formal landscape assessment.',
    diagramType: 'sap-aws',
  },
  {
    id: 'three-tier-web-app',
    label: 'Example Solution',
    title: 'High-Availability Three-Tier Web Application',
    industry: 'Retail & SaaS',
    summary:
      'A fault-tolerant presentation, application, and relational database architecture across multiple Availability Zones.',
    businessProblem:
      'Single-server or single-zone web applications suffer downtime during traffic spikes, OS patching, or localized hardware faults.',
    proposedArchitecture:
      'Route traffic through Amazon CloudFront and AWS WAF to an Application Load Balancer, backed by Auto Scaling compute/container instances in private subnets and a Multi-AZ Amazon RDS database in isolated data subnets.',
    awsServices: ['Amazon CloudFront', 'AWS WAF', 'Application Load Balancer', 'Amazon ECS / EC2', 'Amazon RDS Multi-AZ', 'Amazon VPC'],
    implementationApproach: [
      'Establish public, private application, and isolated database subnets across two or more Availability Zones.',
      'Configure security groups enforcing strict least-privilege tier-to-tier traffic.',
      'Attach Auto Scaling policies and centralized CloudWatch logging.',
      'Automate database backups and verify Multi-AZ failover behavior.',
    ],
    expectedBenefits: [
      'Eliminates single points of failure across web, app, and database layers',
      'Absorbs traffic surges automatically without manual server provisioning',
      'Protects application endpoints from common web exploits at the edge',
    ],
    disclaimer: 'Illustrative reference architecture. Capacity and throughput depend on application profiling.',
    diagramType: 'three-tier',
  },
  {
    id: 'data-engineering-aws',
    label: 'Reference Architecture',
    title: 'Modern Data Engineering & Analytics Pipeline',
    industry: 'Financial Services & Retail',
    summary:
      'Consolidating siloed operational exports into a governed Amazon S3 data lake with serverless ETL and BI dashboards.',
    businessProblem:
      'Manual CSV exports and siloed reporting databases slow down decision-making and strain transactional systems.',
    proposedArchitecture:
      'Ingest structured and semi-structured data into raw, curated, and analytics Amazon S3 zones using AWS Glue ETL jobs, catalog schemas in AWS Glue Data Catalog, and query via Amazon Athena and Amazon Redshift for BI dashboards.',
    awsServices: ['Amazon S3', 'AWS Glue', 'Amazon Athena', 'Amazon Redshift', 'Amazon QuickSight', 'AWS Lake Formation'],
    implementationApproach: [
      'Define data zones (Raw, Cleansed, Curated) and partitioning standards in Amazon S3.',
      'Build incremental AWS Glue ETL workflows with schema validation.',
      'Apply fine-grained column and table access controls.',
      'Connect executive and operational dashboards to curated datasets.',
    ],
    expectedBenefits: [
      'Removes analytical query load from production transactional databases',
      'Standardizes business KPIs in a single governed data repository',
      'Scales storage and serverless query compute independently',
    ],
    disclaimer: 'Illustrative example solution designed to demonstrate governed AWS data engineering patterns.',
    diagramType: 'data-eng',
  },
  {
    id: 'devops-automation-eks',
    label: 'Example Solution',
    title: 'Automated DevOps & Container Delivery Pipeline',
    industry: 'Technology & SaaS',
    summary:
      'End-to-end Git-to-Kubernetes delivery incorporating automated testing, container image scanning, and observability.',
    businessProblem:
      'Manual deployments and inconsistent environment configurations lead to release delays, configuration drift, and difficult rollbacks.',
    proposedArchitecture:
      'Use Git-triggered CI/CD pipelines to build Docker images, run automated unit tests and vulnerability scans, push signed images to Amazon ECR, and deploy via GitOps onto Amazon EKS with Prometheus/CloudWatch observability.',
    awsServices: ['Amazon EKS', 'Amazon ECR', 'AWS IAM (IRSA)', 'Amazon CloudWatch', 'Terraform'],
    implementationApproach: [
      'Codify VPC, EKS cluster, and IAM roles using modular Terraform.',
      'Implement CI/CD build, test, and container vulnerability scanning gates.',
      'Configure rolling deployments with automated health checks and fast rollback.',
      'Centralize pod logs, cluster metrics, and deployment audit trails.',
    ],
    expectedBenefits: [
      'Consistent, auditable deployments across dev, staging, and production',
      'Early detection of container vulnerabilities before production release',
      'Faster environment recovery and zero-downtime rolling updates',
    ],
    disclaimer: 'Illustrative reference architecture. Pipeline tooling can adapt to GitHub Actions, GitLab CI, or AWS CodePipeline.',
    diagramType: 'devops-cicd',
  },
];

