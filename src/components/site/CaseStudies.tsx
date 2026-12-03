import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@/lib/case-studies";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

export function CaseStudies() {
  return (
    <section id="case-studies" className="container-site py-20">
      <SectionHeading
        title="Customer Success Stories"
        sub="Real business problems, solved on AWS — with measurable results."
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CASE_STUDIES.map((cs, i) => {
          const Icon = cs.icon;
          const dark = i % 2 === 0;
          return (
            <article
              key={cs.client}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-float"
            >
              <div className={cn("relative overflow-hidden p-6", dark ? "bg-navy" : "bg-brand-light")}>
                <img
                  src={cs.image}
                  alt=""
                  loading="lazy"
                  className={cn(
                    "pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105",
                    dark ? "opacity-55" : "opacity-45",
                  )}
                />
                <div
                  className={cn(
                    "pointer-events-none absolute inset-0",
                    dark
                      ? "bg-gradient-to-br from-navy/85 via-navy/65 to-navy/35"
                      : "bg-gradient-to-br from-brand-light/90 via-brand-light/75 to-brand-light/55",
                  )}
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
                        dark ? "bg-navy-soft text-on-dark" : "bg-card text-brand-deep",
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {cs.industry}
                    </span>
                    <span className={cn("text-xs font-medium", dark ? "text-on-dark-muted" : "text-muted-foreground")}>
                      {cs.project.duration}
                    </span>
                  </div>
                  <p className={cn("mt-6 text-4xl font-extrabold", dark ? "text-brand" : "text-brand-deep")}>
                    {cs.headline.value}
                  </p>
                  <p className={cn("mt-1 text-sm font-medium", dark ? "text-on-dark" : "text-heading")}>{cs.headline.label}</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-deep">{cs.client}</p>
                <h3 className="mt-2 text-lg font-bold leading-snug">{cs.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cs.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {cs.services.map((s) => (
                    <li key={s} className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-heading">
                      {s}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/case-studies/$slug"
                  params={{ slug: cs.slug }}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-deep transition-colors after:absolute after:inset-0 hover:text-heading"
                >
                  Read case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

    </section>
  );
}
