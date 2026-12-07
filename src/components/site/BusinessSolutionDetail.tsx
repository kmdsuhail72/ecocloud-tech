import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CircleCheck, Layers, Sparkles, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./SectionHeading";
import { CtaBanner } from "./CtaFooter";
import { BUSINESS_SOLUTIONS, type BusinessSolution } from "@/lib/business-solutions";
import dashboardImg from "@/assets/laptop-dashboard.jpg";

export function BusinessSolutionDetailContent({ solution }: { solution: BusinessSolution }) {
  const otherSolutions = BUSINESS_SOLUTIONS.filter((item) => item.id !== solution.id);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={dashboardImg}
          alt=""
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-15"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-cta-fade" />
        <div className="container-site py-16 lg:py-20">
          <Link
            to="/business-solutions"
            className="inline-flex items-center gap-2 text-sm font-medium text-on-dark-muted transition-colors hover:text-brand"
          >
            <ArrowLeft className="h-4 w-4" /> All business solutions
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-navy-soft bg-navy-soft/80 px-3.5 py-1.5 text-xs font-semibold text-on-dark">
                <img
                  src={solution.iconSrc}
                  alt={solution.iconAlt}
                  width={20}
                  height={20}
                  className="h-5 w-5 rounded"
                />
                <span>Solution {solution.number} · AWS Well-Architected</span>
              </div>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-normal text-on-dark sm:text-5xl">
                {solution.title}
              </h1>
              <p className="mt-4 max-w-2xl text-xl font-medium text-brand">{solution.tagline}</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-on-dark-muted">{solution.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="brand" size="xl" asChild>
                  <Link to="/contact">
                    Discuss {solution.title} <ArrowRight />
                  </Link>
                </Button>
                <Button variant="outline-light" size="xl" asChild>
                  <Link to="/" hash="advisor">
                    Get a free cloud assessment <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-navy-soft bg-navy-soft p-7">
              <div className="flex items-center gap-4">
                <img
                  src={solution.iconSrc}
                  alt={solution.iconAlt}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-xl shadow-sm"
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-on-dark-muted">Key outcome benchmark</p>
                  <p className="mt-1 text-4xl font-extrabold text-brand sm:text-5xl">{solution.headlineMetric.value}</p>
                </div>
              </div>
              <p className="mt-4 text-base font-medium leading-relaxed text-on-dark">
                {solution.headlineMetric.label}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="container-site -mt-8 relative z-10">
        <ul className="grid gap-4 rounded-2xl border border-border bg-card p-6 shadow-float sm:grid-cols-3">
          {solution.metrics.map((metric) => (
            <li key={metric.label} className="rounded-xl bg-brand-light p-5">
              <p className="text-2xl font-extrabold text-brand-deep sm:text-3xl">{metric.value}</p>
              <p className="mt-1.5 text-sm font-medium text-heading">{metric.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Challenges We Solve + What Your Business Can Achieve */}
      <section className="container-site py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading
              title="Challenges We Solve"
              sub={`Where teams typically run into friction before modernizing ${solution.title.toLowerCase()} on AWS.`}
            />
            <div className="mt-8 space-y-4">
              {solution.challenges.map((challenge) => (
                <article
                  key={challenge.title}
                  className="flex gap-4 rounded-2xl border border-border bg-secondary p-5 shadow-card"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-deep">
                    <TriangleAlert className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold">{challenge.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{challenge.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-deep">
                <Sparkles className="h-4 w-4" />
                <span>Business outcomes</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold">What your business can achieve</h2>
              <ul className="mt-6 space-y-4">
                {solution.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    <span className="font-medium text-heading">{outcome}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-border pt-6">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-deep">
                  <Layers className="h-4 w-4" /> Ideal fit for
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                  {solution.idealFor.map((fit) => (
                    <li key={fit} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{fit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official AWS Technology Stack */}
      <section className="bg-secondary py-16">
        <div className="container-site">
          <SectionHeading
            title={`AWS Stack Behind ${solution.title}`}
            sub="Proven, managed AWS services selected for reliability, security, cost efficiency, and low operational overhead."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solution.awsStack.map((tech) => (
              <article
                key={tech.name}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-float"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={tech.iconSrc}
                    alt={`${tech.name} official AWS icon`}
                    width={48}
                    height={48}
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-deep">{tech.role}</p>
                    <h3 className="text-base font-bold text-heading">{tech.name}</h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{tech.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Capabilities & Delivery Roadmap */}
      <section className="container-site py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title="What We Build for You" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {solution.capabilities.map((cap) => (
                <article key={cap.title} className="rounded-2xl border border-border bg-secondary p-5 shadow-card">
                  <h3 className="text-base font-bold text-heading">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cap.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading title="How We Deliver It" />
            <ol className="mt-8 space-y-4">
              {solution.phases.map((phase) => (
                <li key={phase.step} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-primary-foreground">
                    {phase.step}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-heading">{phase.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{phase.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Explore Other Solutions */}
      <section className="bg-brand-light py-16">
        <div className="container-site">
          <SectionHeading title="Explore Other Business Solutions" />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {otherSolutions.map((other) => (
              <article
                key={other.id}
                className="group flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-float sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={other.iconSrc}
                    alt={other.iconAlt}
                    width={48}
                    height={48}
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105"
                  />
                  <div>
                    <p className="text-xs font-bold text-brand-deep">Solution {other.number}</p>
                    <h3 className="mt-1 text-lg font-bold text-heading">{other.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{other.intro}</p>
                  </div>
                </div>
                <Button variant="outline-brand" asChild className="shrink-0 self-start sm:self-center">
                  <Link to="/business-solutions/$slug" params={{ slug: other.id }}>
                    Explore <ArrowRight />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
