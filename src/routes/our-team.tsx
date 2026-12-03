import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { CtaBanner, Footer } from "@/components/site/CtaFooter";
import { OurTeam, TeamIntro } from "@/components/site/About";

export const Route = createFileRoute("/our-team")({
  head: () => ({
    meta: [
      { title: "Our Team — EcoCloud Tech | Leadership & Data Engineering" },
      { name: "description", content: "Meet EcoCloud Tech's team: Mir Idris Ahmed, Shireen Tabassum and Md. Suhail Khan. Explore their roles, backgrounds and cloud expertise." },
      { property: "og:title", content: "Meet the EcoCloud Tech Team" },
      { property: "og:description", content: "Get to know the people behind EcoCloud Tech's cloud strategy, operations and data engineering." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TeamDirectoryPage,
});

function TeamDirectoryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <TeamIntro />
        <OurTeam showPageLink={false} />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}