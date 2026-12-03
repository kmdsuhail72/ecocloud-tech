import { Building2, GraduationCap, HeartPulse, Landmark, ShoppingCart, Truck, type LucideIcon } from "lucide-react";
import retailnextImg from "@/assets/projects/retailnext-ecommerce.jpg";
import finedgeImg from "@/assets/projects/finedge-fintech.jpg";
import greengridImg from "@/assets/projects/greengrid-energy.jpg";
import carefirstImg from "@/assets/projects/carefirst-healthcare.jpg";
import learnsphereImg from "@/assets/projects/learnsphere-edtech.jpg";
import swiftmoveImg from "@/assets/projects/swiftmove-logistics.jpg";

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  icon: LucideIcon;
  image: string;
  title: string;
  summary: string;
  headline: { value: string; label: string };
  metrics: { value: string; label: string }[];
  profile: { about: string; headquarters: string; employees: string; founded: string; website: string };
  project: { duration: string; team: string; engagement: string; phases: { name: string; detail: string }[] };
  challenge: string;
  goals: string[];
  solution: string[];
  services: string[];
  outcome: string;
  quote: { text: string; name: string; role: string };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "retailnext-ecommerce-migration",
    client: "RetailNext",
    industry: "Retail & E-commerce",
    icon: ShoppingCart,
    image: retailnextImg,
    title: "Festive-season ready e-commerce on AWS",
    summary: "Moved an on-premise shopping platform to AWS so it could handle 10x traffic spikes during sales.",
    headline: { value: "32%", label: "lower monthly cloud bill" },
    metrics: [
      { value: "10x", label: "peak traffic handled" },
      { value: "99.99%", label: "uptime during sales" },
      { value: "1.2s", label: "faster page loads" },
    ],
    profile: {
      about: "A fast-growing online fashion and lifestyle retailer serving shoppers across 300+ Indian cities.",
      headquarters: "Mumbai, India",
      employees: "350+",
      founded: "2016",
      website: "retailnext.example",
    },
    project: {
      duration: "10 weeks",
      team: "1 architect, 3 cloud engineers, 1 DevOps lead",
      engagement: "Migration + 6 months managed operations",
      phases: [
        { name: "Assess", detail: "Mapped 40+ applications and traffic patterns from past sales." },
        { name: "Design", detail: "Planned an auto-scaling architecture with a zero-downtime cut-over." },
        { name: "Migrate", detail: "Moved the store and database in two waves over quiet weekends." },
        { name: "Optimize", detail: "Right-sized servers and applied Savings Plans after launch." },
      ],
    },
    challenge:
      "Their data-centre servers crashed during every big sale, costing lakhs in lost orders, while the hardware sat idle the rest of the year.",
    goals: ["Survive festive-season traffic without outages", "Stop paying for idle hardware", "Speed up the shopping experience on mobile"],
    solution: [
      "Migrated the storefront to Amazon EC2 Auto Scaling behind an Application Load Balancer",
      "Moved the database to Amazon Aurora with read replicas for catalogue browsing",
      "Served images and pages through Amazon CloudFront for faster loads across India",
      "Applied Savings Plans and right-sizing after migration to cut idle spend",
    ],
    services: ["EC2 Auto Scaling", "Aurora", "CloudFront", "Savings Plans"],
    outcome:
      "RetailNext ran its biggest Diwali sale ever with zero downtime, while its monthly cloud bill dropped by nearly a third compared to running its own servers.",
    quote: {
      text: "EcoCloud Tech helped us migrate our applications to AWS seamlessly. Our platform is faster, more secure, and our monthly cloud bill dropped by nearly a third.",
      name: "Rahul Mehta",
      role: "IT Head, RetailNext",
    },
  },
  {
    slug: "finedge-devops-automation",
    client: "FinEdge Solutions",
    industry: "Financial Services",
    icon: Landmark,
    image: finedgeImg,
    title: "Weekly releases for a lending platform",
    summary: "Automated build, test and deployment so the team ships every week instead of every quarter.",
    headline: { value: "12x", label: "more frequent releases" },
    metrics: [
      { value: "70%", label: "fewer production incidents" },
      { value: "15 min", label: "deploy time (was 2 days)" },
      { value: "100%", label: "audit-ready change logs" },
    ],
    profile: {
      about: "A digital lending company offering small-business loans with same-day approvals.",
      headquarters: "Bengaluru, India",
      employees: "180+",
      founded: "2018",
      website: "finedge.example",
    },
    project: {
      duration: "8 weeks",
      team: "1 architect, 2 DevOps engineers, 1 security specialist",
      engagement: "DevOps transformation + team training",
      phases: [
        { name: "Assess", detail: "Reviewed the release process and incident history of the last year." },
        { name: "Automate", detail: "Built pipelines with automated tests and approval gates." },
        { name: "Containerise", detail: "Moved services to containers with safe blue/green releases." },
        { name: "Enable", detail: "Trained the in-house team to own and extend the pipelines." },
      ],
    },
    challenge:
      "Manual releases took two days of weekend work, frequently broke production and made regulatory audits painful.",
    goals: ["Release new features every week", "Reduce failed deployments", "Keep a complete audit trail for regulators"],
    solution: [
      "Built CI/CD pipelines with AWS CodePipeline and CodeBuild with automated tests",
      "Containerised services on Amazon ECS with Fargate and blue/green deployments",
      "Defined all infrastructure as code with AWS CloudFormation",
      "Centralised audit trails with AWS CloudTrail and AWS Config rules",
    ],
    services: ["CodePipeline", "ECS Fargate", "CloudFormation", "CloudTrail"],
    outcome:
      "FinEdge now ships improvements every week, weekend release marathons are gone, and audits take hours instead of weeks.",
    quote: {
      text: "Their DevOps team automated our entire release process. We now ship weekly instead of quarterly — with far fewer incidents.",
      name: "Priya Nair",
      role: "CTO, FinEdge Solutions",
    },
  },
  {
    slug: "greengrid-sustainable-analytics",
    client: "GreenGrid Energy",
    industry: "Energy & Utilities",
    icon: Building2,
    image: greengridImg,
    title: "Growth without a bigger carbon footprint",
    summary: "Re-architected analytics workloads to run on efficient, Graviton-based infrastructure.",
    headline: { value: "41%", label: "lower compute emissions" },
    metrics: [
      { value: "28%", label: "cost savings" },
      { value: "3x", label: "faster reporting" },
      { value: "Monthly", label: "sustainability reports" },
    ],
    profile: {
      about: "A renewable energy distributor managing smart meters for over 1.5 million homes.",
      headquarters: "Pune, India",
      employees: "900+",
      founded: "2011",
      website: "greengrid.example",
    },
    project: {
      duration: "12 weeks",
      team: "1 architect, 2 data engineers, 1 sustainability analyst",
      engagement: "Re-architecture + sustainability reporting",
      phases: [
        { name: "Measure", detail: "Baselined cost and carbon footprint of every analytics workload." },
        { name: "Redesign", detail: "Moved batch jobs to efficient, on-demand serverless services." },
        { name: "Migrate", detail: "Built a tiered data lake for years of meter readings." },
        { name: "Report", detail: "Set up monthly carbon and cost dashboards for leadership." },
      ],
    },
    challenge:
      "Smart-meter data was growing fast, and leadership wanted to scale analytics while meeting public sustainability targets.",
    goals: ["Scale analytics with data growth", "Cut the carbon footprint of IT", "Report emissions to the board every month"],
    solution: [
      "Moved batch analytics to AWS Graviton instances for better performance per watt",
      "Built a data lake on Amazon S3 with intelligent tiering for older readings",
      "Replaced always-on servers with AWS Lambda and Amazon Athena queries",
      "Set up the AWS Customer Carbon Footprint Tool for monthly reporting",
    ],
    services: ["Graviton", "S3 Data Lake", "Lambda", "Athena"],
    outcome:
      "GreenGrid handles three times more meter data than before, with lower costs and a measurable drop in emissions it now reports every month.",
    quote: {
      text: "We wanted growth without a bigger carbon footprint. EcoCloud Tech delivered both, with clear sustainability reporting.",
      name: "Arjun Kapoor",
      role: "Director of Operations, GreenGrid",
    },
  },
  {
    slug: "carefirst-secure-patient-records",
    client: "CareFirst Clinics",
    industry: "Healthcare",
    icon: HeartPulse,
    image: carefirstImg,
    title: "Secure patient records across 40 clinics",
    summary: "Centralised patient data in a secure, encrypted AWS environment with reliable disaster recovery.",
    headline: { value: "0", label: "data-loss incidents since launch" },
    metrics: [
      { value: "40", label: "clinics connected" },
      { value: "< 1 hr", label: "recovery time target" },
      { value: "24/7", label: "threat monitoring" },
    ],
    profile: {
      about: "A network of family-care and diagnostic clinics across South India.",
      headquarters: "Chennai, India",
      employees: "1,200+",
      founded: "2009",
      website: "carefirst.example",
    },
    project: {
      duration: "14 weeks",
      team: "1 architect, 2 security engineers, 2 cloud engineers",
      engagement: "Secure landing zone + migration + 24/7 monitoring",
      phases: [
        { name: "Assess", detail: "Audited data handling and backups at every clinic." },
        { name: "Secure", detail: "Built a locked-down, multi-account cloud foundation." },
        { name: "Migrate", detail: "Moved records clinic by clinic without disrupting appointments." },
        { name: "Protect", detail: "Turned on continuous threat detection and tested recovery drills." },
      ],
    },
    challenge:
      "Each clinic kept records on local servers with patchy backups, creating privacy risk and slow access for doctors.",
    goals: ["Protect patient privacy", "Give doctors fast access from any clinic", "Recover quickly from any outage"],
    solution: [
      "Designed a multi-account landing zone with AWS Control Tower",
      "Encrypted data at rest and in transit with AWS KMS and private networking",
      "Enabled continuous threat detection with Amazon GuardDuty and Security Hub",
      "Set up cross-region backups and disaster recovery with AWS Backup",
    ],
    services: ["Control Tower", "KMS", "GuardDuty", "AWS Backup"],
    outcome:
      "Doctors now open a patient's history from any of the 40 clinics in seconds, and the network has had zero data-loss incidents since launch.",
    quote: {
      text: "Our biggest worry was patient privacy. EcoCloud Tech gave us a secure setup our auditors were happy with — and our doctors love how fast records open.",
      name: "Dr. Meera Iyer",
      role: "Chief Medical Officer, CareFirst Clinics",
    },
  },
  {
    slug: "learnsphere-scalable-learning",
    client: "LearnSphere",
    industry: "EdTech",
    icon: GraduationCap,
    image: learnsphereImg,
    title: "Live classes for 200,000 students",
    summary: "Scaled a learning platform for exam-season peaks with serverless APIs and on-demand video.",
    headline: { value: "200K", label: "concurrent learners" },
    metrics: [
      { value: "45%", label: "lower hosting costs" },
      { value: "4x", label: "faster video start" },
      { value: "0", label: "exam-day outages" },
    ],
    profile: {
      about: "An online test-prep platform for engineering and medical entrance exams.",
      headquarters: "Hyderabad, India",
      employees: "250+",
      founded: "2019",
      website: "learnsphere.example",
    },
    project: {
      duration: "9 weeks",
      team: "1 architect, 3 serverless developers, 1 media specialist",
      engagement: "Modernisation + exam-season support",
      phases: [
        { name: "Assess", detail: "Load-tested the old platform to find its breaking point." },
        { name: "Rebuild", detail: "Rewrote core APIs as serverless functions that scale on demand." },
        { name: "Stream", detail: "Re-encoded video lessons for smooth playback on mobile data." },
        { name: "Rehearse", detail: "Ran full exam-day simulations before every major test." },
      ],
    },
    challenge:
      "Exam-season traffic overwhelmed fixed servers, and video lessons buffered for students on mobile networks.",
    goals: ["Handle exam-day peaks without outages", "Smooth video on slow mobile networks", "Pay only for what's used"],
    solution: [
      "Rebuilt core APIs on AWS Lambda and Amazon API Gateway to scale automatically",
      "Stored progress data in Amazon DynamoDB for consistent, fast reads",
      "Delivered adaptive-bitrate video with AWS Elemental MediaConvert and CloudFront",
      "Load-tested exam-day scenarios before every major test window",
    ],
    services: ["Lambda", "API Gateway", "DynamoDB", "MediaConvert"],
    outcome:
      "LearnSphere served 200,000 students at once during its biggest mock exam with no outages, while hosting costs fell by almost half.",
    quote: {
      text: "Exam days used to be our most stressful days. Now the platform simply scales, and students tell us the videos finally just play.",
      name: "Karthik Reddy",
      role: "Co-founder & CTO, LearnSphere",
    },
  },
  {
    slug: "swiftmove-realtime-fleet-tracking",
    client: "SwiftMove Logistics",
    industry: "Logistics",
    icon: Truck,
    image: swiftmoveImg,
    title: "Real-time fleet tracking and dashboards",
    summary: "Turned GPS and delivery data into live dashboards that help dispatchers plan better routes.",
    headline: { value: "18%", label: "less fuel used per delivery" },
    metrics: [
      { value: "5,000+", label: "vehicles tracked live" },
      { value: "Seconds", label: "data freshness (was a day)" },
      { value: "22%", label: "more on-time deliveries" },
    ],
    profile: {
      about: "A last-mile and inter-city delivery company running a fleet of trucks and bikes.",
      headquarters: "Delhi NCR, India",
      employees: "3,000+",
      founded: "2014",
      website: "swiftmove.example",
    },
    project: {
      duration: "11 weeks",
      team: "1 architect, 2 data engineers, 1 IoT specialist, 1 BI developer",
      engagement: "Data platform build + dashboard rollout",
      phases: [
        { name: "Connect", detail: "Streamed GPS data from 5,000+ vehicles into the cloud." },
        { name: "Store", detail: "Built a warehouse for trips, stops and delivery times." },
        { name: "Visualise", detail: "Created live dashboards for dispatchers and managers." },
        { name: "Improve", detail: "Added route and arrival-time insights to cut fuel use." },
      ],
    },
    challenge:
      "Dispatchers worked from day-old spreadsheets, so delays and inefficient routes were only spotted after the fact.",
    goals: ["See every vehicle live", "Spot delays before customers complain", "Reduce fuel spend"],
    solution: [
      "Streamed vehicle data through AWS IoT Core and Amazon Kinesis",
      "Stored and analysed trips with Amazon Redshift Serverless",
      "Built live operations dashboards in Amazon QuickSight",
      "Used Amazon Location Service for route and ETA insights",
    ],
    services: ["IoT Core", "Kinesis", "Redshift", "QuickSight"],
    outcome:
      "Dispatchers now react to delays in real time, on-time deliveries are up 22% and every delivery uses noticeably less fuel.",
    quote: {
      text: "We went from guessing yesterday to seeing every truck right now. The dashboards paid for the project within months.",
      name: "Neha Sharma",
      role: "VP Operations, SwiftMove Logistics",
    },
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
