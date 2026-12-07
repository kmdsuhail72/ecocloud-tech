import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/CtaFooter";
import { BusinessSolutionDetailContent } from "@/components/site/BusinessSolutionDetail";
import { getBusinessSolution } from "@/lib/business-solutions";

export const Route = createFileRoute("/business-solutions_/$slug")({
  loader: ({ params }) => {
    if (!getBusinessSolution(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const solution = getBusinessSolution(params.slug);
    if (!solution) {
      return { meta: [{ title: "Solution not found — EcoCloud Tech" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${solution.title} — Business Solutions | EcoCloud Tech`;
    return {
      meta: [
        { title },
        { name: "description", content: solution.text },
        { property: "og:title", content: title },
        { property: "og:description", content: solution.text },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: BusinessSolutionDetailPage,
  notFoundComponent: SolutionNotFound,
});

function SolutionNotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <div className="container-site py-28 text-center">
          <h1 className="text-4xl font-extrabold">Business solution not found</h1>
          <p className="mt-3 text-muted-foreground">Browse our full catalog of AWS business solutions instead.</p>
          <Button variant="brand" size="lg" asChild className="mt-8">
            <Link to="/business-solutions">
              <ArrowLeft /> All business solutions
            </Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function BusinessSolutionDetailPage() {
  const { slug } = Route.useLoaderData();
  const solution = getBusinessSolution(slug);
  if (!solution) return <SolutionNotFound />;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <BusinessSolutionDetailContent solution={solution} />
      </main>
      <Footer />
    </div>
  );
}
