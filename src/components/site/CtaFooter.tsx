import { ArrowRight, Github, Leaf, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import ctaImg from "@/assets/cta-mountains.jpg";
import { Logo } from "./Logo";

export function CtaBanner() {
  return (
    <section id="contact" className="container-site py-20">
      <div className="relative overflow-hidden rounded-3xl bg-navy">
        <img src={ctaImg} alt="" width={1774} height={887} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-right" />
        <div className="absolute inset-0 bg-cta-fade" />
        <div className="relative grid gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight text-on-dark sm:text-4xl">Ready to Transform Your Business with AWS?</h2>
            <p className="mt-4 max-w-lg text-lg text-on-dark-muted">
              Book a free consultation and get a clear roadmap to a secure, cost-efficient and sustainable cloud.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button variant="brand" size="xl" asChild>
                <a href="mailto:info@ecocloud.in">
                  Get a Free Consultation <ArrowRight />
                </a>
              </Button>
              <Button variant="outline-light" size="xl" asChild>
                <a href="tel:+919740366002">Talk to an AWS Expert</a>
              </Button>
            </div>
          </div>
          <div className="hidden items-center justify-center lg:flex">
            <div className="animate-float flex flex-col items-center">
              <span className="text-6xl font-extrabold tracking-tight text-on-dark drop-shadow-[0_0_24px_var(--brand)]">aws</span>
              <svg viewBox="0 0 120 24" className="-mt-1 h-6 w-28" aria-hidden="true">
                <path d="M4 6c30 16 80 16 108 2" className="stroke-aws-orange" strokeWidth="6" fill="none" strokeLinecap="round" />
                <path d="M104 2l10 6-11 5" className="stroke-aws-orange" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2Z" />
    </svg>
  );
}

const SOCIAL = [
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Github, label: "GitHub" },
  { icon: Youtube, label: "YouTube" },
  { icon: XIcon, label: "X" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Helping businesses grow on AWS with secure, cost-efficient and sustainable cloud solutions.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/" hash="home" className="hover:text-brand-deep">Home</Link></li>
            <li><Link to="/aws-services" className="hover:text-brand-deep">Services</Link></li>
            <li><Link to="/business-solutions" className="hover:text-brand-deep">Business Solutions</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold lg:invisible">More</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/" hash="approach" className="hover:text-brand-deep">AWS</Link></li>
            <li><Link to="/" hash="testimonials" className="hover:text-brand-deep">Resources</Link></li>
            <li><Link to="/about" className="hover:text-brand-deep">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-brand-deep">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold">Contact Us</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-brand" /><a href="mailto:info@ecocloud.in" className="hover:text-brand-deep">info@ecocloud.in</a></li>
            <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-brand" /><a href="tel:+919740366002" className="hover:text-brand-deep">+91 97403 66002</a></li>
            <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-brand" />Bengaluru & Hyderabad, India</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold">Follow Us</h4>
          <div className="mt-4 flex gap-2.5">
            {SOCIAL.map(({ icon: Icon, label }) => (
              <a key={label} href="#" aria-label={label} className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-light text-brand-deep transition-all hover:-translate-y-0.5 hover:bg-brand hover:text-primary-foreground">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted-foreground md:flex-row">
          <p>Copyright © 2026 EcoCloud Tech. All Rights Reserved.</p>
          <p className="flex gap-2">
            <a href="#" className="hover:text-brand-deep">Privacy Policy</a>|
            <a href="#" className="hover:text-brand-deep">Terms of Service</a>|
            <a href="#" className="hover:text-brand-deep">Cookie Policy</a>|
            <Link to="/team" className="hover:text-brand-deep">Team sign-in</Link>
          </p>
          <p className="flex items-center gap-1.5 font-medium text-brand-deep">A Sustainable Cloud Company <Leaf className="h-4 w-4" /></p>
        </div>
      </div>
    </footer>
  );
}
