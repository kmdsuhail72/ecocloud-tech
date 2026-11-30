export type TeamDepartment =
  | 'Cloud & Infrastructure'
  | 'DevOps'
  | 'Security'
  | 'Data & AI'
  | 'Business';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: TeamDepartment;
  bio: string;
  image: string;
  linkedin?: string;
  order: number;
  isPlaceholder: boolean;
}

/**
 * Editable visibility configuration for demo/placeholder team profiles.
 * Keep showDemoProfilesInProd false until real, approved employee profiles
 * replace the fictional placeholder entries below.
 */
export const teamConfig = {
  showDemoProfilesInDev: true,
  showDemoProfilesInProd: false,
};

export const teamDepartments: ('All Team' | TeamDepartment)[] = [
  'All Team',
  'Cloud & Infrastructure',
  'DevOps',
  'Security',
  'Data & AI',
  'Business',
];

export const teamMembers: TeamMember[] = [
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    role: 'Head of Cloud Solutions',
    department: 'Cloud & Infrastructure',
    bio: 'Leads enterprise cloud architecture reviews, migration strategy, and AWS landing zone design.',
    image: '/images/team/arjun-mehta.svg',
    order: 1,
    isPlaceholder: true,
  },
  {
    id: 'priya-sharma',
    name: 'Priya Sharma',
    role: 'Senior AWS Solutions Architect',
    department: 'Cloud & Infrastructure',
    bio: 'Designs resilient multi-AZ compute, database, and hybrid networking topologies on AWS.',
    image: '/images/team/priya-sharma.svg',
    order: 2,
    isPlaceholder: true,
  },
  {
    id: 'rahul-verma',
    name: 'Rahul Verma',
    role: 'DevOps & Automation Lead',
    department: 'DevOps',
    bio: 'Specializes in CI/CD pipelines, Terraform Infrastructure as Code, and Kubernetes delivery.',
    image: '/images/team/rahul-verma.svg',
    order: 3,
    isPlaceholder: true,
  },
  {
    id: 'neha-kapoor',
    name: 'Neha Kapoor',
    role: 'Cloud Security Specialist',
    department: 'Security',
    bio: 'Focuses on least-privilege IAM, encryption governance, network segmentation, and threat detection.',
    image: '/images/team/neha-kapoor.svg',
    order: 4,
    isPlaceholder: true,
  },
  {
    id: 'aditya-rao',
    name: 'Aditya Rao',
    role: 'Microsoft Azure Consultant',
    department: 'Cloud & Infrastructure',
    bio: 'Guides hybrid identity, Azure infrastructure modernization, and cross-cloud connectivity.',
    image: '/images/team/aditya-rao.svg',
    order: 5,
    isPlaceholder: true,
  },
  {
    id: 'sneha-iyer',
    name: 'Sneha Iyer',
    role: 'Data & AI Solutions Engineer',
    department: 'Data & AI',
    bio: 'Builds governed S3 data lakes, serverless ETL pipelines, and practical enterprise AI workflows.',
    image: '/images/team/sneha-iyer.svg',
    order: 6,
    isPlaceholder: true,
  },
  {
    id: 'rohan-malhotra',
    name: 'Rohan Malhotra',
    role: 'Cloud Infrastructure Engineer',
    department: 'DevOps',
    bio: 'Implements automated provisioning, container orchestration, and centralized workload observability.',
    image: '/images/team/rohan-malhotra.svg',
    order: 7,
    isPlaceholder: true,
  },
  {
    id: 'ananya-desai',
    name: 'Ananya Desai',
    role: 'Customer Success Manager',
    department: 'Business',
    bio: 'Coordinates delivery milestones, operational reviews, and long-term cloud optimization outcomes.',
    image: '/images/team/ananya-desai.svg',
    order: 8,
    isPlaceholder: true,
  },
];

