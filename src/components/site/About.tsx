import { ArrowRight, Award, BadgeCheck, Building2, CloudCog, Eye, Handshake, MapPin, Rocket, ShieldCheck, Sparkles, Target, Users, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { SectionHeading } from "./SectionHeading";
import founderIdris from "@/assets/founder-idris.jpg";
import founderShireen from "@/assets/founder-shireen.jpg";

export function AboutHero() {
  return (
    <section className="bg-navy">
      <div className="container-site py-16 lg:py-24">
        <p className="text-sm font-bold uppercase tracking-wider text-brand">About EcoCloud Tech</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight text-on-dark sm:text-5xl">
          Leading the Way in Multi-Cloud Services and Consulting
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-on-dark-muted">
          Delivering tailored cloud services to help small and mid-market businesses thrive in a digital world.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button variant="brand" size="xl" asChild>
            <Link to="/contact">
              Talk to Our Team <ArrowRight />
            </Link>
          </Button>
          <Button variant="outline-light" size="xl" asChild>
            <Link to="/" hash="case-studies">See Customer Stories</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

const STATS = [
  { value: "500+", label: "Companies served nationwide" },
  { value: "20+", label: "Years of IT & cloud delivery" },
];

export function AboutStats() {
  return (
    <section className="container-site -mt-10">
      <div className="grid gap-4 rounded-2xl bg-card p-6 shadow-float lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)] lg:items-stretch">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col justify-center rounded-xl bg-brand-light p-5 text-center">
            <p className="text-3xl font-extrabold text-brand-deep">{s.value}</p>
            <p className="mt-1 text-sm font-medium text-heading">{s.label}</p>
          </div>
        ))}
        <div className="flex items-center rounded-xl bg-brand-light p-5 text-center lg:text-left">
          <p className="text-sm font-semibold leading-relaxed text-heading sm:text-base">
            20+ years delivering IT products, software licensing, and managed services across AI infrastructure, cloud
            computing, cybersecurity, and enterprise support.
          </p>
        </div>
      </div>
    </section>
  );
}

export function VisionMission() {
  return (
    <section className="container-site py-20">
      <SectionHeading title="Our Vision & Mission" sub="What drives every engagement we take on." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand-deep">
            <Eye className="h-6 w-6" />
          </span>
          <h3 className="mt-5 text-xl font-extrabold">Our Vision</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            To become a leader in multi-cloud services, empowering businesses across India. Our vision is rooted in 20+ years
            of deep technical expertise across multiple cloud platforms, combined with a commitment to exceptional customer
            service — bridging the skills gap and simplifying access to advanced cloud and AI technologies.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand-deep">
            <Target className="h-6 w-6" />
          </span>
          <h3 className="mt-5 text-xl font-extrabold">Our Mission</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            To become a leading multi-cloud services and consulting company by delivering innovative and transformative
            cloud solutions that empower small and mid-market businesses in India — helping them navigate complexity,
            unlock growth, and thrive in a rapidly evolving digital ecosystem.
          </p>
        </div>
      </div>
    </section>
  );
}

const JOURNEY = [
  { year: "2015", text: "Founded by Mir Idris Ahmed and Shireen Tabassum as a Microsoft licensing provider, with a clear goal: simplify the cloud journey for growing businesses in India." },
  { year: "Growth", text: "Evolved into a trusted technology partner for over 500 companies nationwide, with a strong presence in Bengaluru and Hyderabad." },
  { year: "Today", text: "A full-spectrum cloud services company spanning IaaS, PaaS and SaaS — cloud migration, managed services, security and IT consulting on AWS and Microsoft Cloud." },
  { year: "Next", text: "Expanding to Mumbai and integrating Generative AI into our offerings, so clients stay competitive in a fast-changing digital environment." },
];

