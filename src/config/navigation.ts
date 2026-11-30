export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface MegaMenuColumn {
  title: string;
  icon: string;
  description?: string;
  items: NavLinkItem[];
}

export interface NavItem {
  label: string;
  href: string;
  megaMenu?: 'solutions' | 'cloud-services' | 'technology-practices' | 'industries';
}

export const primaryNavItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Solutions', href: '/solutions/', megaMenu: 'solutions' },
  { label: 'Cloud Services', href: '/cloud-services/', megaMenu: 'cloud-services' },
  { label: 'Technology Practices', href: '/technology-practices/', megaMenu: 'technology-practices' },
  { label: 'Industries', href: '/industries/', megaMenu: 'industries' },
  { label: 'Customers', href: '/customers/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const industriesMegaMenu: MegaMenuColumn[] = [
  {
    title: 'Industry Cloud Portfolio',
    icon: 'Building2',
    description: 'Explore AWS cloud architectures tailored to sector-specific workloads.',
    items: [
      { label: 'All Industries', href: '/industries/' },
      { label: 'Manufacturing', href: '/industries/manufacturing/' },
      { label: 'Financial Services', href: '/industries/financial-services/' },
      { label: 'Healthcare', href: '/industries/healthcare/' },
    ],
  },
  {
    title: 'Digital & Connected Sectors',
    icon: 'Globe',
    description: 'Scalable storefronts, mobility platforms, and cloud-native SaaS.',
    items: [
      { label: 'Retail & E-commerce', href: '/industries/retail-ecommerce/' },
      { label: 'Automotive', href: '/industries/automotive/' },
      { label: 'Technology & SaaS', href: '/industries/technology-saas/' },
    ],
  },
];

export const solutionsMegaMenu: MegaMenuColumn[] = [
  {
    title: 'Core Cloud Solutions',
    icon: 'Layers',
    description: 'Foundational architecture, migration, and modernization.',
    items: [
      { label: 'Cloud Migration & Modernization', href: '/solutions/#core-solutions' },
      { label: 'Application Modernization', href: '/solutions/#core-solutions' },
      { label: 'Cloud Infrastructure & Platform', href: '/solutions/#core-solutions' },
      { label: 'Security & Compliance', href: '/solutions/#core-solutions' },
      { label: 'DevOps & Automation', href: '/solutions/#core-solutions' },
      { label: 'Cost Optimization & FinOps', href: '/solutions/#core-solutions' },
    ],
  },
  {
    title: 'Industry Solutions',
    icon: 'Building2',
    description: 'Tailored cloud patterns for regulated and high-scale sectors.',
    items: [
      { label: 'Manufacturing', href: '/industries/manufacturing/' },
      { label: 'Financial Services', href: '/industries/financial-services/' },
      { label: 'Healthcare', href: '/industries/healthcare/' },
      { label: 'Retail & E-commerce', href: '/industries/retail-ecommerce/' },
      { label: 'Automotive', href: '/industries/automotive/' },
      { label: 'Technology & SaaS', href: '/industries/technology-saas/' },
    ],
  },
  {
    title: 'Business Enablers',
    icon: 'Sparkles',
    description: 'Data, AI, resilience, and managed operational capabilities.',
    items: [
      { label: 'Data Analytics', href: '/solutions/#business-enablers' },
      { label: 'Generative AI', href: '/solutions/#business-enablers' },
      { label: 'Backup & Disaster Recovery', href: '/solutions/#business-enablers' },
      { label: 'Hybrid and Multi-Cloud', href: '/solutions/#business-enablers' },
      { label: 'Managed Cloud Services', href: '/solutions/#business-enablers' },
      { label: 'Digital Transformation', href: '/solutions/#business-enablers' },
    ],
  },
];

export const cloudServicesMegaMenu: MegaMenuColumn[] = [
  {
    title: 'Compute',
    icon: 'Cpu',
    items: [
      { label: 'Amazon EC2', href: '/cloud-services/#compute' },
      { label: 'EC2 Auto Scaling', href: '/cloud-services/#compute' },
      { label: 'AWS Lambda', href: '/cloud-services/#compute' },
      { label: 'Amazon ECS', href: '/cloud-services/#compute' },
      { label: 'Amazon EKS', href: '/cloud-services/#compute' },
      { label: 'AWS Elastic Beanstalk', href: '/cloud-services/#compute' },
    ],
  },
  {
    title: 'Storage',
    icon: 'HardDrive',
    items: [
      { label: 'Amazon S3', href: '/cloud-services/#storage' },
      { label: 'Amazon EBS', href: '/cloud-services/#storage' },
      { label: 'Amazon EFS', href: '/cloud-services/#storage' },
      { label: 'Amazon FSx', href: '/cloud-services/#storage' },
      { label: 'AWS Backup', href: '/cloud-services/#storage' },
    ],
  },
  {
    title: 'Databases',
    icon: 'Database',
    items: [
      { label: 'Amazon RDS', href: '/cloud-services/#databases' },
      { label: 'Amazon Aurora', href: '/cloud-services/#databases' },
      { label: 'Amazon DynamoDB', href: '/cloud-services/#databases' },
      { label: 'Amazon ElastiCache', href: '/cloud-services/#databases' },
      { label: 'Amazon Redshift', href: '/cloud-services/#databases' },
    ],
  },
  {
    title: 'Networking',
    icon: 'Network',
    items: [
      { label: 'Amazon VPC', href: '/cloud-services/#networking' },
      { label: 'Elastic Load Balancing', href: '/cloud-services/#networking' },
      { label: 'Amazon Route 53', href: '/cloud-services/#networking' },
      { label: 'Amazon CloudFront', href: '/cloud-services/#networking' },
      { label: 'AWS Transit Gateway', href: '/cloud-services/#networking' },
    ],
  },
  {
    title: 'Security',
    icon: 'ShieldCheck',
    items: [
      { label: 'AWS IAM', href: '/cloud-services/#security' },
      { label: 'AWS KMS', href: '/cloud-services/#security' },
      { label: 'AWS WAF', href: '/cloud-services/#security' },
      { label: 'Amazon GuardDuty', href: '/cloud-services/#security' },
      { label: 'AWS Security Hub', href: '/cloud-services/#security' },
      { label: 'Amazon Inspector', href: '/cloud-services/#security' },
      { label: 'AWS Config', href: '/cloud-services/#security' },
    ],
  },
  {
    title: 'Monitoring & Management',
    icon: 'Activity',
    items: [
      { label: 'Amazon CloudWatch', href: '/cloud-services/#management' },
      { label: 'AWS CloudTrail', href: '/cloud-services/#management' },
      { label: 'AWS Systems Manager', href: '/cloud-services/#management' },
      { label: 'AWS Organizations', href: '/cloud-services/#management' },
      { label: 'AWS Control Tower', href: '/cloud-services/#management' },
      { label: 'AWS Cost Explorer', href: '/cloud-services/#management' },
    ],
  },
];

