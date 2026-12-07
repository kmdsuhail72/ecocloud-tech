import awsCloudFrontIcon from "@/assets/aws-icons/aws-cloudfront.svg";
import awsAthenaIcon from "@/assets/aws-icons/aws-athena.svg";
import awsStepFunctionsIcon from "@/assets/aws-icons/aws-step-functions.svg";
import awsEc2Icon from "@/assets/aws-icons/aws-ec2.svg";
import awsEcsIcon from "@/assets/aws-icons/aws-ecs.svg";
import awsRdsIcon from "@/assets/aws-icons/aws-rds.svg";
import awsCodeBuildIcon from "@/assets/aws-icons/aws-codebuild.svg";
import awsS3Icon from "@/assets/aws-icons/aws-s3.svg";
import awsGlueIcon from "@/assets/aws-icons/aws-glue.svg";
import awsCostIcon from "@/assets/aws-icons/aws-cost.svg";
import awsSustainableIcon from "@/assets/aws-icons/aws-sustainable.svg";
import awsEventBridgeIcon from "@/assets/aws-icons/aws-eventbridge.svg";
import awsApiGatewayIcon from "@/assets/aws-icons/aws-api-gateway.svg";
import awsCloudWatchIcon from "@/assets/aws-icons/aws-cloudwatch.svg";
import awsSecurityIcon from "@/assets/aws-icons/aws-security.svg";

export interface AwsTechItem {
  name: string;
  role: string;
  description: string;
  iconSrc: string;
}

export interface SolutionMetric {
  value: string;
  label: string;
}

export interface SolutionPhase {
  step: string;
  title: string;
  detail: string;
}

export interface BusinessSolution {
  id: "web-platforms" | "data-analytics" | "process-automation";
  number: string;
  title: string;
  tagline: string;
  intro: string;
  text: string;
  iconSrc: string;
  iconAlt: string;
  toolsSummary: string;
  outcomes: string[];
  headlineMetric: SolutionMetric;
  metrics: SolutionMetric[];
  challenges: { title: string; detail: string }[];
  capabilities: { title: string; detail: string }[];
  awsStack: AwsTechItem[];
  phases: SolutionPhase[];
  idealFor: string[];
}

