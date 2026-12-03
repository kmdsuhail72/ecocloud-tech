import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/CtaFooter";
import { AwsServicesContent } from "@/components/site/AwsServices";

export const Route = createFileRoute("/aws-services")({
  head: () => ({
    meta: [
      { title: "Our AWS Services — EcoCloud Tech" },
      { name: "description", content: "Cloud migration, architecture, security, DevOps, cost optimization and sustainable cloud services on AWS from EcoCloud Tech." },
      { property: "og:title", content: "Our AWS Services — EcoCloud Tech" },
      { property: "og:description", content: "End-to-end AWS cloud services to build, run and grow your business." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AwsServicesPage,
});

function AwsServicesPage() {
  return <div className="min-h-screen bg-background"><Header /><main><AwsServicesContent /></main><Footer /></div>;
}
