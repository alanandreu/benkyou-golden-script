import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const Route = createFileRoute("/terminos")({
  head: () => ({ meta: [
    { title: "Términos de uso — BENKYOU" },
    { name: "description", content: "Términos y condiciones de uso de BENKYOU." },
    { property: "og:title", content: "Términos de uso — BENKYOU" },
    { property: "og:description", content: "Términos y condiciones de uso de BENKYOU." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: TermsPage,
});

function TermsPage() {
  return <ComingSoonPage area="Información" title="Términos de uso" japanese="利用規約" />;
}
