import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { BusinessTasks, Impact, Services } from "@/components/site/Services";
import { Approach, TestimonialsCredentials } from "@/components/site/Approach";
import { CtaBanner, Footer } from "@/components/site/CtaFooter";
import { Advisor } from "@/components/site/Advisor";
import { CaseStudies } from "@/components/site/CaseStudies";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EcoCloud Tech — AWS Cloud Partner for Sustainable Growth" },
      {
        name: "description",
        content:
          "EcoCloud Tech helps businesses design, build, migrate and operate secure, cost-efficient and sustainable cloud solutions on AWS.",
      },
      { property: "og:title", content: "EcoCloud Tech — AWS Cloud Partner for Sustainable Growth" },
      {
        property: "og:description",
        content: "Cloud migration, architecture, security, DevOps and cost optimization on AWS — with a greener footprint.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <Advisor />
        <BusinessTasks />
        <Impact />
        <CaseStudies />
        <Approach />
        <TestimonialsCredentials />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
