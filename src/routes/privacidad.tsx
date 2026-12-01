import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const Route = createFileRoute("/privacidad")({
  head: () => ({ meta: [
    { title: "Política de privacidad — BENKYOU" },
    { name: "description", content: "Política de privacidad de BENKYOU." },
    { property: "og:title", content: "Política de privacidad — BENKYOU" },
    { property: "og:description", content: "Política de privacidad de BENKYOU." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <ComingSoonPage area="Información" title="Política de privacidad" japanese="プライバシー" />;
}
