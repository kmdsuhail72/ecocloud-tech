/**
 * Centralized Credibility & Verified Evidence Configuration
 *
 * IMPORTANT: Never publish unverified partner tiers, certifications, awards,
 * client logos, testimonials, or performance metrics. Keep show* flags false
 * until written verification and approvals are in place.
 */

export interface VerifiedBadge {
  label: string;
  issuer: string;
  verificationNote: string;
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
  // Visibility toggles — enable only after verification
  showPartnerCredentials: false,
  showCertifications: false,
  showClientLogos: false,
  showTestimonials: false,
  showVerifiedMetrics: false,

  // Editable arrays for verified evidence
  partnerCredentials: [] as VerifiedBadge[],
  certifications: [] as VerifiedBadge[],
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

