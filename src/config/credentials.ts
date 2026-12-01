/**
 * Centralized Credibility & Verified Evidence Configuration
 *
 * IMPORTANT: Never publish unverified partner tiers, certifications, awards,
 * client logos, testimonials, or performance metrics. Keep show* flags false
 * until written verification and approvals are in place.
 */

export interface VerifiedBadge {
  label: string;
  level: string;
  domain: string;
  issuer: string;
  verificationNote: string;
  image: string;
  compactPadding?: boolean;
}

export interface ClientLogoItem {
  name: string;
  logoPath: string;
  alt: string;
}

export interface VerifiedMetric {
  label: string;
  value: string;
  context: string;
}

export interface VerifiedTestimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const credentialsConfig = {
  // Visibility toggles
  showPartnerCredentials: false,
  showCertifications: true,
  showClientLogos: false,
  showTestimonials: false,
  showVerifiedMetrics: false,

  // Editable arrays for verified evidence
  partnerCredentials: [] as VerifiedBadge[],
  certifications: [
    {
      label: 'AWS Certified AI Practitioner',
      level: 'Foundational',
      domain: 'AI & Machine Learning',
      issuer: 'Amazon Web Services',
      verificationNote: 'Validated AI/ML and generative AI concepts on AWS.',
      image: '/images/certifications/aws-ai-practitioner.png',
    },
    {
      label: 'AWS Certified Developer – Associate',
      level: 'Associate',
      domain: 'Application Development',
      issuer: 'Amazon Web Services',
      verificationNote: 'Developing, deploying, and debugging cloud-native AWS applications.',
      image: '/images/certifications/aws-developer-associate.png',
      compactPadding: true,
    },
    {
      label: 'AWS Certified Solutions Architect – Associate',
      level: 'Associate',
      domain: 'Cloud Architecture',
      issuer: 'Amazon Web Services',
      verificationNote: 'Designing secure, resilient, high-performing AWS architectures.',
      image: '/images/certifications/aws-solutions-architect-associate.png',
    },
    {
      label: 'AWS Certified Solutions Architect – Professional',
      level: 'Professional',
      domain: 'Enterprise Architecture',
      issuer: 'Amazon Web Services',
      verificationNote: 'Complex multi-account, hybrid, and enterprise-scale AWS design.',
      image: '/images/certifications/aws-solutions-architect-professional.png',
    },
    {
      label: 'AWS Certified Security – Specialty',
      level: 'Specialty',
      domain: 'Security & Governance',
      issuer: 'Amazon Web Services',
      verificationNote: 'Specialized IAM, cryptography, incident response, and security controls.',
      image: '/images/certifications/aws-security-specialty.png',
    },
  ] as VerifiedBadge[],
  clientLogos: [] as ClientLogoItem[],
  testimonials: [] as VerifiedTestimonial[],
  verifiedMetrics: [] as VerifiedMetric[],

  // Service-positioning pillars (always visible; factual service focus statements)
  engineeringPillars: [
    {
      title: 'AWS-Focused Engineering',
      description: 'Production architectures aligned with AWS Well-Architected principles.',
    },
    {
      title: 'Security-First Architecture',
      description: 'Least-privilege IAM, encryption, and network segmentation built in from day one.',
    },
    {
      title: 'Cloud Migration Expertise',
      description: 'Structured discovery, dependency mapping, and validated cutover planning.',
    },
    {
      title: 'DevOps & Automation',
      description: 'Repeatable Infrastructure as Code and automated CI/CD release pipelines.',
    },
    {
      title: 'Cost-Aware Cloud Design',
      description: 'Rightsizing, lifecycle policies, and FinOps visibility to reduce cloud waste.',
    },
    {
      title: 'Structured Managed Operations',
      description: 'Observability, patching, backup verification, and disciplined incident workflows.',
    },
  ],
};

