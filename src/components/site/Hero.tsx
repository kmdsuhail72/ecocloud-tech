import { ArrowRight, Award, BadgeCheck, Gauge, Layers, Leaf, PiggyBank, ShieldCheck, Star, TrendingDown, Trophy, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { lazy, Suspense, useEffect, useState } from "react";

const HeroScene = lazy(() => import("./HeroScene"));
import heroImg from "@/assets/hero-neon-cloud.png";

const FLOAT = [
  { icon: Layers, label: "Modernize Applications" },
  { icon: PiggyBank, label: "Optimize Cloud Costs" },
  { icon: ShieldCheck, label: "Enhance Security & Compliance" },
  { icon: Leaf, label: "Build a Greener IT" },
];

export function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <section id="home" className="relative -mt-[84px] pt-[84px]">
      <div className="site-grid relative isolate overflow-hidden bg-background pb-40 pt-16 lg:pb-44 lg:pt-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_45%,color-mix(in_oklab,var(--nebula)_16%,transparent),transparent_42%)]" />
        <img
          src={heroImg}
          alt="Glowing violet and orange cloud above a digital platform"
          width={1672}
          height={940}
          className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-right opacity-55 lg:w-[72%] lg:opacity-15"
        />
        <div className="absolute inset-0 -z-10 bg-hero-fade" />

        <div className="container-site relative grid min-h-[610px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-3xl py-10">
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-brand-deep sm:text-xs">
              <span className="h-0.5 w-8 bg-brand" /> Cloud Transformation Partner
            </p>
            <h1 className="mt-6 max-w-3xl text-[42px] font-extrabold leading-[1.08] text-heading sm:text-6xl lg:text-[64px]">
              Accelerate Your Business with <span className="text-gradient-aws">AWS</span> &amp; <span className="text-gradient-cloud">EcoCloud Tech</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              We help businesses design, build, migrate, and operate secure, cost-efficient, and sustainable cloud solutions on Amazon Web Services.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button variant="brand" size="xl" asChild className="rounded-full px-7">
                <a href="#advisor">Get a Free Cloud Assessment <ArrowRight /></a>
              </Button>
              <Button variant="outline" size="xl" asChild className="rounded-full px-7">
                <a href="#services">Explore AWS Services</a>
              </Button>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] lg:block" aria-hidden="true">
            {mounted && (
              <Suspense fallback={null}>
                <HeroScene />
              </Suspense>
            )}
          </div>

          <ul className="relative hidden grid-cols-2 gap-3 self-end justify-self-end pb-10 lg:grid">
            {FLOAT.map(({ icon: Icon, label }, i) => (
              <li
                key={label}
                className="animate-float flex items-center gap-3 rounded-2xl border border-nebula/25 bg-navy/55 px-4 py-3 shadow-card backdrop-blur-md"
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-nebula/15 text-nebula-light">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span className="text-sm font-semibold text-on-dark">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <TrustBar />
    </section>
  );
}

const TRUST = [
  { icon: BadgeCheck, title: "AWS Certified Experts", sub: "Architects, DevOps & Security" },
  { icon: UsersRound, title: "50+ Cloud Projects", sub: "Delivered across industries" },
  { icon: Gauge, title: "99.99% Uptime", sub: "& proven reliability" },
  { icon: TrendingDown, title: "30% Lower Cloud Costs", sub: "on average" },
];

function TrustBar() {
  return (
    <div className="container-site relative z-10 -mt-24">
      <div className="grid grid-cols-2 gap-6 rounded-3xl border border-border/80 glass-panel p-6 shadow-float md:grid-cols-3 lg:flex lg:items-center lg:justify-between lg:gap-4 lg:p-7">
        <div className="col-span-2 flex items-center gap-3 md:col-span-1">
          <div className="flex h-14 w-14 flex-col items-center justify-center rounded-2xl border border-nebula/25 bg-navy-soft">
            <span className="text-base font-extrabold leading-none text-on-dark">aws</span>
            <span className="mt-0.5 h-0.5 w-7 rounded-full bg-aws-orange" />
          </div>
          <div className="leading-tight">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Partner</p>
            <p className="text-sm font-bold text-heading">Select Tier</p>
            <p className="text-xs text-muted-foreground">Services Partner</p>
          </div>
        </div>
        {TRUST.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="flex items-center gap-3 lg:border-l lg:border-border lg:pl-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-nebula/15 text-nebula-light">
              <Icon className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-heading">{title}</p>
              <p className="text-xs text-muted-foreground">{sub}</p>
            </div>
          </div>
        ))}
        <div className="col-span-2 flex items-center gap-3 md:col-span-1 lg:border-l lg:border-border lg:pl-5">
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center text-gold">
            <Trophy className="h-7 w-7" />
            <Award className="absolute -right-1 -top-1 h-4 w-4 text-brand" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-heading">Top AWS Services Partner</p>
            <p className="text-xs text-muted-foreground">(India)</p>
            <div className="mt-1 flex gap-0.5 text-gold" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
