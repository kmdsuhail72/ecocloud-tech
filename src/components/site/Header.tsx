import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

type NavSubItem =
  | { label: string; to: "/" | "/aws-services" | "/business-solutions"; hash?: string }
  | { label: string; to: "/business-solutions/$slug"; params: { slug: string } };

const NAV: {
  label: string;
  to: "/" | "/aws-services" | "/business-solutions" | "/about";
  hash?: string;
  items?: NavSubItem[];
}[] = [
  { label: "Home", to: "/", hash: "home" },
  {
    label: "Services",
    to: "/aws-services",
    items: [
      { label: "Cloud Migration", to: "/aws-services", hash: "cloud-migration" },
      { label: "Cloud Architecture", to: "/aws-services", hash: "cloud-architecture" },
      { label: "Security & Compliance", to: "/aws-services", hash: "security-compliance" },
      { label: "DevOps on AWS", to: "/aws-services", hash: "devops" },
    ],
  },
  {
    label: "Business Solutions",
    to: "/business-solutions",
    items: [
      { label: "Web Platforms", to: "/business-solutions/$slug", params: { slug: "web-platforms" } },
      { label: "Data & Analytics", to: "/business-solutions/$slug", params: { slug: "data-analytics" } },
      { label: "Process Automation", to: "/business-solutions/$slug", params: { slug: "process-automation" } },
    ],
  },
  {
    label: "AWS",
    to: "/",
    hash: "approach",
    items: [
      { label: "Well-Architected Review", to: "/", hash: "approach" },
      { label: "Cost Optimization", to: "/", hash: "approach" },
      { label: "Sustainable Cloud", to: "/", hash: "approach" },
    ],
  },
  {
    label: "Resources",
    to: "/",
    hash: "case-studies",
    items: [
      { label: "Case Studies", to: "/", hash: "case-studies" },
      { label: "Blog", to: "/", hash: "case-studies" },
      { label: "Whitepapers", to: "/", hash: "case-studies" },
    ],
  },
  { label: "About Us", to: "/about" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-3 z-50 px-3 sm:px-5">
      <div className="mx-auto max-w-[1510px] rounded-2xl border border-border/80 glass-panel px-4 shadow-float sm:px-6">
        <div className="flex h-[72px] items-center justify-between gap-5">
          <Logo />

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
            {NAV.map((item) => (
              <div key={item.label} className="group relative">
                <Link
                  to={item.to}
                  {...(item.hash ? { hash: item.hash } : {})}
                  className="flex items-center gap-1 rounded-full px-3.5 py-2.5 text-[13px] font-semibold text-foreground transition-colors hover:bg-accent hover:text-heading"
                >
                  {item.label}
                  {item.items && <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />}
                </Link>
                {item.items && (
                  <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 translate-y-2 rounded-2xl border border-border bg-popover/95 p-2 opacity-0 shadow-float backdrop-blur-xl transition-all group-hover:visible group-hover:translate-y-1 group-hover:opacity-100">
                    {item.items.map((s) => (
                      <Link
                        key={s.label}
                        {...("params" in s
                          ? { to: s.to, params: s.params }
                          : { to: s.to, ...(s.hash ? { hash: s.hash } : {}) })}
                        className="block rounded-xl px-3 py-2.5 text-sm text-foreground hover:bg-accent hover:text-heading"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="brand" size="lg" asChild className="hidden rounded-full sm:inline-flex">
              <Link to="/contact">Talk to a Cloud Expert <ArrowRight /></Link>
            </Button>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-heading transition-colors hover:bg-accent xl:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-border py-3 xl:hidden">
            <nav className="flex flex-col" aria-label="Mobile">
              {NAV.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  {...(item.hash ? { hash: item.hash } : {})}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 font-medium text-heading hover:bg-accent"
                >
                  {item.label}
                </Link>
              ))}
              <Button variant="brand" size="xl" asChild className="mt-2 rounded-full">
                <Link to="/contact" onClick={() => setOpen(false)}>Talk to a Cloud Expert <ArrowRight /></Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
