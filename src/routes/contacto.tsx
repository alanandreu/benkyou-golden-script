import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const Route = createFileRoute("/contacto")({
  head: () => ({ meta: [
    { title: "Contacto — BENKYOU" },
    { name: "description", content: "Ponte en contacto con el equipo de BENKYOU." },
    { property: "og:title", content: "Contacto — BENKYOU" },
    { property: "og:description", content: "Ponte en contacto con el equipo de BENKYOU." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
});

function ContactPage() {
  return <ComingSoonPage area="Información" title="Contacto" japanese="お問い合わせ" />;
}