export const BUSINESS_SOLUTIONS: BusinessSolution[] = [
  {
    id: "web-platforms",
    number: "01",
    title: "Web Platforms",
    tagline: "Resilient, auto-scaling portals and digital products engineered on AWS.",
    intro: "Build a dependable digital foundation for your customers and your team.",
    text: "From customer portals to business applications, we design AWS platforms that adapt to demand, protect your data and support faster releases.",
    iconSrc: awsCloudFrontIcon,
    iconAlt: "Amazon CloudFront Web Platforms icon",
    toolsSummary: "Amazon EC2 · Amazon ECS · Amazon RDS · Amazon CloudFront",
    outcomes: [
      "Keep customer-facing applications available",
      "Scale capacity as traffic changes",
      "Release updates with automated delivery pipelines",
    ],
    headlineMetric: {
      value: "99.99%",
      label: "Multi-AZ platform availability target across customer workloads",
    },
    metrics: [
      { value: "Up to 3x", label: "Faster feature releases via CI/CD automation" },
      { value: "< 40ms", label: "Edge response caching with global CDN routing" },
      { value: "Zero", label: "Single-server bottlenecks or manual cutovers" },
    ],
    challenges: [
      {
        title: "Traffic surges stall sluggish legacy servers",
        detail: "Campaign launches, seasonal billing windows, or enterprise onboarding events overwhelm fixed VMs and drop active customer sessions.",
      },
      {
        title: "Risky, late-night manual deployments",
        detail: "SSH-based releases and unverified config edits introduce downtime whenever your product team ships bug fixes or new features.",
      },
      {
        title: "Compliance & edge security blind spots",
        detail: "Public endpoints need WAF rules, encrypted databases, automated backups, and strict IAM boundaries without slowing down developers.",
      },
    ],
    capabilities: [
      {
        title: "Auto-scaling Multi-AZ architecture",
        detail: "Load-balanced compute across Availability Zones automatically adds capacity during traffic peaks and scales down during quiet hours.",
      },
      {
        title: "Managed database & zero-downtime backups",
        detail: "Amazon RDS Multi-AZ with automated point-in-time recovery, encrypted storage at rest, and read replicas for heavy workloads.",
      },
      {
        title: "Automated blue/green CI/CD pipelines",
        detail: "Every commit runs tests, container builds, and staged health checks before shifting live user traffic cleanly.",
      },
      {
        title: "Edge acceleration & WAF protection",
        detail: "Global CloudFront edge caching pairs with AWS WAF and SSL/TLS certificates to block bad bots while cutting latency.",
      },
    ],
    awsStack: [
      {
        name: "Amazon CloudFront",
        role: "Edge CDN & Security",
        description: "Low-latency global content delivery, custom TLS certificates, and edge security filtering.",
        iconSrc: awsCloudFrontIcon,
      },
      {
        name: "Amazon ECS",
        role: "Managed Containers",
        description: "Zero-downtime container orchestration on Fargate or EC2 with health-checked rolling updates.",
        iconSrc: awsEcsIcon,
      },
      {
        name: "Amazon EC2",
        role: "Elastic Compute",
        description: "Right-sized Auto Scaling compute groups powered by Graviton instances for higher efficiency.",
        iconSrc: awsEc2Icon,
      },
      {
        name: "Amazon RDS",
        role: "Managed Relational DB",
        description: "Multi-AZ PostgreSQL or MySQL with automated failover, snapshots, and encryption.",
        iconSrc: awsRdsIcon,
      },
      {
        name: "AWS CodeBuild & CI/CD",
        role: "Release Automation",
        description: "Automated test, image build, and deployment pipelines eliminating manual release steps.",
        iconSrc: awsCodeBuildIcon,
      },
      {
        name: "Amazon CloudWatch & AWS Shield",
        role: "Observability & Defense",
        description: "Proactive uptime alarms, structured logs, synthetic checks, and DDoS mitigation.",
        iconSrc: awsCloudWatchIcon,
      },
    ],
    phases: [
      {
        step: "01",
        title: "Architecture & Workload Assessment",
        detail: "Review current traffic patterns, database bottlenecks, recovery targets (RPO/RTO), and security compliance requirements.",
      },
      {
        step: "02",
        title: "Infrastructure-as-Code Buildout",
        detail: "Provision isolated VPC subnets, ECS/EC2 compute, Multi-AZ RDS, CloudFront CDN, and automated CI/CD pipelines.",
      },
      {
        step: "03",
        title: "Load Testing, Cutover & Team Enablement",
        detail: "Validate auto-scaling under simulated spikes, complete zero-downtime DNS cutover, and hand over runbooks and dashboards.",
      },
    ],
    idealFor: [
      "Customer & partner web portals requiring 24/7 uptime",
      "High-growth SaaS products outgrowing single-server hosting",
      "E-commerce storefronts handling seasonal flash sales",
      "Regulated B2B platforms needing WAF, audit trails, and Multi-AZ failover",
    ],
  },
  {
    id: "data-analytics",
    number: "02",
    title: "Data & Analytics",
    tagline: "Turn scattered operational data into fast, trustworthy decisions on AWS.",
    intro: "Turn scattered business data into a clearer view of performance.",
    text: "Bring your data together with secure storage, reliable pipelines and reporting that helps teams make informed decisions across the business.",
    iconSrc: awsAthenaIcon,
    iconAlt: "Amazon Athena Data & Analytics icon",
    toolsSummary: "Amazon S3 · AWS Glue · Amazon Athena · Amazon QuickSight",
    outcomes: [
      "Connect data from different business systems",
      "Reduce manual reporting and reconciliation",
      "Track the metrics that matter to your team",
    ],
    headlineMetric: {
      value: "100%",
      label: "Unified, query-ready source of truth across ERP, CRM, and product data",
    },
    metrics: [
      { value: "Minutes", label: "Refreshed KPI dashboards instead of weekly spreadsheets" },
      { value: "Pay-per-query", label: "Serverless SQL economics with zero idle warehouse bills" },
      { value: "Encrypted", label: "Fine-grained column access, lineage, and audit logging" },
    ],
    challenges: [
      {
        title: "Spreadsheet chaos across departments",
        detail: "Finance, operations, and sales export conflicting CSVs every Monday morning instead of looking at shared live numbers.",
      },
      {
        title: "Fragile scripts that break silently",
        detail: "Ad-hoc cron jobs fail without alerts when upstream schemas change, leaving leadership with stale reports.",
      },
      {
        title: "Overpaying for always-on clusters",
        detail: "Traditional BI databases run 24/7 at peak cost even though analysts query reports only during business hours.",
      },
    ],
    capabilities: [
      {
        title: "Centralized Amazon S3 data lakehouse",
        detail: "Partitioned Parquet/Iceberg layers organize raw, curated, and analytics-ready datasets with automatic lifecycle tiering.",
      },
      {
        title: "Automated AWS Glue ETL pipelines",
        detail: "Schema discovery, deduplication, and scheduled or event-driven transformations with instant failure alerting.",
      },
      {
        title: "Serverless SQL querying via Athena",
        detail: "Run fast ANSI SQL queries directly against curated S3 datasets without managing servers or clusters.",
      },
      {
        title: "Executive BI dashboards with QuickSight",
        detail: "Interactive, mobile-friendly dashboards with scheduled email digests and row-level permissions.",
      },
    ],
    awsStack: [
      {
        name: "Amazon S3",
        role: "Cloud Data Lake",
        description: "Eleven-nines durable storage organized into bronze, silver, and gold analytics zones.",
        iconSrc: awsS3Icon,
      },
      {
        name: "AWS Glue",
        role: "Serverless ETL & Catalog",
        description: "Managed Spark jobs and Data Catalog indexing schemas across transactional databases and SaaS feeds.",
        iconSrc: awsGlueIcon,
      },
      {
        name: "Amazon Athena",
        role: "Serverless SQL Analytics",
        description: "Interactive petabyte-scale SQL queries directly over S3 with pay-per-terabyte pricing.",
        iconSrc: awsAthenaIcon,
      },
      {
        name: "Amazon QuickSight",
        role: "Business Intelligence",
        description: "Fast SPICE-backed dashboards with row-level security and automated scheduled reports.",
        iconSrc: awsCostIcon,
      },
      {
        name: "AWS Shield & IAM",
        role: "Data Governance",
        description: "Strict KMS encryption keys, bucket policies, and auditable role-based access control.",
        iconSrc: awsSecurityIcon,
      },
      {
        name: "Amazon CloudWatch",
        role: "Pipeline Monitoring",
        description: "Real-time job freshness alerts and SLA tracking on every scheduled ingestion run.",
        iconSrc: awsCloudWatchIcon,
      },
    ],
    phases: [
      {
        step: "01",
        title: "Source Mapping & KPI Alignment",
        detail: "Inventory ERP, billing, CRM, and application data sources and define canonical business definitions.",
      },
      {
        step: "02",
        title: "Lakehouse & Automated ETL Setup",
        detail: "Deploy partitioned S3 layers, Glue crawlers/transforms, and governed Athena datasets.",
      },
      {
        step: "03",
        title: "Dashboard Rollout & Self-Service Training",
        detail: "Publish role-scoped QuickSight dashboards and train analysts to explore metrics independently.",
      },
    ],
    idealFor: [
      "Operations teams reconciling finance, inventory, and order metrics",
      "SaaS products needing customer usage & retention analytics",
      "Multi-branch businesses consolidating regional reporting",
      "Growing teams migrating off expensive legacy BI appliances",
    ],
  },
  {
    id: "process-automation",
    number: "03",
    title: "Process Automation",
    tagline: "Connect business apps and eliminate repetitive manual work with serverless AWS workflows.",
    intro: "Give your people more time for work that makes a difference.",
    text: "Replace repetitive handoffs with connected workflows, event-driven services and integrations tailored to the way your business operates.",
    iconSrc: awsStepFunctionsIcon,
    iconAlt: "AWS Step Functions Process Automation icon",
    toolsSummary: "AWS Lambda · AWS Step Functions · Amazon EventBridge · Amazon API Gateway",
    outcomes: [
      "Automate routine tasks and approvals",
      "Connect applications without manual handoffs",
      "Track workflow progress and handle exceptions",
    ],
    headlineMetric: {
      value: "70%+",
      label: "Reduction in repetitive manual handoffs and email approvals",
    },
    metrics: [
      { value: "Pay-per-run", label: "Zero idle compute cost between workflow triggers" },
      { value: "Auditable", label: "Every step state, retry, and approval logged cleanly" },
      { value: "Resilient", label: "Built-in dead-letter queues and exponential retries" },
    ],
    challenges: [
      {
        title: "Teams stuck copying data between tools",
        detail: "Employees re-key invoices, onboarding checklists, and ticket updates across disconnected SaaS and internal databases.",
      },
      {
        title: "Approval bottlenecks hidden in email threads",
        detail: "Without structured state tracking, delayed sign-offs stall customer onboarding or compliance reviews.",
      },
      {
        title: "Unreliable third-party webhook scripts",
        detail: "A brief API outage drops critical fulfillment or billing events with no automatic retry or alerting.",
      },
    ],
    capabilities: [
      {
        title: "Orchestrated AWS Step Functions workflows",
        detail: "Visual multi-step state machines coordinate parallel tasks, human approvals, timers, and compensating rollbacks.",
      },
      {
        title: "Event-driven integrations with EventBridge",
        detail: "Decouple billing, CRM, ERP, and warehouse systems using reliable event buses and schema validation.",
      },
      {
        title: "Serverless compute with AWS Lambda",
        detail: "Process documents, transform payloads, and sync APIs in milliseconds with automatic scaling and low carbon impact.",
      },
      {
        title: "Managed webhooks & APIs",
        detail: "Secure Amazon API Gateway endpoints authenticate partner callbacks and throttle traffic safely.",
      },
    ],
    awsStack: [
      {
        name: "AWS Step Functions",
        role: "Workflow Orchestration",
        description: "Resilient state machines for multi-step approvals, document processing, and onboarding flows.",
        iconSrc: awsStepFunctionsIcon,
      },
      {
        name: "AWS Lambda",
        role: "Event-Driven Compute",
        description: "Zero-server compute functions that scale instantaneously per request and cost nothing idle.",
        iconSrc: awsSustainableIcon,
      },
      {
        name: "Amazon EventBridge",
        role: "Serverless Event Bus",
        description: "Rule-based routing connecting AWS services, custom apps, and third-party SaaS webhooks.",
        iconSrc: awsEventBridgeIcon,
      },
      {
        name: "Amazon API Gateway",
        role: "API & Webhook Front Door",
        description: "Authenticated, rate-limited REST and HTTP endpoints for partners and internal tools.",
        iconSrc: awsApiGatewayIcon,
      },
      {
        name: "Amazon CloudWatch",
        role: "Execution Traceability",
        description: "Step-by-step audit logs, failure alarms, and latency tracking across every workflow run.",
        iconSrc: awsCloudWatchIcon,
      },
      {
        name: "AWS CodeBuild",
        role: "Automated Deployment",
        description: "Version-controlled workflow definitions deployed safely across staging and production.",
        iconSrc: awsCodeBuildIcon,
      },
    ],
    phases: [
      {
        step: "01",
        title: "Workflow Bottleneck Discovery",
        detail: "Map manual handoffs, approval paths, API limits, and error scenarios with operations stakeholders.",
      },
      {
        step: "02",
        title: "Event Bus & State Machine Build",
        detail: "Implement Step Functions, Lambda connectors, API Gateway webhooks, and dead-letter exception handling.",
      },
      {
        step: "03",
        title: "Shadow Testing & Operations Handover",
        detail: "Verify idempotency and retries on real payloads, configure alerts, and train team operators.",
      },
    ],
    idealFor: [
      "Customer onboarding & KYC approval pipelines",
      "Invoice, order & fulfillment sync across ERP/CRM",
      "Automated compliance checks and scheduled audit packs",
      "Event-driven document extraction and notification flows",
    ],
  },
];

export function getBusinessSolution(slug: string): BusinessSolution | undefined {
  return BUSINESS_SOLUTIONS.find((solution) => solution.id === slug);
}
