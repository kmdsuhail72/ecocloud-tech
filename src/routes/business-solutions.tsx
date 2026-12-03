import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/CtaFooter";
import { BusinessSolutionsContent } from "@/components/site/BusinessSolutions";

export const Route = createFileRoute("/business-solutions")({
  head: () => ({
    meta: [
      { title: "Business Solutions — EcoCloud Tech" },
      { name: "description", content: "Explore EcoCloud Tech's AWS business solutions for web platforms, data and analytics, and process automation." },
      { property: "og:title", content: "Business Solutions — EcoCloud Tech" },
      { property: "og:description", content: "Connect your platforms, data and processes with practical cloud solutions built around your business." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BusinessSolutionsPage,
});

function BusinessSolutionsPage() {
  return <div className="min-h-screen bg-background"><Header /><main><BusinessSolutionsContent /></main><Footer /></div>;
}