export function OurStory() {
  return (
    <section className="bg-secondary py-20">
      <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHeading title="Our Story" />
          <p className="mt-6 leading-relaxed text-foreground">
            EcoCloud was founded in 2015 with a clear goal: to simplify the cloud journey for growing businesses in India.
            What started as a licensing provider has since evolved into a trusted technology partner for over 500 companies
            nationwide.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Over the years, we've transformed into a full-spectrum cloud services company, offering end-to-end solutions
            across cloud migration, managed services, security and IT consulting. Our portfolio spans
            Infrastructure-as-a-Service (IaaS), Platform-as-a-Service (PaaS) and Software-as-a-Service (SaaS), backed by
            deep technical expertise and strategic partnerships.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            The Indian public cloud market is on a high-growth trajectory, expected to reach USD 24.8 billion by 2028 —
            powered by the push for digital transformation among small and mid-market businesses. But the growing skill
            gap in cloud and AI threatens to slow adoption. That's exactly where we come in.
          </p>
        </div>
        <ol className="space-y-4">
          {JOURNEY.map((j, i) => (
            <li key={j.year} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-primary-foreground">
                {i + 1}
              </span>
              <div>
                <p className="font-extrabold text-brand-deep">{j.year}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{j.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const FOUNDERS = [
  {
    photo: founderIdris,
    name: "Mir Idris Ahmed",
    role: "Founder & CEO",
    bio: "An IT expert with over 19 years of experience, Idris has worked with leading companies like Redington India and Microsoft. He holds a Bachelor's in Instrumentation and Electronics Engineering and an MBA. His technical expertise in cloud technologies and business strategy helps organizations leverage the best multi-cloud solutions for growth.",
  },
  {
    photo: founderShireen,
    name: "Shireen Tabassum",
    role: "Co-Founder & COO",
    bio: "A seasoned operations and finance professional, Shireen has over 14 years of experience in the IT industry. Her strategic mindset and strong organizational skills have enabled EcoCloud to streamline operations, achieve financial growth, and expand its client base since co-founding the company in 2015.",
  },
];

const TEAM_MEMBERS = [
  {
    id: "suhail-name",
    initials: "SK",
    name: "Md. Suhail Khan",
    role: "Data Engineering Associate",
    bio: "Suhail develops Python-based data workflows and intelligent document processing solutions at EcoCloud. His work combines AWS cloud services, SQL, OCR and Generative AI to extract, transform and organize structured and unstructured data. He holds an M.Tech in Data Science and brings a focus on reusable automation and cloud-based AI solutions.",
    skillsLabel: "Suhail's skills",
    skills: ["Python & SQL", "AWS", "Data Engineering", "Document Intelligence", "Generative AI"],
  },
  {
    id: "alam-name",
    initials: "AB",
    name: "Y Alam Basha",
    role: "DevOps Engineer",
    bio: "Alam focuses on DevOps engineering and cloud infrastructure automation at EcoCloud. He builds and maintains CI/CD pipelines, infrastructure-as-code workflows, containerized deployments, and resilient AWS environments with a focus on security, reliability, and operational efficiency.",
    skillsLabel: "Alam's skills",
    skills: ["AWS", "DevOps Engineering", "CI/CD Pipelines", "Infrastructure as Code", "Containers & Monitoring"],
  },
];

const TEAM_EXPERTISE = [
  { icon: CloudCog, title: "Cloud & Architecture", text: "Cloud migration, infrastructure design and managed services across AWS and Microsoft Cloud." },
  { icon: ShieldCheck, title: "Security & Operations", text: "A security-first approach to reliable cloud operations and business continuity." },
  { icon: Handshake, title: "Consulting & Customer Success", text: "Business-focused guidance, licensing expertise and ongoing support throughout your cloud journey." },
];

export function TeamIntro() {
  return (
    <section className="border-b border-border bg-brand-light">
      <div className="container-site py-10 sm:py-14">
        <Button variant="link" asChild className="mb-5 h-auto p-0">
          <Link to="/about">About EcoCloud Tech</Link>
        </Button>
        <h1 className="text-4xl font-extrabold leading-tight text-heading sm:text-5xl">Meet the EcoCloud Team</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Meet the people bringing together cloud strategy, business operations and data engineering to support your next stage of growth.
        </p>
      </div>
    </section>
  );
}

export function OurTeam({ showPageLink = true }: { showPageLink?: boolean }) {
  return (
    <section id="our-team" aria-labelledby="our-team-title" className="container-site scroll-mt-24 py-20">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 id="our-team-title" className="heading-underline text-3xl font-extrabold sm:text-[34px]">Our Team</h2>
        <div className="flex flex-col gap-3 md:items-end">
          <p className="max-w-md text-muted-foreground md:text-right">The people and expertise behind your cloud journey.</p>
          {showPageLink && (
            <Button variant="outline-brand" asChild>
              <Link to="/our-team">Meet Our Team <ArrowRight aria-hidden="true" /></Link>
            </Button>
          )}
        </div>
      </div>
      <h3 className="mt-10 text-lg font-bold">Meet Our Founders</h3>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {FOUNDERS.map((f) => (
          <article key={f.name} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <div className="flex flex-col sm:flex-row">
              <img src={f.photo} alt={f.name} width={400} height={427} loading="lazy" className="h-64 w-full object-cover object-top sm:h-auto sm:w-48" />
              <div className="p-6">
                <h3 className="text-xl font-extrabold">{f.name}</h3>
                <p className="text-sm font-semibold text-brand-deep">{f.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.bio}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <h3 className="mt-10 text-lg font-bold">Engineering, Data &amp; AI Team</h3>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {TEAM_MEMBERS.map((member) => (
          <article key={member.id} aria-labelledby={member.id} className="flex flex-col gap-6 rounded-lg border border-border bg-card p-6 shadow-card sm:flex-row sm:p-7">
            <div aria-hidden="true" className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-brand-light text-2xl font-extrabold text-brand-deep sm:h-28 sm:w-28 sm:text-3xl">
              {member.initials}
            </div>
            <div className="min-w-0 max-w-3xl">
              <h3 id={member.id} className="text-xl font-extrabold">{member.name}</h3>
              <p className="mt-1 text-sm font-semibold text-brand-deep">{member.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
              <ul aria-label={member.skillsLabel} className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-brand-deep">
                {member.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-12 border-t border-border pt-8">
        <h3 className="text-lg font-bold">Our Expertise</h3>
        <ul className="mt-6 grid gap-8 md:grid-cols-3">
          {TEAM_EXPERTISE.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-light text-brand-deep">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h4 className="mt-4 font-extrabold">{title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const COMPETENCIES = [
  { icon: Award, title: "AWS Partner", text: "Recognized AWS partner delivering migration, architecture, security and cost-optimization engagements." },
  { icon: BadgeCheck, title: "Microsoft Solutions Partner", text: "Designated Solutions Partner for Modern Work, with Microsoft 365 Teams Administrator Associate and Administrator Expert certifications." },
  { icon: ShieldCheck, title: "Security & Data/AI", text: "Working towards Security and Data/AI designations, with a security-first approach on every engagement." },
  { icon: Sparkles, title: "Generative AI", text: "Integrating Generative AI into our offerings so clients stay competitive in a fast-changing digital environment." },
];

const PLATFORM_TILES = [
  { icon: CloudCog, title: "Microsoft Dynamics 365", text: "A unified ERP and CRM platform that improves operational efficiency and customer engagement." },
  { icon: Workflow, title: "Power Apps", text: "A low-code platform to build custom applications tailored to your business processes." },
  { icon: Rocket, title: "Power Automate", text: "Workflow automation across apps and services, reducing repetitive tasks and boosting productivity." },
  { icon: Users, title: "SharePoint", text: "Centralized document sharing, collaboration and content management for productive teams." },
];

export function Competency() {
  return (
    <section className="bg-secondary py-20">
      <div className="container-site">
        <SectionHeading title="Competencies & Partnerships" sub="Certified expertise across AWS and Microsoft Cloud." />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COMPETENCIES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-light text-brand-deep">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14 rounded-3xl bg-navy p-8 sm:p-12">
          <div className="flex items-center gap-3">
            <Handshake className="h-7 w-7 text-brand" />
            <h3 className="text-2xl font-extrabold text-on-dark">Strategic Partnerships</h3>
          </div>
          <p className="mt-4 max-w-3xl text-on-dark-muted">
            EcoCloud partners with leading technology providers — including 3K Technologies and Zelar Infotech — to offer a
            comprehensive suite of Microsoft business applications, so businesses can streamline operations and drive growth.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLATFORM_TILES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-navy-soft bg-navy-soft p-5">
                <Icon className="h-6 w-6 text-brand" />
                <h4 className="mt-3 font-bold text-on-dark">{title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-on-dark-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export const OFFICES = [
  {
    city: "Bengaluru",
    address: "91 Springboard Business Hub, Gopala Krishna Complex 45/3, Residency Road, MG Road, Bengaluru, Karnataka – 560025",
  },
  {
    city: "Hyderabad",
    address: "91 Springboard Business Hub, LVS Arcade, Plot No. 71, Jubilee Enclave, Hitec City, Madhapur, Hyderabad, Telangana – 500081",
  },
];

export function Locations() {
  return (
    <section className="container-site py-20">
      <SectionHeading title="Where to Find Us" sub="Two offices today — Mumbai coming soon." />
      <p className="mt-4 text-center"><Link to="/contact" className="font-semibold text-brand-deep hover:underline">Contact us →</Link></p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {OFFICES.map((o) => (
          <div key={o.city} className="flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-card">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-deep">
              <Building2 className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold">{o.city}</h3>
              <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                {o.address}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
