import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const Route = createFileRoute("/cookies")({
  head: () => ({ meta: [
    { title: "Política de cookies — BENKYOU" },
    { name: "description", content: "Política de cookies de BENKYOU." },
    { property: "og:title", content: "Política de cookies — BENKYOU" },
    { property: "og:description", content: "Política de cookies de BENKYOU." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CookiesPage,
});

function CookiesPage() {
  return <ComingSoonPage area="Información" title="Política de cookies" japanese="クッキー" />;
}
