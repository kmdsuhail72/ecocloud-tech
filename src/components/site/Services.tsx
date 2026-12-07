import { ArrowRight, ChartLine, CircleCheck } from "lucide-react";
import laptopImg from "@/assets/laptop-dashboard.jpg";
import awsMigrationIcon from "@/assets/aws-icons/aws-migration.svg";
import awsArchitectureIcon from "@/assets/aws-icons/aws-architecture.svg";
import awsSecurityIcon from "@/assets/aws-icons/aws-security.svg";
import awsDevopsIcon from "@/assets/aws-icons/aws-devops.svg";
import awsCostIcon from "@/assets/aws-icons/aws-cost.svg";
import awsSustainableIcon from "@/assets/aws-icons/aws-sustainable.svg";
import awsCodeBuildIcon from "@/assets/aws-icons/aws-codebuild.svg";
import awsCloudWatchIcon from "@/assets/aws-icons/aws-cloudwatch.svg";
import { SectionHeading } from "./SectionHeading";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const SERVICES = [
  { iconSrc: awsMigrationIcon, iconAlt: "AWS Migration service icon", title: "Cloud Migration", text: "Move to AWS with minimal downtime and zero data loss." },
  { iconSrc: awsArchitectureIcon, iconAlt: "AWS Cloud Architecture VPC icon", title: "Cloud Architecture", text: "Design scalable, resilient and well-architected systems." },
  { iconSrc: awsSecurityIcon, iconAlt: "AWS Shield Security service icon", title: "Security & Compliance", text: "Meet industry standards with built-in, layered security." },
  { iconSrc: awsDevopsIcon, iconAlt: "AWS CodePipeline DevOps service icon", title: "DevOps on AWS", text: "Automate, build and release faster with CI/CD pipelines." },
  { iconSrc: awsCostIcon, iconAlt: "AWS Cost & Analytics service icon", title: "Cost Optimization", text: "Reduce spend with right-sizing and smart savings plans." },
  { iconSrc: awsSustainableIcon, iconAlt: "AWS Lambda Sustainable Compute icon", title: "Sustainable Cloud", text: "Lower carbon footprint with greener, efficient workloads." },
];

export function Services() {
  return (
    <section id="services" className="container-site py-20">
      <SectionHeading title="Our AWS Services" sub="End-to-end AWS cloud services to build, run and grow your business." />
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {SERVICES.map(({ iconSrc, iconAlt, title, text }) => (
          <article
            key={title}
            className="group rounded-2xl border border-border bg-secondary p-6 shadow-card transition-all hover:-translate-y-1 hover:border-brand/40 hover:bg-card hover:shadow-float"
          >
            <img
              src={iconSrc}
              alt={iconAlt}
              width={56}
              height={56}
              loading="lazy"
              className="h-14 w-14 rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105"
            />
            <h3 className="mt-5 text-base font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </article>
        ))}
      </div>
      <Button variant="outline-brand" asChild className="mt-8"><Link to="/aws-services">View all AWS services <ArrowRight /></Link></Button>
    </section>
  );
}

const TASKS = [
  "Migrate business applications to AWS with zero disruption",
  "Build scalable web platforms that grow with your customers",
  "Set up secure data storage, backup and disaster recovery",
  "Enable real-time analytics and business dashboards",
  "Automate business processes with serverless workflows",
];

export function BusinessTasks() {
  return (
    <section id="solutions" className="container-site">
      <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-brand-light p-8 md:p-12 lg:grid-cols-[1fr_1fr_0.9fr]">
        <div>
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand text-primary-foreground shadow-glow">
            <ChartLine className="h-8 w-8" />
          </span>
          <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-[34px]">Real Business Tasks We Solve with AWS</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            From day-one migrations to always-on analytics, we turn everyday business challenges into reliable cloud
            outcomes.
          </p>
          <Button variant="outline-brand" asChild className="mt-6"><Link to="/business-solutions">Explore business solutions <ArrowRight /></Link></Button>
        </div>
        <ul className="space-y-4">
          {TASKS.map((t) => (
            <li key={t} className="flex items-start gap-3">
              <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <span className="font-medium text-heading">{t}</span>
            </li>
          ))}
        </ul>
        <img
          src={laptopImg}
          alt="Laptop showing a cloud dashboard next to a green plant"
          width={1312}
          height={1199}
          loading="lazy"
          className="mx-auto w-full max-w-sm rounded-2xl mix-blend-multiply"
        />
      </div>
    </section>
  );
}

const IMPACT = [
  { iconSrc: awsCodeBuildIcon, iconAlt: "AWS CodeBuild automated delivery icon", title: "Faster Delivery", text: "Launch new features and products up to 3x faster with automated pipelines." },
  { iconSrc: awsCostIcon, iconAlt: "AWS Cost Management optimization icon", title: "Cost Savings", text: "Pay only for what you use and cut waste with continuous optimization." },
  { iconSrc: awsCloudWatchIcon, iconAlt: "AWS CloudWatch reliability monitoring icon", title: "Higher Reliability", text: "Multi-AZ designs and proactive monitoring keep you always online." },
  { iconSrc: awsMigrationIcon, iconAlt: "AWS sustainable cloud infrastructure icon", title: "Sustainable Growth", text: "Scale your business while shrinking your carbon footprint." },
];

export function Impact() {
  return (
    <section className="container-site py-20">
      <SectionHeading title="Business Impact with EcoCloud Tech" />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {IMPACT.map(({ iconSrc, iconAlt, title, text }) => (
          <article key={title} className="group flex gap-4 rounded-2xl bg-secondary p-6 transition-all hover:-translate-y-1 hover:shadow-card">
            <img
              src={iconSrc}
              alt={iconAlt}
              width={48}
              height={48}
              loading="lazy"
              className="h-12 w-12 shrink-0 rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105"
            />
            <div>
              <h3 className="text-base font-bold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
