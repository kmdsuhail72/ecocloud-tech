import { createFileRoute, Link, notFound, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Briefcase, Building, CalendarDays, CircleCheck, Clock, Globe, MapPin, Quote, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/site/Header";
import { CtaBanner, Footer } from "@/components/site/CtaFooter";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";

const SITE = "https://eco-cloud-impact.lovable.app";

export const Route = createFileRoute("/case-studies/$slug")({
  // Return only the slug: the story holds an icon component, which can't be sent from server to browser.
  loader: ({ params }) => {
    if (!getCaseStudy(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const cs = getCaseStudy(params.slug);
    const url = `${SITE}/case-studies/${params.slug}`;
    if (!cs) {
      return { meta: [{ title: "Case study not found — EcoCloud Tech" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${cs.client}: ${cs.title} — EcoCloud Tech Case Study`;
    const description = `${cs.summary} Result: ${cs.headline.value} ${cs.headline.label}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: CaseStudyPage,
  notFoundComponent: CaseStudyNotFound,
  errorComponent: CaseStudyError,
});

function CaseStudyNotFound() {
  return (
    <PageShell>
      <div className="container-site py-28 text-center">
        <h1 className="text-4xl font-extrabold">Case study not found</h1>
        <p className="mt-3 text-muted-foreground">This story may have moved. Browse all our customer success stories instead.</p>
        <Button variant="brand" size="lg" asChild className="mt-8">
          <Link to="/" hash="case-studies">
            <ArrowLeft /> All case studies
          </Link>
        </Button>
      </div>
    </PageShell>
  );
}

function CaseStudyError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <PageShell>
      <div className="container-site py-28 text-center">
        <h1 className="text-3xl font-extrabold">This story didn't load</h1>
        <Button
          variant="brand"
          size="lg"
          className="mt-8"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Try again
        </Button>
      </div>
    </PageShell>
  );
}

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function CaseStudyPage() {
  const { slug } = Route.useLoaderData();
  const cs = getCaseStudy(slug);
  if (!cs) return <CaseStudyNotFound />;
  const Icon = cs.icon;
  const others = CASE_STUDIES.filter((c) => c.slug !== cs.slug).slice(0, 3);

  const profile = [
    { icon: Building, label: "Industry", value: cs.industry },
    { icon: MapPin, label: "Headquarters", value: cs.profile.headquarters },
    { icon: Users, label: "Employees", value: cs.profile.employees },
    { icon: CalendarDays, label: "Founded", value: cs.profile.founded },
    { icon: Globe, label: "Website", value: cs.profile.website },
  ];
  const project = [
    { icon: Clock, label: "Duration", value: cs.project.duration },
    { icon: Users, label: "EcoCloud team", value: cs.project.team },
    { icon: Briefcase, label: "Engagement", value: cs.project.engagement },
  ];

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={cs.image}
          alt=""
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-cta-fade" />
        <div className="container-site py-16 lg:py-20">
          <Link to="/" hash="case-studies" className="inline-flex items-center gap-2 text-sm font-medium text-on-dark-muted transition-colors hover:text-brand">
            <ArrowLeft className="h-4 w-4" /> All case studies
          </Link>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-navy-soft px-3 py-1 text-xs font-semibold text-on-dark">
                <Icon className="h-3.5 w-3.5" /> {cs.industry}
              </span>
              <p className="mt-6 text-sm font-bold uppercase tracking-wider text-brand">{cs.client}</p>
              <h1 className="mt-2 text-4xl font-extrabold leading-tight text-on-dark sm:text-5xl">{cs.title}</h1>
              <p className="mt-5 max-w-2xl text-lg text-on-dark-muted">{cs.summary}</p>
            </div>
            <div className="rounded-2xl border border-navy-soft bg-navy-soft p-7">
              <p className="text-6xl font-extrabold text-brand">{cs.headline.value}</p>
              <p className="mt-2 text-lg font-medium text-on-dark">{cs.headline.label}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="container-site -mt-8">
        <ul className="grid gap-4 rounded-2xl bg-card p-6 shadow-float sm:grid-cols-3">
          {cs.metrics.map((m) => (
            <li key={m.label} className="rounded-xl bg-brand-light p-5">
              <p className="text-3xl font-extrabold text-brand-deep">{m.value}</p>
              <p className="mt-1 text-sm font-medium text-heading">{m.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Body */}
      <section className="container-site grid gap-12 py-16 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-12">
          <div>
            <h2 className="heading-underline text-2xl font-extrabold">The challenge</h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground">{cs.challenge}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {cs.goals.map((g) => (
                <li key={g} className="flex items-start gap-2.5 rounded-xl border border-border bg-secondary p-4 text-sm font-medium text-heading">
                  <Target className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" />
                  {g}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="heading-underline text-2xl font-extrabold">What we built</h2>
            <ul className="mt-6 space-y-3.5">
              {cs.solution.map((s) => (
                <li key={s} className="flex items-start gap-3 text-foreground">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="heading-underline text-2xl font-extrabold">How the project ran</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {cs.project.phases.map((p, i) => (
                <li key={p.name} className="rounded-2xl border border-border bg-card p-5 shadow-card">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    <h3 className="text-base font-bold">{p.name}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="heading-underline text-2xl font-extrabold">The outcome</h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground">{cs.outcome}</p>
          </div>

          <figure className="relative overflow-hidden rounded-3xl bg-brand-light p-8 sm:p-10">
            <Quote className="absolute right-6 top-6 h-16 w-16 fill-brand-light-3 text-brand-light-3" />
            <blockquote className="relative pr-12 text-xl sm:pr-16 font-medium leading-relaxed text-heading sm:text-2xl">“{cs.quote.text}”</blockquote>
            <figcaption className="relative mt-6 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy font-bold text-on-dark">
                {cs.quote.name.replace("Dr. ", "").split(" ").map((p) => p[0]).join("")}
              </span>
              <div>
                <p className="font-bold text-heading">{cs.quote.name}</p>
                <p className="text-sm text-muted-foreground">{cs.quote.role}</p>
              </div>
            </figcaption>
          </figure>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="text-lg font-extrabold">Client profile</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{cs.profile.about}</p>
            <dl className="mt-5 space-y-3.5">
              {profile.map(({ icon: I, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <I className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
                    <dd className="text-sm font-semibold text-heading">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="text-lg font-extrabold">Project details</h2>
            <dl className="mt-5 space-y-3.5">
              {project.map(({ icon: I, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <I className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
                    <dd className="text-sm font-semibold text-heading">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <h3 className="mt-6 text-xs uppercase tracking-wider text-muted-foreground">AWS services used</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {cs.services.map((s) => (
                <li key={s} className="rounded-md bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand-deep">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-navy p-6">
            <p className="font-bold text-on-dark">Facing a similar challenge?</p>
            <p className="mt-1 text-sm text-on-dark-muted">Get a tailored AWS plan from our Cloud Advisor in minutes.</p>
            <Button variant="brand" asChild className="mt-4 w-full">
              <Link to="/" hash="advisor">
                Try the Cloud Advisor <ArrowRight />
              </Link>
            </Button>
          </div>
        </aside>
      </section>

      {/* More stories */}
      <section className="bg-secondary py-16">
        <div className="container-site">
          <h2 className="heading-underline text-2xl font-extrabold">More success stories</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                to="/case-studies/$slug"
                params={{ slug: o.slug }}
                className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-float"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-brand-deep">{o.client} · {o.industry}</p>
                <h3 className="mt-2 text-lg font-bold leading-snug">{o.title}</h3>
                <p className="mt-3 text-2xl font-extrabold text-brand-deep">{o.headline.value}</p>
                <p className="text-sm text-muted-foreground">{o.headline.label}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep">
                  Read case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageShell>
  );
}
