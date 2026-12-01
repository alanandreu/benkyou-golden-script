import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const Route = createFileRoute("/sobre-nosotros")({
  head: () => ({ meta: [
    { title: "Sobre nosotros — BENKYOU" },
    { name: "description", content: "Conoce el proyecto BENKYOU y su forma de acercarte al japonés." },
    { property: "og:title", content: "Sobre nosotros — BENKYOU" },
    { property: "og:description", content: "Conoce el proyecto BENKYOU y su forma de acercarte al japonés." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});

function AboutPage() {
  return <ComingSoonPage area="Información" title="Sobre nosotros" japanese="私たちについて" />;
}
