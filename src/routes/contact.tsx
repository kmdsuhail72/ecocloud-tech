import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/CtaFooter";
import { OFFICES } from "@/components/site/About";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact EcoCloud Tech — Bengaluru & Hyderabad Offices" },
      { name: "description", content: "Reach EcoCloud Tech at info@ecocloud.in or +91 97403 66002, or visit our offices in Bengaluru and Hyderabad." },
      { property: "og:title", content: "Contact EcoCloud Tech" },
      { property: "og:description", content: "Email, phone and office addresses for EcoCloud Tech in Bengaluru and Hyderabad." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="bg-navy py-20">
          <div className="container-site text-center">
            <h1 className="text-4xl font-extrabold text-on-dark sm:text-5xl">Contact Us</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-on-dark-muted">Talk to our cloud experts about AWS and Microsoft Cloud — we usually reply within one business day.</p>
          </div>
        </section>
        <section className="container-site grid gap-6 py-16 md:grid-cols-3">
          <a href="mailto:info@ecocloud.in" className="rounded-2xl border border-border bg-card p-6 shadow-card hover:border-brand">
            <Mail className="h-7 w-7 text-brand" />
            <h2 className="mt-4 text-lg font-extrabold">Email</h2>
            <p className="mt-1 text-muted-foreground">info@ecocloud.in</p>
          </a>
          <a href="tel:+919740366002" className="rounded-2xl border border-border bg-card p-6 shadow-card hover:border-brand">
            <Phone className="h-7 w-7 text-brand" />
            <h2 className="mt-4 text-lg font-extrabold">Phone</h2>
            <p className="mt-1 text-muted-foreground">+91 97403 66002</p>
          </a>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <Clock className="h-7 w-7 text-brand" />
            <h2 className="mt-4 text-lg font-extrabold">Offices</h2>
            <p className="mt-1 text-muted-foreground">Bengaluru & Hyderabad, India</p>
          </div>
        </section>
        <section className="container-site pb-20">
          <SectionHeading title="Our Offices" sub="Visit us at either location." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {OFFICES.map((o) => (
              <div key={o.city} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-lg font-extrabold">{o.city}</h3>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  {o.address}
                </p>
                <a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address)}`} className="mt-4 inline-block text-sm font-semibold text-brand-deep hover:underline">Open in Google Maps →</a>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
