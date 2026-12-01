import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { credentialsConfig } from '../../config/credentials';
import { withBase } from '../../utils/url';

interface HighlightSlide {
  quote: string;
  author: string;
  subtitle: string;
  badge: string;
}

const defaultSlides: HighlightSlide[] = [
  {
    quote:
      'Every Ecocloud Tech engagement begins with structured discovery, dependency mapping, and a practical migration roadmap tailored to your business continuity goals.',
    author: 'Cloud Migration & Modernization',
    subtitle: 'Ecocloud Tech Engineering Standard',
    badge: 'Delivery Principle 01',
  },
  {
    quote:
      'We design AWS architectures around least-privilege IAM, private network segmentation, KMS encryption, and centralized audit visibility from day one.',
    author: 'Security-First Architecture',
    subtitle: 'AWS Certified Security Practice',
    badge: 'Delivery Principle 02',
  },
  {
    quote:
      'Rightsizing compute, automating off-hours scheduling, and governing S3 storage lifecycles keep infrastructure resilient while eliminating unnecessary cloud spend.',
    author: 'FinOps & Sustainable Cloud',
    subtitle: 'Cost-Aware Cloud Operations',
    badge: 'Delivery Principle 03',
  },
  {
    quote:
      'Infrastructure as Code and automated CI/CD release pipelines remove manual configuration drift so engineering teams deploy predictably and recover faster.',
    author: 'DevOps & Platform Engineering',
    subtitle: 'Automated Delivery Standard',
    badge: 'Delivery Principle 04',
  },
];

export const CredentialsAndHighlightsSection: React.FC = () => {
  const hasRealTestimonials =
    credentialsConfig.showTestimonials && credentialsConfig.testimonials.length > 0;

  const slides: HighlightSlide[] = hasRealTestimonials
    ? credentialsConfig.testimonials.map((t) => ({
        quote: t.quote,
        author: t.author,
        subtitle: `${t.role}, ${t.company}`,
        badge: 'Verified Client',
      }))
    : defaultSlides;

  const [activeIndex, setActiveIndex] = useState(0);
  const current = slides[activeIndex] || slides[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="py-16 sm:py-24 border-b border-[var(--border-theme)] bg-[var(--bg-main)]">
      <div className="eco-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Carousel Card */}
          <div className="lg:col-span-5">
            <div className="mb-6">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {hasRealTestimonials ? 'What Our Clients Say' : 'How We Deliver Value'}
              </h2>
              <div className="mt-2.5 h-[3px] w-12 rounded-full bg-gradient-to-r from-[#FF9900] to-[var(--accent-primary)]" />
            </div>

            <div className="relative rounded-2xl p-6 sm:p-8 bg-[var(--bg-secondary)] border border-[var(--border-theme)] min-h-[220px] flex flex-col justify-between">
              <Quote
                className="absolute top-5 right-6 w-10 h-10 text-[var(--border-theme)] opacity-70 pointer-events-none"
                aria-hidden="true"
              />

              <p className="relative text-sm sm:text-base text-[var(--text-primary)] leading-relaxed pr-6 mb-6">
                “{current.quote}”
              </p>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-theme)]">
                <div>
                  <p className="font-heading text-sm font-bold text-[var(--text-primary)]">
                    {current.author}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">{current.subtitle}</p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[var(--bg-main)] border border-[var(--border-theme)] text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)] shrink-0">
                  {current.badge}
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="w-9 h-9 rounded-full border border-[var(--border-theme)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Select slide">
                {slides.map((s, idx) => (
                  <button
                    key={s.author}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-6 bg-[#FF9900]'
                        : 'w-2 bg-[var(--border-theme)] hover:bg-[var(--text-secondary)]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="w-9 h-9 rounded-full border border-[var(--border-theme)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Our Credentials & Credibility + Official AWS Certification Badge Images */}
          <div className="lg:col-span-7">
            <div className="mb-6">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Our Credentials &amp; Credibility
              </h2>
              <div className="mt-2.5 h-[3px] w-12 rounded-full bg-gradient-to-r from-[#FF9900] to-[var(--accent-primary)]" />
            </div>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-8">
              Certified people, proven processes and a security-first, sustainability-minded approach on every engagement.
            </p>

            {/* 5 Official AWS Certification Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {credentialsConfig.certifications.map((cert) => (
                <div
                  key={cert.label}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white border border-[var(--border-theme)] shadow-sm flex items-center justify-center p-2 mb-3 overflow-hidden transition-transform duration-200 group-hover:-translate-y-1">
                    <img
                      src={withBase(cert.image)}
                      alt={cert.label}
                      loading="lazy"
                      className={`w-full h-full object-contain ${
                        cert.compactPadding ? 'p-1.5' : 'scale-125'
                      }`}
                    />
                  </div>
                  <p className="text-xs font-semibold text-[var(--text-primary)] leading-snug">
                    {cert.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
