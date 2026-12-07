import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./SectionHeading";
import awsMigrationIcon from "@/assets/aws-icons/aws-migration.svg";
import awsArchitectureIcon from "@/assets/aws-icons/aws-architecture.svg";
import awsSecurityIcon from "@/assets/aws-icons/aws-security.svg";
import awsDevopsIcon from "@/assets/aws-icons/aws-devops.svg";
import awsCostIcon from "@/assets/aws-icons/aws-cost.svg";
import awsSustainableIcon from "@/assets/aws-icons/aws-sustainable.svg";

const AwsHologramScene = lazy(() => import("./AwsHologramScene"));

export const AWS_SERVICES = [
  { id: "cloud-migration", iconSrc: awsMigrationIcon, iconAlt: "AWS Migration service icon", title: "Cloud Migration", intro: "Move to AWS with minimal downtime and zero data loss.",
    text: "We assess your applications, plan each move and migrate servers, databases and files to AWS in safe, tested waves, so your business keeps running throughout.",
    outcomes: ["Readiness assessment and migration roadmap", "Rehost, replatform or modernise each workload", "Tested cut-over with a clear rollback plan"],
    tools: "AWS Migration Hub · AWS Application Migration Service · AWS Database Migration Service · AWS DataSync" },
  { id: "cloud-architecture", iconSrc: awsArchitectureIcon, iconAlt: "AWS Cloud Architecture VPC icon", title: "Cloud Architecture", intro: "Design scalable, resilient and well-architected systems.",
    text: "Our architects design AWS environments that grow with demand, recover from failure and follow the AWS Well-Architected Framework from day one.",
    outcomes: ["Multi-account landing zone with clear guardrails", "Highly available, multi-AZ designs", "Well-Architected reviews and improvement plans"],
    tools: "AWS Control Tower · Amazon VPC · Elastic Load Balancing · Amazon EC2 Auto Scaling" },
  { id: "security-compliance", iconSrc: awsSecurityIcon, iconAlt: "AWS Shield Security service icon", title: "Security & Compliance", intro: "Meet industry standards with built-in, layered security.",
    text: "We protect your data and users with identity controls, encryption, continuous monitoring and audit-ready reporting for the standards your industry requires.",
    outcomes: ["Least-privilege access and single sign-on", "Encryption for data at rest and in transit", "Continuous threat detection and compliance checks"],
    tools: "AWS IAM Identity Center · AWS KMS · Amazon GuardDuty · AWS Security Hub" },
  { id: "devops", iconSrc: awsDevopsIcon, iconAlt: "AWS CodePipeline DevOps service icon", title: "DevOps on AWS", intro: "Automate, build and release faster with CI/CD pipelines.",
    text: "We set up automated pipelines, infrastructure as code and monitoring so your team can ship updates often and with confidence.",
    outcomes: ["CI/CD pipelines from commit to production", "Infrastructure as code for repeatable environments", "Dashboards and alerts for every release"],
    tools: "AWS CodePipeline · AWS CloudFormation · Amazon ECS / EKS · Amazon CloudWatch" },
  { id: "cost-optimization", iconSrc: awsCostIcon, iconAlt: "AWS Cost & Analytics service icon", title: "Cost Optimization", intro: "Reduce spend with right-sizing and smart savings plans.",
    text: "We find waste, right-size resources and set up the right pricing models and budgets, then keep reviewing spend as your usage changes.",
    outcomes: ["Right-sized compute and storage", "Savings Plans and Reserved Instance guidance", "Budgets, alerts and monthly cost reviews"],
    tools: "AWS Cost Explorer · AWS Compute Optimizer · AWS Budgets · Savings Plans" },
  { id: "sustainable-cloud", iconSrc: awsSustainableIcon, iconAlt: "AWS Lambda Sustainable Compute icon", title: "Sustainable Cloud", intro: "Lower carbon footprint with greener, efficient workloads.",
    text: "We help you measure and reduce the carbon impact of your workloads with efficient instances, smarter scheduling and serverless designs.",
    outcomes: ["Carbon footprint baseline and reporting", "Efficient Graviton-based and serverless workloads", "Scheduling to switch off idle resources"],
    tools: "Customer Carbon Footprint Tool · AWS Graviton · AWS Lambda · Amazon S3 Intelligent-Tiering" },
];

export function AwsServicesContent() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-nebula-gradient opacity-40" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_76%_48%,color-mix(in_oklab,var(--nebula)_24%,transparent),color-mix(in_oklab,var(--brand)_8%,transparent)_34%,transparent_64%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-b from-transparent to-background" />
        <div className="container-site grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[0.94fr_1.06fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">AWS Partner · EcoCloud Tech</p>
            <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight text-heading sm:text-5xl">Our AWS Services</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">End-to-end AWS cloud services to build, run and grow your business — securely, cost-efficiently and sustainably.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="brand" size="xl" asChild><Link to="/contact">Talk to a cloud expert <ArrowRight /></Link></Button>
              <Button variant="outline-brand" size="xl" asChild><Link to="/" hash="advisor">Get a free cloud assessment <ArrowRight /></Link></Button>
            </div>
          </div>

          <div className="relative hidden h-[460px] w-full lg:block xl:h-[540px] lg:-mr-4" aria-hidden="true">
            {mounted && (
              <Suspense fallback={null}>
                <AwsHologramScene />
              </Suspense>
            )}
          </div>
        </div>
      </section>

      <section className="container-site py-16">
        <SectionHeading title="What We Do on AWS" sub="Pick a service to see what it covers." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AWS_SERVICES.map(({ id, iconSrc, iconAlt, title, intro }) => (
            <article key={id} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
              <img src={iconSrc} alt={iconAlt} width={48} height={48} loading="lazy" className="h-12 w-12 rounded-xl shadow-sm" />
              <h2 className="mt-5 text-xl font-bold text-heading">{title}</h2>
              <p className="mb-6 mt-3 leading-relaxed text-muted-foreground">{intro}</p>
              <Button variant="outline-brand" asChild className="mt-auto self-start"><Link to="/aws-services" hash={id}>Learn more <ArrowRight /></Link></Button>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container-site divide-y divide-border">
          {AWS_SERVICES.map(({ id, iconSrc, iconAlt, title, text, outcomes, tools }, index) => (
            <article key={id} id={id} className="grid scroll-mt-28 gap-8 py-14 md:grid-cols-2 md:gap-16">
              <div>
                <div className="flex items-center gap-3 text-brand"><img src={iconSrc} alt={iconAlt} width={32} height={32} loading="lazy" className="h-8 w-8 rounded-lg shadow-sm" /><span className="text-sm font-bold">0{index + 1}</span></div>
                <h2 className="mt-4 text-3xl font-extrabold text-heading">{title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{text}</p>
              </div>
              <div>
                <h3 className="text-base font-bold text-heading">What's included</h3>
                <ul className="mt-5 space-y-4">{outcomes.map((o) => <li key={o} className="flex gap-3"><CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" /><span>{o}</span></li>)}</ul>
                <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-heading">AWS services we use</span><br />{tools}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-site py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-card p-8 md:flex-row md:items-center md:p-12">
          <div><h2 className="text-3xl font-extrabold text-heading">Not sure where to start?</h2><p className="mt-3 max-w-xl text-muted-foreground">Tell us about your goals and we'll recommend the right mix of AWS services.</p></div>
          <Button variant="brand" size="xl" asChild className="shrink-0"><Link to="/contact">Contact our team <ArrowRight /></Link></Button>
        </div>
      </section>
    </>
  );
}
