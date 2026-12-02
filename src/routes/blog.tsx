import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const Route = createFileRoute("/blog")({
  head: () => ({ meta: [
    { title: "Blog — BENKYOU" },
    { name: "description", content: "El blog de BENKYOU sobre lengua y cultura japonesas. Próximamente." },
    { property: "og:title", content: "Blog — BENKYOU" },
    { property: "og:description", content: "El blog de BENKYOU sobre lengua y cultura japonesas. Próximamente." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: BlogPage,
});

function BlogPage() {
  return <ComingSoonPage area="Blog" title="Blog" japanese="ブログ" />;
}