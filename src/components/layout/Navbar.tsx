import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Layers,
  Building2,
  Sparkles,
  Cpu,
  HardDrive,
  Database,
  Network,
  ShieldCheck,
  Activity,
  Cloud,
  Server,
  Globe,
  Lock,
  GitBranch,
} from 'lucide-react';
import {
  primaryNavItems,
  solutionsMegaMenu,
  cloudServicesMegaMenu,
  technologyPracticesMegaMenu,
  industriesMegaMenu,
  type MegaMenuColumn,
} from '../../config/navigation';
import { EcoCloudLogo } from '../ui/EcoCloudLogo';
import { ThemeToggle } from '../ui/ThemeToggle';
import { withBase, stripBase } from '../../utils/url';

interface NavbarProps {
  currentPath: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Building2,
  Sparkles,
  Cpu,
  HardDrive,
  Database,
  Network,
  ShieldCheck,
  Activity,
  Cloud,
  Server,
  Globe,
  Lock,
  GitBranch,
};

export const Navbar: React.FC<NavbarProps> = ({ currentPath }) => {
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const closeTimerRef = useRef<number | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMegaMenu(null);
    }, 160);
  }, [clearCloseTimer]);

  const openMegaMenu = useCallback(
    (key: string) => {
      clearCloseTimer();
      setActiveMegaMenu(key);
    },
    [clearCloseTimer]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMegaMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setActiveMegaMenu(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      clearCloseTimer();
    };
  }, [clearCloseTimer]);

  const isActive = (href: string) => {
    const cleanPath = stripBase(currentPath);
    if (href === '/') return cleanPath === '/' || cleanPath === '';
    return cleanPath.startsWith(href);
  };

  const getMegaMenuColumns = (key: string): MegaMenuColumn[] => {
    if (key === 'solutions') return solutionsMegaMenu;
    if (key === 'cloud-services') return cloudServicesMegaMenu;
    if (key === 'technology-practices') return technologyPracticesMegaMenu;
    if (key === 'industries') return industriesMegaMenu;
    return [];
  };

  const megaGridClass =
    activeMegaMenu === 'technology-practices'
      ? 'grid-cols-1 md:grid-cols-3 lg:grid-cols-5'
      : activeMegaMenu === 'cloud-services'
      ? 'grid-cols-1 md:grid-cols-3 lg:grid-cols-6'
      : activeMegaMenu === 'industries'
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-3';

  return (
    <header className="fixed top-0 inset-x-0 z-50 pt-3 sm:pt-4 pointer-events-none">
      <div className="eco-container pointer-events-auto">
        <div ref={navContainerRef} className="relative">
          <nav
            aria-label="Primary Navigation"
            className={`glass-nav rounded-2xl px-4 lg:px-5 flex items-center justify-between gap-3 ${
              scrolled ? 'glass-nav-scrolled min-h-[64px] py-2' : 'min-h-[72px] py-2.5'
            }`}
          >
            {/* Left: Brand Logo */}
            <a
              href={withBase('/')}
              className="shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              aria-label="EcoCloud Home"
            >
              <EcoCloudLogo compact shortName />
            </a>

            {/* Center: Desktop Nav Links */}
            <ul className="hidden xl:flex flex-1 items-center justify-center gap-0.5 2xl:gap-1 min-w-0">
              {primaryNavItems.map((item) => {
                const active = isActive(item.href);
                const hasMega = Boolean(item.megaMenu);
                const isOpen = hasMega && activeMegaMenu === item.megaMenu;

                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => {
                      if (item.megaMenu) openMegaMenu(item.megaMenu);
                      else scheduleClose();
                    }}
                    onMouseLeave={() => {
                      if (item.megaMenu) scheduleClose();
                    }}
                  >
                    <div className="flex items-center">
                      <a
                        href={withBase(item.href)}
                        onFocus={() => {
                          if (item.megaMenu) openMegaMenu(item.megaMenu);
                          else setActiveMegaMenu(null);
                        }}
                        aria-expanded={hasMega ? isOpen : undefined}
                        aria-haspopup={hasMega ? 'true' : undefined}
                        className={`group relative px-2 2xl:px-2.5 py-2 text-[12.5px] 2xl:text-[13px] font-medium rounded-lg inline-flex items-center gap-1 transition-colors whitespace-nowrap ${
                          active || isOpen
                            ? 'text-[var(--text-primary)] bg-[var(--accent-primary)]/10'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-primary)]/5'
                        }`}
                      >
                        <span>{item.label}</span>
                        {hasMega && (
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
                            }`}
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`absolute left-2 right-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] transition-opacity duration-200 ${
                            active || isOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-75'
                          }`}
                        />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Right: Theme Toggle + CTA + Mobile Toggle */}
            <div className="flex items-center gap-2.5 shrink-0">
              <ThemeToggle />

              <a
                href={withBase('/contact/')}
                className="hidden sm:inline-flex items-center gap-1.5 btn-primary px-4 py-2 rounded-full text-xs 2xl:text-sm whitespace-nowrap"
              >
                <span>Talk to a Cloud Expert</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--border-theme)] bg-[var(--glass-bg-secondary)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>

          {/* Desktop Mega Menu Dropdown (aligned cleanly to nav edges) */}
          {activeMegaMenu && (
          <div
            role="region"
            aria-label={`${activeMegaMenu.replace('-', ' ')} submenu`}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
            className="hidden xl:block absolute left-0 right-0 top-full mt-2.5 mega-menu-panel rounded-2xl p-6 lg:p-7 z-50 transition-all duration-200"
          >
            <div className="flex items-center justify-between border-b border-[#233957]/80 pb-3.5 mb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#00C8FF]">
                  {activeMegaMenu === 'solutions' && 'Enterprise Cloud Solutions'}
                  {activeMegaMenu === 'cloud-services' && 'AWS Cloud Services Catalog'}
                  {activeMegaMenu === 'technology-practices' && 'Multi-Cloud, Security & DevOps Practices'}
                  {activeMegaMenu === 'industries' && 'Industry Cloud Solutions'}
                </p>
              </div>
              <a
                href={withBase(`/${activeMegaMenu}/`)}
                className="text-xs font-semibold text-[#FF9900] hover:text-white inline-flex items-center gap-1 transition-colors"
              >
                <span>View Full Overview</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className={`grid ${megaGridClass} gap-5 lg:gap-6`}>
              {getMegaMenuColumns(activeMegaMenu).map((col) => {
                const IconComponent = iconMap[col.icon] || Cloud;
                return (
                  <div
                    key={col.title}
                    className="flex flex-col border-r last:border-r-0 border-[#233957]/40 pr-3 last:pr-0"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-7 h-7 rounded-lg bg-[#00C8FF]/10 border border-[#00C8FF]/30 flex items-center justify-center text-[#00C8FF]">
                        <IconComponent className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-heading text-sm font-semibold text-white">{col.title}</h3>
                    </div>
                    {col.description && (
                      <p className="text-xs text-[#A8B4C9] mb-3 leading-relaxed">{col.description}</p>
                    )}
                    <ul className="space-y-1 mt-1">
                      {col.items.map((sub) => (
                        <li key={sub.label}>
                          <a
                            href={withBase(sub.href)}
                            onClick={() => setActiveMegaMenu(null)}
                            className="group/item flex items-center justify-between text-[13px] text-[#B8C4D8] hover:text-white hover:bg-white/[0.06] rounded-lg px-2 py-1 -mx-2 transition-all duration-150"
                          >
                            <span>{sub.label}</span>
                            <ArrowRight
                              className="w-3 h-3 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 text-[#00C8FF] transition-all duration-150 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="xl:hidden mt-2.5 mega-menu-panel rounded-2xl p-4 sm:p-5 max-h-[80vh] overflow-y-auto"
          >
            <ul className="space-y-1.5">
              {primaryNavItems.map((item) => {
                const hasMega = Boolean(item.megaMenu);
                const isExpanded = expandedMobileMenu === item.label;
                const columns = item.megaMenu ? getMegaMenuColumns(item.megaMenu) : [];

                return (
                  <li key={item.label} className="border-b border-[#233957]/40 last:border-b-0 pb-1.5">
                    <div className="flex items-center justify-between">
                      <a
                        href={withBase(item.href)}
                        onClick={() => setMobileOpen(false)}
                        className={`flex-1 py-2.5 px-2 text-sm font-medium rounded-lg ${
                          isActive(item.href) ? 'text-[#00C8FF]' : 'text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                      {hasMega && (
                        <button
                          type="button"
                          onClick={() => setExpandedMobileMenu(isExpanded ? null : item.label)}
                          aria-expanded={isExpanded}
                          aria-label={`Toggle ${item.label} submenu`}
                          className="p-2.5 text-[#A8B4C9] hover:text-white rounded-lg"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180 text-[#00C8FF]' : ''}`}
                          />
                        </button>
                      )}
                    </div>

                    {hasMega && isExpanded && (
                      <div className="pl-3 pr-2 pb-3 pt-1 space-y-4">
                        {columns.map((col) => (
                          <div key={col.title}>
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#00C8FF] mb-1.5">
                              {col.title}
                            </p>
                            <ul className="space-y-1">
                              {col.items.map((sub) => (
                                <li key={sub.label}>
                                  <a
                                    href={withBase(sub.href)}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-1 text-xs text-[#A8B4C9] hover:text-white"
                                  >
                                    {sub.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 pt-3 border-t border-[#233957]">
              <a
                href={withBase('/contact/')}
                onClick={() => setMobileOpen(false)}
                className="w-full btn-primary px-4 py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2"
              >
                <span>Talk to a Cloud Expert</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
        </div>
      </div>
    </header>
  );
};

