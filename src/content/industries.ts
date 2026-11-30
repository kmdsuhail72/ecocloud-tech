export interface ArchitectureNode {
  label: string;
  role: string;
}

export interface IndustryFaq {
  question: string;
  answer: string;
}

export interface IndustrySolution {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  cardTitle: string;
  heroTitle: string;
  icon: string;
  tagline: string;
  description: string;
  requirements: string[];
  challenges: string[];
  keyServices: string[];
  cloudApproach: string;
  awsServices: string[];
  architectureFlow: ArchitectureNode[];
  architectureSupporting: {
    storage: string;
    security: string;
    monitoring: string;
  };
  architectureSummary: string;
  useCases: { title: string; detail: string }[];
  expectedBenefits: string[];
  faqs: IndustryFaq[];
  complianceNote?: string;
  accentColor: string;
}

export const industrySolutions: IndustrySolution[] = [
  {
    id: 'manufacturing',
    slug: 'manufacturing',
    name: 'Manufacturing',
    shortName: 'Manufacturing',
    cardTitle: 'Smart Manufacturing & Industry 4.0',
    heroTitle: 'Smart Manufacturing & Industry 4.0 on AWS',
    icon: 'Factory',
    tagline: 'Connected plant telemetry, resilient ERP hosting, and operational analytics.',
    description:
      'Modernize manufacturing applications, connect operational data, improve infrastructure reliability, and enable data-driven decision-making with AWS.',
    requirements: [
      'Data collection from plant floor systems',
      'Manufacturing application hosting',
      'Equipment monitoring and telemetry',
      'Operational reporting across facilities',
      'Business continuity and backup',
      'Production and quality analytics',
    ],
    challenges: [
      'Aging on-premises plant servers with limited failover and high maintenance overhead',
      'Siloed equipment telemetry and ERP data across multiple production sites',
      'Manual operational reporting delaying visibility into production bottlenecks',
      'Vulnerability of local backups to facility disruptions or hardware failure',
    ],
    keyServices: [
      'Manufacturing Application Hosting',
      'IoT & Operational Data Processing',
      'Predictive Maintenance Analytics',
      'Infrastructure Modernization',
      'Backup & Disaster Recovery',
    ],
    cloudApproach:
      'We design segmented hybrid networks connecting plant environments to durable Amazon S3 data lakes, resilient Amazon EC2 and RDS application tiers, and automated operational telemetry.',
    awsServices: ['Amazon EC2', 'Amazon S3', 'AWS IoT Core', 'Amazon RDS', 'AWS Lambda', 'Amazon CloudWatch'],
    architectureFlow: [
      { label: 'Operational Data', role: 'Plant & PLC Telemetry' },
      { label: 'AWS IoT Core', role: 'Secure Ingestion' },
      { label: 'Amazon S3', role: 'Central Data Lake' },
      { label: 'AWS Lambda & RDS', role: 'Data Processing' },
      { label: 'Analytics Dashboard', role: 'Operational Insights' },
    ],
    architectureSupporting: {
      storage: 'Amazon S3 lifecycle tiering & AWS Backup for ERP/MES volumes',
      security: 'Private VPC subnets, TLS device certificates, and least-privilege IAM',
      monitoring: 'Amazon CloudWatch metrics, log aggregation, and threshold alarms',
    },
    architectureSummary:
      'Plant floor telemetry is ingested securely via AWS IoT Core into an Amazon S3 data lake, processed with serverless AWS Lambda functions and Amazon RDS, and surfaced in operational dashboards while Amazon CloudWatch monitors pipeline health.',
    useCases: [
      {
        title: 'Centralized ERP & MES Hosting',
        detail: 'Migrate manufacturing execution and resource planning workloads to Multi-AZ Amazon EC2 and Amazon RDS for higher resilience.',
      },
      {
        title: 'Multi-Site Telemetry Aggregation',
        detail: 'Consolidate equipment sensor streams across facilities into Amazon S3 for unified quality and throughput reporting.',
      },
      {
        title: 'Predictive Maintenance Foundations',
        detail: 'Structure historical vibration, temperature, and runtime logs to help engineering teams identify recurring failure patterns.',
      },
      {
        title: 'Off-Site Plant Backup & Recovery',
        detail: 'Replicate critical production configurations and historical archives to encrypted cloud vaults.',
      },
    ],
    expectedBenefits: [
      'Improved visibility across distributed manufacturing facilities',
      'Reduced dependence on aging local server hardware',
      'Repeatable backup and disaster recovery workflows',
      'Scalable foundation for industrial analytics and automation',
    ],
    faqs: [
      {
        question: 'Can AWS integrate with existing on-premises plant systems?',
        answer:
          'Yes. Using hybrid networking such as AWS Site-to-Site VPN or AWS Direct Connect alongside secure edge gateways, plant systems can transmit telemetry while keeping latency-sensitive controls local.',
      },
      {
        question: 'How do you minimize disruption during manufacturing application migrations?',
        answer:
          'We schedule discovery, replication, and cutover testing around planned maintenance windows and maintain documented rollback procedures.',
      },
      {
        question: 'How is operational data protected in transit and at rest?',
        answer:
          'Telemetry uses encrypted TLS channels, and stored data in Amazon S3 and Amazon RDS is encrypted with AWS KMS keys and governed by least-privilege IAM policies.',
      },
      {
        question: 'Do we need to replace our entire ERP to benefit from cloud modernization?',
        answer:
          'No. Many manufacturers start by rehosting core applications on resilient AWS infrastructure and building a parallel analytics layer in Amazon S3.',
      },
    ],
    accentColor: '#00C8FF',
  },
  {
    id: 'financial-services',
    slug: 'financial-services',
    name: 'Financial Services',
    shortName: 'Financial Services',
    cardTitle: 'Secure Cloud Solutions for Financial Services',
    heroTitle: 'Secure Cloud Solutions for Financial Services',
    icon: 'Landmark',
    tagline: 'High-availability architectures with strict access governance and auditability.',
    description:
      'Build scalable digital financial platforms with security-focused architecture, resilient infrastructure, centralized monitoring, and controlled data access.',
    requirements: [
      'High availability across Availability Zones',
      'Strong security and encryption controls',
      'Tested disaster recovery procedures',
      'Comprehensive API and access auditing',
      'Scalable digital banking and client portals',
      'Granular cost governance by business unit',
    ],
    challenges: [
      'Strict expectations around access control, audit logging, and data encryption',
      'Single-zone or legacy infrastructure creating operational risk during peak transaction periods',
      'Fragmented monitoring across core financial systems and customer-facing portals',
      'Difficulty attributing cloud infrastructure costs across business units',
    ],
    keyServices: [
      'Banking Application Infrastructure',
      'Secure Cloud Migration',
      'Identity & Access Management',
      'Disaster Recovery',
      'Data Analytics',
      'Monitoring and Governance',
    ],
    cloudApproach:
      'We implement segmented Amazon VPC topologies, strict AWS IAM least-privilege boundaries, AWS KMS encryption, and centralized CloudWatch and audit visibility.',
    awsServices: ['Amazon EC2', 'Amazon RDS', 'Amazon VPC', 'AWS IAM', 'AWS KMS', 'Amazon CloudWatch'],
    architectureFlow: [
      { label: 'Client Applications', role: 'HTTPS Edge Ingress' },
      { label: 'Amazon VPC & ALB', role: 'Segmented Routing' },
      { label: 'Amazon EC2 Tier', role: 'Multi-AZ Compute' },
      { label: 'Amazon RDS Multi-AZ', role: 'Encrypted Data Tier' },
      { label: 'Audit & Analytics', role: 'Central Governance' },
    ],
    architectureSupporting: {
      storage: 'Encrypted Amazon EBS volumes and cross-region RDS snapshots',
      security: 'AWS IAM role boundaries, AWS KMS customer-managed keys, and private subnets',
      monitoring: 'Amazon CloudWatch alarms, VPC Flow Logs, and centralized API audit trails',
    },
    architectureSummary:
      'Financial traffic enters through isolated public load balancers into private Multi-AZ Amazon EC2 compute tiers backed by encrypted Multi-AZ Amazon RDS databases, with AWS IAM, AWS KMS, and Amazon CloudWatch enforcing access governance and visibility.',
    useCases: [
      {
        title: 'Resilient Client & Advisor Portals',
        detail: 'Host customer-facing financial portals across multiple Availability Zones with automated health checks and failover.',
      },
      {
        title: 'Centralized Identity & Access Governance',
        detail: 'Replace shared administrative credentials with federated, least-privilege AWS IAM roles and session auditing.',
      },
      {
        title: 'Tested Disaster Recovery Environments',
        detail: 'Establish documented pilot-light or warm-standby recovery topologies with scheduled restoration drills.',
      },
      {
        title: 'Governed Financial Data Warehousing',
        detail: 'Separate analytical reporting from transactional databases to keep core systems responsive.',
      },
    ],
    expectedBenefits: [
      'Stronger isolation between public ingress, application logic, and financial data',
      'Clearer audit trails across infrastructure changes and API access',
      'Improved resilience against single-zone disruptions',
      'Transparent cost allocation across financial product teams',
    ],
    faqs: [
      {
        question: 'Does Ecocloud Tech guarantee regulatory compliance?',
        answer:
          'No cloud provider or consulting partner can guarantee compliance in isolation. We design technical controls—such as encryption, IAM boundaries, and audit logging—that support your organization’s broader governance and compliance program.',
      },
      {
        question: 'How is sensitive financial data isolated inside AWS?',
        answer:
          'We place databases in isolated private subnets with no public internet route, restrict traffic via stateful security groups, and enforce encryption at rest and in transit.',
      },
      {
        question: 'Can we test disaster recovery without impacting production?',
        answer:
          'Yes. Isolated AWS accounts and Infrastructure as Code allow repeatable recovery drills in separate environments.',
      },
      {
        question: 'How do you manage infrastructure costs for regulated workloads?',
        answer:
          'We implement strict tagging policies, AWS Budgets alerts, and regular rightsizing reviews tailored to steady-state and peak workloads.',
      },
    ],
    accentColor: '#FF9900',
  },
  {
    id: 'healthcare',
    slug: 'healthcare',
    name: 'Healthcare',
    shortName: 'Healthcare',
    cardTitle: 'Modern Healthcare Cloud Solutions',
    heroTitle: 'Modern Healthcare Cloud Solutions',
    icon: 'HeartPulse',
    tagline: 'Controlled, encrypted infrastructure built to support sensitive health workloads.',
    description:
      'Support healthcare applications and digital services with resilient cloud infrastructure, data integration, strong access controls, and analytics capabilities.',
    requirements: [
      'Secure clinical and patient application hosting',
      'Role-based controlled access',
      'Encrypted, immutable backup strategies',
      'Reliable multi-AZ infrastructure',
      'Medical data processing pipelines',
      'Governed healthcare analytics',
    ],
    challenges: [
      'Protecting sensitive clinical and patient datasets with strict access boundaries',
      'Integrating data across legacy EHR systems, portals, and laboratory platforms',
      'Ensuring reliable uptime and rapid recovery for critical healthcare applications',
      'Modernizing monolithic healthcare software without disrupting clinical workflows',
    ],
    keyServices: [
      'Healthcare Application Hosting',
      'Data Integration',
      'Secure Data Storage',
      'Backup and Recovery',
      'Application Modernization',
      'Healthcare Analytics',
    ],
    cloudApproach:
      'We architect isolated VPC environments with least-privilege access, AWS KMS encryption, automated backup policies, and governed data pipelines—aligned with your security governance without implying guaranteed regulatory compliance.',
    awsServices: ['Amazon EC2', 'Amazon S3', 'Amazon RDS', 'AWS Lambda', 'AWS KMS', 'Amazon CloudWatch'],
    architectureFlow: [
      { label: 'Clinical & Portal Apps', role: 'Authenticated Access' },
      { label: 'Amazon EC2 & Lambda', role: 'Application & ETL' },
      { label: 'Amazon RDS & S3', role: 'KMS-Encrypted Storage' },
      { label: 'Analytics Layer', role: 'Governed Reporting' },
    ],
    architectureSupporting: {
      storage: 'KMS-encrypted Amazon S3 buckets and automated Amazon RDS backups',
      security: 'Strict role-based access, private subnets, and audit logging',
      monitoring: 'Amazon CloudWatch health dashboards and operational alerting',
    },
    architectureSummary:
      'Healthcare applications run on isolated Amazon EC2 and serverless AWS Lambda tiers connected to KMS-encrypted Amazon RDS and Amazon S3 storage, with Amazon CloudWatch providing continuous operational visibility.',
    useCases: [
      {
        title: 'Patient Portal & Telehealth Hosting',
        detail: 'Run responsive digital health applications on Multi-AZ AWS compute and managed relational databases.',
      },
      {
        title: 'Interoperable Data Integration',
        detail: 'Use event-driven AWS Lambda workflows to normalize and route clinical or operational data feeds.',
      },
      {
        title: 'Immutable Healthcare Backups',
        detail: 'Protect critical records and application snapshots using encrypted, retention-locked backup policies.',
      },
      {
        title: 'Operational & Capacity Analytics',
        detail: 'Consolidate anonymized operational metrics in Amazon S3 to support staffing and resource planning.',
      },
    ],
    expectedBenefits: [
      'Consistent access control and encryption across storage and database tiers',
      'Higher reliability for patient-facing and clinical support applications',
      'Cleaner data pipelines connecting disparate healthcare systems',
      'Documented backup and restoration procedures for business continuity',
    ],
    complianceNote:
      'Using AWS services does not automatically guarantee regulatory compliance (such as HIPAA or regional health data laws). Compliance depends on customer governance, BAA execution where applicable, and shared-responsibility implementation.',
    faqs: [
      {
        question: 'Does deploying on AWS automatically make our healthcare app compliant?',
        answer:
          'No. AWS provides security-capable infrastructure, but regulatory compliance depends on how applications are architected, configured, governed, and operated under the shared responsibility model.',
      },
      {
        question: 'How are healthcare backups protected against accidental deletion?',
        answer:
          'We configure encrypted backup vaults with strict IAM permissions and retention locks to protect recovery points.',
      },
      {
        question: 'Can you help integrate legacy healthcare databases with modern analytics?',
        answer:
          'Yes. We design controlled extraction and transformation pipelines into Amazon S3 and Amazon RDS while keeping source systems stable.',
      },
      {
        question: 'How do you handle access control for engineering and operations teams?',
        answer:
          'We enforce least-privilege IAM roles, eliminate shared credentials, and log administrative actions for auditability.',
      },
    ],
    accentColor: '#5CE65C',
  },
  {
    id: 'retail-ecommerce',
    slug: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    shortName: 'Retail & E-commerce',
    cardTitle: 'Scalable Cloud Solutions for Digital Commerce',
    heroTitle: 'Scalable Cloud Solutions for Digital Commerce',
    icon: 'ShoppingBag',
    tagline: 'Elastic storefronts engineered for peak seasonal demand and fast checkout.',
    description:
      'Create responsive and scalable digital commerce platforms capable of supporting customer experiences, inventory systems, analytics, and changing traffic demands.',
    requirements: [
      'Scalable storefront infrastructure',
      'Seasonal and promotional traffic handling',
      'Low-latency database performance',
      'Customer behavior and sales analytics',
      'Real-time inventory system integration',
      'WAF-protected online applications',
    ],
    challenges: [
      'Storefront slowdowns or outages during promotional campaigns and seasonal peaks',
      'High-latency media delivery and unoptimized product catalog queries',
      'Disconnected inventory, order management, and customer analytics systems',
      'Over-provisioning static servers year-round just to survive brief traffic spikes',
    ],
    keyServices: [
      'E-commerce Website Hosting',
      'Scalable Web Applications',
      'Content Delivery',
      'Order and Inventory Integration',
      'Customer Analytics',
      'Database Optimization',
    ],
    cloudApproach:
      'We pair Amazon CloudFront edge caching and Elastic Load Balancing with auto-scaling Amazon EC2 tiers and tuned Amazon RDS databases to keep storefronts fast under variable demand.',
    awsServices: ['Amazon EC2', 'Elastic Load Balancing', 'Amazon RDS', 'Amazon CloudFront', 'Amazon S3', 'Amazon CloudWatch'],
    architectureFlow: [
      { label: 'Users', role: 'Global Shoppers' },
      { label: 'Amazon CloudFront', role: 'Edge CDN & Caching' },
      { label: 'Application Load Balancer', role: 'Traffic Distribution' },
      { label: 'Amazon EC2 App Tier', role: 'Auto-Scaling Storefront' },
      { label: 'Amazon RDS', role: 'Transactional Catalog & Orders' },
    ],
    architectureSupporting: {
      storage: 'Amazon S3 for product media, static assets, and order exports',
      security: 'Edge HTTPS termination, security groups, and least-privilege IAM',
      monitoring: 'Amazon CloudWatch latency, error-rate, and scaling metrics',
    },
    architectureSummary:
      'Shoppers connect via Amazon CloudFront for fast static and media delivery from Amazon S3, while dynamic checkout and catalog requests flow through an Application Load Balancer to auto-scaling Amazon EC2 instances and Amazon RDS.',
    useCases: [
      {
        title: 'Elastic Peak-Season Storefronts',
        detail: 'Scale storefront compute automatically during flash sales and holiday traffic without paying for idle peak capacity year-round.',
      },
      {
        title: 'Global Product Media Delivery',
        detail: 'Serve high-resolution catalog images and assets from Amazon S3 through Amazon CloudFront edge locations.',
      },
      {
        title: 'Order & Inventory Synchronization',
        detail: 'Connect storefront checkouts with warehouse and ERP inventory systems reliably.',
      },
      {
        title: 'Sales & Funnel Analytics',
        detail: 'Export order and session data into Amazon S3 for merchandising and retention analysis.',
      },
    ],
    expectedBenefits: [
      'Consistent storefront responsiveness during promotional surges',
      'Lower database load via edge caching and query optimization',
      'Better alignment between infrastructure spend and traffic patterns',
      'Improved visibility into checkout latency and application errors',
    ],
    faqs: [
      {
        question: 'How does cloud architecture handle sudden promotional traffic spikes?',
        answer:
          'By combining Amazon CloudFront caching with Elastic Load Balancing and Auto Scaling groups, capacity expands automatically as request volume rises.',
      },
      {
        question: 'Can you optimize our existing e-commerce database?',
        answer:
          'Yes. We review indexing, connection pooling, read-replica offloading, and caching strategies on Amazon RDS to reduce checkout bottlenecks.',
      },
      {
        question: 'Where should product images and digital assets be stored?',
        answer:
          'Amazon S3 paired with Amazon CloudFront provides durable, edge-cached delivery without burdening application servers.',
      },
      {
        question: 'Can we integrate third-party ERP or POS inventory systems?',
        answer:
          'Yes. We build resilient API and event-driven integrations to keep online stock levels synchronized.',
      },
    ],
    accentColor: '#A855F7',
  },
  {
    id: 'automotive',
    slug: 'automotive',
    name: 'Automotive',
    shortName: 'Automotive',
    cardTitle: 'Connected Automotive & Digital Mobility Solutions',
    heroTitle: 'Connected Automotive & Digital Mobility Solutions',
    icon: 'Car',
    tagline: 'Modernizing dealer networks, inventory platforms, and connected customer apps.',
    description:
      'Support connected automotive platforms, dealership applications, analytics, and digital customer services through scalable cloud infrastructure.',
    requirements: [
      'Centralized vehicle inventory systems',
      'Digital sales and configurator platforms',
      'Dealer management system (DMS) integration',
      'Sales and after-sales analytics',
      'Customer mobile and web applications',
      'Legacy application cloud modernization',
    ],
    challenges: [
      'Fragmented dealer management systems and regional inventory databases',
      'Legacy automotive portals struggling with modern mobile and web API workloads',
      'Scaling telemetry and connected-vehicle data ingestion reliably',
      'Protecting customer and dealership integration endpoints with strong API security',
    ],
    keyServices: [
      'Dealer Management Applications',
      'Connected Vehicle Data',
      'Analytics and Reporting',
      'Secure API Integration',
      'Cloud Application Modernization',
      'Backup and Recovery',
    ],
    cloudApproach:
      'We modernize dealer and mobility backends using Amazon API Gateway, serverless AWS Lambda integrations, resilient Amazon EC2/RDS tiers, and centralized Amazon S3 analytics.',
    awsServices: ['Amazon EC2', 'Amazon S3', 'Amazon RDS', 'AWS Lambda', 'Amazon API Gateway', 'Amazon CloudWatch'],
    architectureFlow: [
      { label: 'Dealers & Mobility Apps', role: 'Web & Mobile Clients' },
      { label: 'Amazon API Gateway', role: 'Managed API Layer' },
      { label: 'AWS Lambda & EC2', role: 'Business & DMS Logic' },
      { label: 'Amazon RDS & S3', role: 'Inventory & Telemetry' },
      { label: 'Reporting & Analytics', role: 'Network Insights' },
    ],
    architectureSupporting: {
      storage: 'Amazon S3 for vehicle media, documents, and telemetry archives',
      security: 'API throttling, IAM authorization, and encrypted data persistence',
      monitoring: 'Amazon CloudWatch API latency, error tracking, and fleet health',
    },
    architectureSummary:
      'Dealership portals and mobile apps communicate through Amazon API Gateway to serverless AWS Lambda and Amazon EC2 services, persisting inventory in Amazon RDS and telemetry/media in Amazon S3.',
    useCases: [
      {
        title: 'Unified Vehicle Inventory APIs',
        detail: 'Expose real-time stock, pricing, and specification data across dealer websites and partner portals via Amazon API Gateway.',
      },
      {
        title: 'Dealership Application Modernization',
        detail: 'Migrate aging DMS components to managed AWS compute and databases for improved availability.',
      },
      {
        title: 'Connected Mobility Telemetry Storage',
        detail: 'Ingest and archive vehicle diagnostic or fleet events into structured Amazon S3 buckets.',
      },
      {
        title: 'After-Sales & Service Analytics',
        detail: 'Consolidate service bay, parts, and warranty records to support operational planning.',
      },
    ],
    expectedBenefits: [
      'Reliable API integration across dealer networks and digital storefronts',
      'Faster delivery of customer-facing web and mobile mobility features',
      'Centralized inventory and after-sales visibility',
      'Consistent backup and recovery across regional automotive workloads',
    ],
    faqs: [
      {
        question: 'Can you integrate with existing Dealer Management Systems (DMS)?',
        answer:
          'Yes. We design API and scheduled synchronization layers using Amazon API Gateway and AWS Lambda to bridge legacy DMS platforms with modern cloud apps.',
      },
      {
        question: 'How do you handle spiky traffic on vehicle configurator or campaign sites?',
        answer:
          'We combine edge caching, auto-scaling compute, and managed databases so promotional launches remain responsive.',
      },
      {
        question: 'How is connected vehicle or fleet telemetry stored cost-effectively?',
        answer:
          'We partition telemetry in Amazon S3 and apply lifecycle policies to transition older raw logs to lower-cost archival storage.',
      },
      {
        question: 'Can non-production testing environments be spun up quickly for dealer integrations?',
        answer:
          'Yes. Infrastructure as Code allows repeatable staging environments for partner API validation.',
      },
    ],
    accentColor: '#38BDF8',
  },
  {
    id: 'technology-saas',
    slug: 'technology-saas',
    name: 'Technology & SaaS',
    shortName: 'Technology & SaaS',
    cardTitle: 'Cloud-Native Platforms for Technology Businesses',
    heroTitle: 'Cloud-Native Platforms for Technology Businesses',
    icon: 'Code2',
    tagline: 'Multi-tenant container platforms, automated CI/CD, and deep observability.',
    description:
      'Help software companies build, deploy, monitor, and scale cloud-native applications using AWS infrastructure, container orchestration, and DevOps automation.',
    requirements: [
      'Kubernetes and container orchestration',
      'Automated CI/CD release pipelines',
      'Isolated dev, staging, and production environments',
      'Elastic multi-tenant scaling',
      'Full-stack observability and tracing',
      'Automated DevSecOps security scanning',
    ],
    challenges: [
      'Manual deployment steps slowing down product engineering release velocity',
      'Configuration drift between development, staging, and production clusters',
      'Lack of unified observability across microservices and container workloads',
      'Managing multi-tenant isolation and IAM permissions cleanly as products scale',
    ],
    keyServices: [
      'Cloud-Native Application Development',
      'Kubernetes Infrastructure',
      'CI/CD Automation',
      'Infrastructure as Code',
      'Containerized Workloads',
      'Observability and Monitoring',
    ],
    cloudApproach:
      'We build standardized Amazon EKS and Amazon ECS platforms backed by Amazon ECR, Terraform Infrastructure as Code, automated CI/CD pipelines, and centralized Amazon CloudWatch observability.',
    awsServices: ['Amazon EKS', 'Amazon ECS', 'Amazon EC2', 'Amazon ECR', 'Amazon CloudWatch', 'AWS IAM'],
    architectureFlow: [
      { label: 'Git & CI/CD', role: 'Build, Test & Scan' },
      { label: 'Amazon ECR', role: 'Signed Container Registry' },
      { label: 'Amazon EKS / ECS', role: 'Container Orchestration' },
      { label: 'Amazon EC2 Nodes', role: 'Auto-Scaling Compute' },
      { label: 'Amazon CloudWatch', role: 'Logs & Metrics' },
    ],
    architectureSupporting: {
      storage: 'Amazon ECR image lifecycle policies & persistent EBS/EFS volumes',
      security: 'AWS IAM Roles for Service Accounts (IRSA) & image vulnerability scanning',
      monitoring: 'Amazon CloudWatch Container Insights and deployment alerting',
    },
    architectureSummary:
      'Code changes trigger automated CI/CD builds pushed to Amazon ECR and deployed onto Amazon EKS or Amazon ECS clusters running on auto-scaling Amazon EC2 nodes, governed by AWS IAM and observed via Amazon CloudWatch.',
    useCases: [
      {
        title: 'Production Kubernetes (EKS) Foundations',
        detail: 'Stand up repeatable, multi-AZ Amazon EKS clusters with node auto-scaling and least-privilege IAM.',
      },
      {
        title: 'Automated Container CI/CD',
        detail: 'Automate Docker builds, security scans, and rolling deployments from Git pull requests to production.',
      },
      {
        title: 'Environment Parity with IaC',
        detail: 'Provision identical dev, staging, and production environments using modular Terraform.',
      },
      {
        title: 'Microservices Observability',
        detail: 'Centralize container logs, latency metrics, and error alerts for faster incident triage.',
      },
    ],
    expectedBenefits: [
      'Faster, more repeatable software release cycles',
      'Reduced environment drift and deployment-related incidents',
      'Clearer visibility into microservice performance and resource utilization',
      'Scalable container foundations ready for multi-tenant SaaS growth',
    ],
    faqs: [
      {
        question: 'Should our SaaS platform use Amazon ECS or Amazon EKS?',
        answer:
          'Amazon ECS is often ideal for teams wanting simpler AWS-native container orchestration, while Amazon EKS fits organizations standardized on Kubernetes APIs and ecosystem tooling. We help evaluate the best fit for your team.',
      },
      {
        question: 'How do you secure container workloads on AWS?',
        answer:
          'We combine Amazon ECR image scanning, private VPC networking, least-privilege IAM roles per service, and automated CI/CD security checks.',
      },
      {
        question: 'Can you work with our existing GitHub Actions or GitLab CI pipelines?',
        answer:
          'Yes. We integrate directly with GitHub Actions, GitLab CI, or AWS-native pipelines using short-lived OIDC authentication.',
      },
      {
        question: 'How do you help SaaS teams control container infrastructure costs?',
        answer:
          'We configure cluster auto-scaling, rightsize node groups, evaluate Graviton instances, and set up environment tagging.',
      },
    ],
    accentColor: '#00C8FF',
  },
];
