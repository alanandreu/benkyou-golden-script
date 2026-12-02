import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const Route = createFileRoute("/foro")({
  head: () => ({ meta: [
    { title: "Foro — BENKYOU" },
    { name: "description", content: "El foro de la comunidad de BENKYOU. Próximamente." },
    { property: "og:title", content: "Foro — BENKYOU" },
    { property: "og:description", content: "El foro de la comunidad de BENKYOU. Próximamente." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ForumPage,
});

function ForumPage() {
  return <ComingSoonPage area="Foro" title="Foro" japanese="フォーラム" />;
}