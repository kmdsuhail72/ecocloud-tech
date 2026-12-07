import { Link } from "@tanstack/react-router";
import { ArrowRight, CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./SectionHeading";
import dashboardImg from "@/assets/laptop-dashboard.jpg";
import awsCloudFrontIcon from "@/assets/aws-icons/aws-cloudfront.svg";
import awsAthenaIcon from "@/assets/aws-icons/aws-athena.svg";
import awsStepFunctionsIcon from "@/assets/aws-icons/aws-step-functions.svg";

const SOLUTIONS = [
  {
    id: "web-platforms", iconSrc: awsCloudFrontIcon, iconAlt: "Amazon CloudFront Web Platforms icon", title: "Web Platforms",
    intro: "Build a dependable digital foundation for your customers and your team.",
    text: "From customer portals to business applications, we design AWS platforms that adapt to demand, protect your data and support faster releases.",
    outcomes: ["Keep customer-facing applications available", "Scale capacity as traffic changes", "Release updates with automated delivery pipelines"],
    tools: "Amazon EC2 · Amazon ECS · Amazon RDS · Amazon CloudFront",
  },
  {
    id: "data-analytics", iconSrc: awsAthenaIcon, iconAlt: "Amazon Athena Data & Analytics icon", title: "Data & Analytics",
    intro: "Turn scattered business data into a clearer view of performance.",
    text: "Bring your data together with secure storage, reliable pipelines and reporting that helps teams make informed decisions across the business.",
    outcomes: ["Connect data from different business systems", "Reduce manual reporting and reconciliation", "Track the metrics that matter to your team"],
    tools: "Amazon S3 · AWS Glue · Amazon Athena · Amazon QuickSight",
  },
  {
    id: "process-automation", iconSrc: awsStepFunctionsIcon, iconAlt: "AWS Step Functions Process Automation icon", title: "Process Automation",
    intro: "Give your people more time for work that makes a difference.",
    text: "Replace repetitive handoffs with connected workflows, event-driven services and integrations tailored to the way your business operates.",
    outcomes: ["Automate routine tasks and approvals", "Connect applications without manual handoffs", "Track workflow progress and handle exceptions"],
    tools: "AWS Lambda · AWS Step Functions · Amazon EventBridge · Amazon API Gateway",
  },
];

export function BusinessSolutionsContent() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-light">
        <img src={dashboardImg} alt="Business dashboard on a laptop" width={1312} height={1199} className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-background/90" />
        <div className="container-site relative py-16 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-deep">EcoCloud Tech</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-normal sm:text-5xl">Business Solutions</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground">Connect your platforms, data and everyday processes with secure, practical cloud solutions built around your business.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="brand" size="xl" asChild><Link to="/contact">Discuss your project <ArrowRight /></Link></Button>
            <Button variant="outline-brand" size="xl" asChild><Link to="/" hash="advisor">Get a cloud assessment <ArrowRight /></Link></Button>
          </div>
        </div>
      </section>

      <section className="container-site py-16">
        <SectionHeading title="Built Around Your Business" sub="Start with the challenge. Choose the technology that fits." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SOLUTIONS.map(({ id, iconSrc, iconAlt, title, intro }) => (
            <article key={id} className="group flex flex-col rounded-lg border border-border bg-card p-6 shadow-card">
              <img
                src={iconSrc}
                alt={iconAlt}
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105"
              />
              <h2 className="mt-5 text-xl font-bold tracking-normal">{title}</h2>
              <p className="mb-6 mt-3 leading-relaxed text-muted-foreground">{intro}</p>
              <Button variant="outline-brand" asChild className="mt-auto self-start"><Link to="/business-solutions" hash={id}>Explore solution <ArrowRight /></Link></Button>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container-site divide-y divide-border">
          {SOLUTIONS.map(({ id, iconSrc, iconAlt, title, text, outcomes, tools }, index) => (
            <article key={id} id={id} className="grid scroll-mt-24 gap-8 py-14 md:grid-cols-2 md:gap-16">
              <div>
                <div className="flex items-center gap-3 text-brand-deep">
                  <img
                    src={iconSrc}
                    alt={iconAlt}
                    width={32}
                    height={32}
                    loading="lazy"
                    className="h-8 w-8 rounded-lg shadow-sm"
                  />
                  <span className="text-sm font-bold">0{index + 1}</span>
                </div>
                <h2 className="mt-4 text-3xl font-extrabold tracking-normal">{title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{text}</p>
              </div>
              <div>
                <h3 className="text-base font-bold tracking-normal">What your business can achieve</h3>
                <ul className="mt-5 space-y-4">{outcomes.map(outcome => <li key={outcome} className="flex gap-3"><CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep" /><span>{outcome}</span></li>)}</ul>
                <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-heading">Technology options</span><br />{tools}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-site py-16">
        <SectionHeading title="From Idea to Everyday Impact" />
        <ol className="mt-10 grid gap-8 sm:grid-cols-3">
          {[
            ["Discover", "Understand your goals, current systems and the challenges your team faces."],
            ["Design & Deliver", "Agree on a practical roadmap, build the solution and validate it with your team."],
            ["Operate & Improve", "Monitor reliability, review cloud costs and refine the solution as your needs evolve."],
          ].map(([title, text], index) => <li key={title} className="border-t-2 border-brand pt-5"><span className="text-sm font-bold text-brand-deep">0{index + 1}</span><h3 className="mt-3 text-xl font-bold tracking-normal">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{text}</p></li>)}
        </ol>
      </section>

      <section className="bg-navy py-14">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div><h2 className="text-3xl font-extrabold tracking-normal text-on-dark">Let’s Solve Your Next Business Challenge</h2><p className="mt-3 max-w-xl text-on-dark-muted">Tell us what you want to improve. We’ll help you identify a practical path forward.</p></div>
          <Button variant="brand" size="xl" asChild className="shrink-0"><Link to="/contact">Contact our team <ArrowRight /></Link></Button>
        </div>
      </section>
    </>
  );
}