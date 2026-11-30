export interface ContactConfig {
  email: string | null;
  phone: string | null;
  officeLocation: string | null;
  formEndpoint: string | null;
}

export interface SocialLinks {
  linkedin: string | null;
  youtube: string | null;
  github: string | null;
  x: string | null;
}

export const siteConfig = {
  brandName: 'EcoCloud Tech',
  positioning: 'Your Cloud Transformation Partner.',
  tagline: 'Sustainable Cloud. Real Business Impact.',
  primaryHeadline: 'Accelerate Business Transformation with Intelligent Cloud Solutions.',
  domain: 'https://kmdsuhail72.github.io/ecocloud-tech',
  defaultTitle: 'EcoCloud Tech | AWS Cloud Services, Migration, DevOps & Modernization',
  defaultDescription:
    'Explore cloud migration, AWS infrastructure, DevOps automation, security, cost optimization, and managed cloud services with EcoCloud Tech.',
  copyrightYear: 2026,

  /**
   * Editable Contact & Form Configuration
   * Replace null values with verified business details before production launch.
   * For static hosting forms, set formEndpoint to a Formspree, Web3Forms, or API Gateway URL.
   * When formEndpoint is null, the Contact page provides a transparent mailto/manual fallback.
   */
  contact: {
    email: 'contact@ecocloudtech.example', // [PLACEHOLDER: replace with verified business email]
    phone: null as string | null, // [PLACEHOLDER: e.g. '+1 (555) 010-2000' once verified]
    officeLocation: null as string | null, // [PLACEHOLDER: e.g. 'Austin, TX — Remote & Hybrid Delivery' once verified]
    formEndpoint: null as string | null, // [PLACEHOLDER: e.g. 'https://formspree.io/f/your-form-id']
  } satisfies ContactConfig,

  /**
   * Editable Social Links
   * Set to verified profile URLs; null entries are automatically omitted from the footer.
   */
  social: {
    linkedin: null, // [PLACEHOLDER: verified LinkedIn company URL]
    youtube: null,  // [PLACEHOLDER: verified YouTube channel URL]
    github: null,   // [PLACEHOLDER: verified GitHub organization URL]
    x: null,        // [PLACEHOLDER: verified X/Twitter profile URL]
  } satisfies SocialLinks,

  /**
   * Editable Company Profile Placeholders (used on About page)
   */
  companyProfile: {
    foundingYear: null as string | null, // [PLACEHOLDER: verified founding year]
    headquarters: null as string | null, // [PLACEHOLDER: verified office address]
    teamSize: null as string | null,     // [PLACEHOLDER: verified team headcount]
  },
} as const;

