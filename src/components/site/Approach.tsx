import { useState } from "react";
import { ChevronLeft, ChevronRight, PencilRuler, Quote, Rocket, SearchCheck, Settings2, Star, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import avatarImg from "@/assets/avatar-rahul.jpg";
import awsPartnerIcon from "@/assets/aws-icons/aws-partner.svg";
import awsIamIcon from "@/assets/aws-icons/aws-iam.svg";
import awsSecurityIcon from "@/assets/aws-icons/aws-security.svg";
import awsCostIcon from "@/assets/aws-icons/aws-cost.svg";
import awsGreenIcon from "@/assets/aws-icons/aws-migration.svg";
import certAiPractitioner from "@/assets/certifications/aws-ai-practitioner.png";
import certDeveloperAssociate from "@/assets/certifications/aws-developer-associate.png";
import certSecuritySpecialty from "@/assets/certifications/aws-security-specialty.png";
import certSolutionsArchitectAssociate from "@/assets/certifications/aws-solutions-architect-associate.png";
import certSolutionsArchitectProfessional from "@/assets/certifications/aws-solutions-architect-professional.png";
import { SectionHeading } from "./SectionHeading";
import { CASE_STUDIES } from "@/lib/case-studies";

const STEPS = [
  { icon: SearchCheck, title: "Assess", text: "Analyze your current IT, goals and workloads.", tone: "bg-brand-light" },
  { icon: PencilRuler, title: "Design", text: "Plan a secure, scalable AWS architecture.", tone: "bg-brand-light-2" },
  { icon: Rocket, title: "Deploy", text: "Migrate and build with automation.", tone: "bg-brand-light-3" },
  { icon: Settings2, title: "Operate", text: "Monitor, secure and optimize 24/7.", tone: "bg-brand-light-2" },
  { icon: TrendingUp, title: "Grow", text: "Innovate continuously and scale sustainably.", tone: "bg-brand-light" },
];

export function Approach() {
  return (
    <section id="approach" className="container-site pb-20">
      <SectionHeading title="Our Cloud Implementation Approach" sub="A proven five-step path from first assessment to continuous growth." />
      <ol className="mt-10 grid gap-3 md:grid-cols-5 md:gap-0">
        {STEPS.map(({ icon: Icon, title, text, tone }, i) => (
          <li
            key={title}
            className={cn(
              "relative rounded-2xl px-6 py-6 md:rounded-none md:py-7",
              tone,
              i === 0 ? "md:chevron-step-first md:rounded-l-2xl md:pl-6 md:pr-10" : "md:chevron-step md:-ml-2 md:pl-10 md:pr-9",
            )}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl font-extrabold text-brand-deep">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-brand-deep shadow-card">
                <Icon className="h-5 w-5" />
              </span>
            </div>
            <h3 className="mt-4 text-lg font-bold">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const TESTIMONIALS = [
  {
    quote:
      "EcoCloud Tech helped us migrate our applications to AWS seamlessly. Our platform is faster, more secure, and our monthly cloud bill dropped by nearly a third.",
    name: "Rahul Mehta",
    role: "IT Head, RetailNext",
    avatar: avatarImg,
  },
  ...CASE_STUDIES.filter((c) => c.client !== "RetailNext").map((c) => ({
    quote: c.quote.text,
    name: c.quote.name,
    role: c.quote.role,
    avatar: null as string | null,
  })),
];

const CREDENTIALS = [
  { iconSrc: awsPartnerIcon, label: "AWS Partner", wide: true },
  { iconSrc: awsIamIcon, label: "AWS Certified Experts", wide: false },
  { iconSrc: awsSecurityIcon, label: "Security First", wide: false },
  { iconSrc: awsCostIcon, label: "Cost Optimization", wide: false },
  { iconSrc: awsGreenIcon, label: "Sustainable Cloud", wide: false },
];

const AWS_CERTIFICATIONS = [
  { label: "AWS Certified AI Practitioner", image: certAiPractitioner, compact: false },
  { label: "AWS Certified Developer – Associate", image: certDeveloperAssociate, compact: true },
  { label: "AWS Certified Solutions Architect – Associate", image: certSolutionsArchitectAssociate, compact: false },
  { label: "AWS Certified Solutions Architect – Professional", image: certSolutionsArchitectProfessional, compact: false },
  { label: "AWS Certified Security – Specialty", image: certSecuritySpecialty, compact: false },
];

export function TestimonialsCredentials() {
  const [idx, setIdx] = useState(0);
  const t = TESTIMONIALS[idx] ?? TESTIMONIALS[0]!;
  const go = (d: number) => setIdx((i) => (i + d + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section id="testimonials" className="bg-secondary py-20">
      <div className="container-site grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading title="What Our Clients Say" />
          <figure className="relative mt-10 rounded-2xl bg-card p-8 shadow-card">
            <Quote className="absolute right-8 top-6 h-14 w-14 fill-brand-light text-brand-light" />
            <blockquote className="relative text-lg leading-relaxed text-foreground">“{t.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-4">
              {t.avatar ? (
                <img src={t.avatar} alt={t.name} width={56} height={56} loading="lazy" className="h-14 w-14 rounded-full object-cover" />
              ) : (
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-lg font-bold text-on-dark">
                  {t.name.replace("Dr. ", "").split(" ").map((p) => p[0]).join("")}
                </span>
              )}
              <div>
                <p className="font-bold text-heading">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
                <div className="mt-1 flex gap-0.5 text-gold" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
            </figcaption>
          </figure>
          <div className="mt-6 flex items-center gap-4">
            <button onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-heading transition-colors hover:border-brand hover:bg-brand hover:text-primary-foreground">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={cn("h-2.5 rounded-full transition-all", i === idx ? "w-7 bg-brand" : "w-2.5 bg-border hover:bg-brand/50")}
                />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next testimonial" className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-heading transition-colors hover:border-brand hover:bg-brand hover:text-primary-foreground">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div id="credentials">
          <SectionHeading title="Our Credentials & Credibility" />
          <p className="mt-6 max-w-lg text-muted-foreground">
            Certified people, proven processes and a security-first, sustainability-minded approach on every engagement.
          </p>
          <ul className="mt-10 grid grid-cols-3 gap-6 sm:grid-cols-5">
            {CREDENTIALS.map(({ iconSrc, label, wide }) => (
              <li key={label} className="flex flex-col items-center text-center">
                <span className="hexagon flex h-24 w-[84px] items-center justify-center bg-brand p-[3px] transition-transform hover:scale-105">
                  <span className="hexagon flex h-full w-full items-center justify-center bg-navy">
                    <img
                      src={iconSrc}
                      alt=""
                      width={48}
                      height={48}
                      loading="lazy"
                      className={cn("object-contain", wide ? "h-9 w-12" : "h-10 w-10 rounded-lg")}
                    />
                  </span>
                </span>
                <span className="mt-3 text-xs font-semibold leading-tight text-heading">{label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-deep">AWS Certifications</h3>
            <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
              {AWS_CERTIFICATIONS.map(({ label, image, compact }) => (
                <li key={label} className="group flex flex-col items-center text-center">
                  <span className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-border bg-cert-surface p-2 shadow-card transition-transform duration-200 group-hover:-translate-y-1">
                    <img
                      src={image}
                      alt={label}
                      width={96}
                      height={96}
                      loading="lazy"
                      className={cn("h-full w-full object-contain", compact ? "p-1" : "scale-125")}
                    />
                  </span>
                  <span className="mt-2.5 text-xs font-semibold leading-snug text-heading">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
