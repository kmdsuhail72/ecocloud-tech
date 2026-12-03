import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 52 42" className={cn("h-10 w-12", className)} aria-hidden="true">
      <defs>
        <linearGradient id="ecocloud-mark" x1="5" y1="35" x2="46" y2="7" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--nebula-light)" />
          <stop offset="1" stopColor="var(--brand)" />
        </linearGradient>
      </defs>
      <path
        d="M12 34h27a9 9 0 0 0 1.4-17.88A13 13 0 0 0 15.2 12.4 11 11 0 0 0 12 34Z"
        fill="none"
        stroke="url(#ecocloud-mark)"
        strokeWidth="2.7"
        strokeLinecap="round"
      />
      <path d="M8 31c-5.8-1.4-6.4-8.8-1.2-11.2" fill="none" stroke="var(--nebula)" strokeWidth="2.7" strokeLinecap="round" />
      <path d="M17 30c3-4 6-6.5 10-8.5" fill="none" stroke="var(--brand)" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" hash="home" className="flex shrink-0 items-center gap-2">
      <LogoMark />
      <span className="leading-tight">
        <span className={cn("block whitespace-nowrap text-lg font-extrabold tracking-tight", dark ? "text-on-dark" : "text-heading")}>
          EcoCloud <span className="text-brand-deep">Tech</span>
        </span>
        <span className={cn("block text-[9px] font-medium tracking-wide", dark ? "text-on-dark-muted" : "text-muted-foreground")}>
          Sustainable Cloud. Real Business Impact.
        </span>
      </span>
    </Link>
  );
}