export const technologyPracticesMegaMenu: MegaMenuColumn[] = [
  {
    title: 'Amazon Web Services',
    icon: 'Cloud',
    items: [
      { label: 'Infrastructure & Migration', href: '/technology-practices/#aws' },
      { label: 'Application Modernization', href: '/technology-practices/#aws' },
      { label: 'Database Modernization', href: '/technology-practices/#aws' },
      { label: 'AWS Data & Analytics', href: '/technology-practices/#aws' },
      { label: 'AI and Machine Learning', href: '/technology-practices/#aws' },
      { label: 'DevOps on AWS', href: '/technology-practices/#aws' },
      { label: 'AWS Security & Governance', href: '/technology-practices/#aws' },
      { label: 'AWS Managed Services', href: '/technology-practices/#aws' },
      { label: 'Cost Optimization', href: '/technology-practices/#aws' },
      { label: 'AWS Backup & Disaster Recovery', href: '/technology-practices/#aws' },
    ],
  },
  {
    title: 'Microsoft Azure',
    icon: 'Server',
    items: [
      { label: 'Azure Cloud Migration', href: '/technology-practices/#azure' },
      { label: 'Azure Infrastructure', href: '/technology-practices/#azure' },
      { label: 'Azure Application Modernization', href: '/technology-practices/#azure' },
      { label: 'Azure Kubernetes Service', href: '/technology-practices/#azure' },
      { label: 'Azure Data & Analytics', href: '/technology-practices/#azure' },
      { label: 'Azure Security & Identity', href: '/technology-practices/#azure' },
      { label: 'Azure DevOps', href: '/technology-practices/#azure' },
      { label: 'Azure Managed Services', href: '/technology-practices/#azure' },
    ],
  },
  {
    title: 'Google Cloud',
    icon: 'Globe',
    items: [
      { label: 'Google Cloud Migration', href: '/technology-practices/#gcp' },
      { label: 'Compute and Networking', href: '/technology-practices/#gcp' },
      { label: 'Google Kubernetes Engine', href: '/technology-practices/#gcp' },
      { label: 'Data Analytics', href: '/technology-practices/#gcp' },
      { label: 'BigQuery', href: '/technology-practices/#gcp' },
      { label: 'Vertex AI', href: '/technology-practices/#gcp' },
      { label: 'Infrastructure Modernization', href: '/technology-practices/#gcp' },
      { label: 'Cloud Security', href: '/technology-practices/#gcp' },
      { label: 'Managed Services', href: '/technology-practices/#gcp' },
    ],
  },
  {
    title: 'Cybersecurity',
    icon: 'Lock',
    items: [
      { label: 'Zero Trust Security', href: '/technology-practices/#cybersecurity' },
      { label: 'Identity and Access Management', href: '/technology-practices/#cybersecurity' },
      { label: 'Endpoint Security', href: '/technology-practices/#cybersecurity' },
      { label: 'Cloud-Native Security', href: '/technology-practices/#cybersecurity' },
      { label: 'Threat Detection', href: '/technology-practices/#cybersecurity' },
      { label: 'Security Monitoring', href: '/technology-practices/#cybersecurity' },
      { label: 'Cloud Governance', href: '/technology-practices/#cybersecurity' },
      { label: 'Compliance Readiness', href: '/technology-practices/#cybersecurity' },
      { label: 'Disaster Recovery Planning', href: '/technology-practices/#cybersecurity' },
    ],
  },
  {
    title: 'DevOps & Automation',
    icon: 'GitBranch',
    items: [
      { label: 'CI/CD Pipeline Engineering', href: '/technology-practices/#devops' },
      { label: 'Infrastructure as Code', href: '/technology-practices/#devops' },
      { label: 'Kubernetes', href: '/technology-practices/#devops' },
      { label: 'Docker and Containerization', href: '/technology-practices/#devops' },
      { label: 'GitOps', href: '/technology-practices/#devops' },
      { label: 'Infrastructure Automation', href: '/technology-practices/#devops' },
      { label: 'Monitoring and Observability', href: '/technology-practices/#devops' },
      { label: 'Platform Engineering', href: '/technology-practices/#devops' },
      { label: 'DevSecOps', href: '/technology-practices/#devops' },
      { label: 'Release Automation', href: '/technology-practices/#devops' },
    ],
  },
];
