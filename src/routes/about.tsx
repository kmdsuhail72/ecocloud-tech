import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { CtaBanner, Footer } from "@/components/site/CtaFooter";
import { AboutHero, AboutStats, Competency, OurTeam, Locations, OurStory, VisionMission } from "@/components/site/About";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — EcoCloud Tech | Multi-Cloud Services & Consulting" },
      {
        name: "description",
        content:
          "Founded in 2015 by Mir Idris Ahmed and Shireen Tabassum, EcoCloud Tech is a multi-cloud services and consulting company helping 500+ Indian businesses thrive on AWS and Microsoft Cloud.",
      },
      { property: "og:title", content: "About EcoCloud Tech — Leading the Way in Multi-Cloud Services" },
      {
        property: "og:description",
        content: "From a 2015 licensing provider to a trusted cloud partner for 500+ companies across India — meet our founders, our story and our competencies.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <AboutHero />
        <AboutStats />
        <VisionMission />
        <OurStory />
        <OurTeam />
        <Competency />
        <Locations />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
