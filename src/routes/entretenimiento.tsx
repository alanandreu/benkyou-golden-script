import { createFileRoute } from "@tanstack/react-router";
import { Clapperboard } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/entretenimiento")({
  head: () => ({ meta: [
    { title: "Entretenimiento — BENKYOU" },
    { name: "description", content: "Entretenimiento en japonés en BENKYOU. Próximamente." },
    { property: "og:title", content: "Entretenimiento — BENKYOU" },
    { property: "og:description", content: "Entretenimiento en japonés en BENKYOU. Próximamente." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: EntertainmentPage,
});

function EntertainmentPage() {
  const t = useT();
  return <main className="min-h-[75vh] bg-background">
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-14">
      <PageHeading area="Entretenimiento" title="Entretenimiento" japanese="娯楽" />
      <div className="flex items-center gap-4 border-y border-border py-8">
        <Clapperboard className="size-8 shrink-0 text-gold-ink" aria-hidden="true" />
        <p className="font-display text-3xl text-primary">{t("Próximamente")}</p>
      </div>
    </div>
  </main>;
}
