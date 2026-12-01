import { createFileRoute } from "@tanstack/react-router";
import { Wrench } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/herramientas")({
  head: () => ({ meta: [
    { title: "Herramientas — BENKYOU" },
    { name: "description", content: "Herramientas para aprender japonés en BENKYOU. Próximamente." },
    { property: "og:title", content: "Herramientas — BENKYOU" },
    { property: "og:description", content: "Herramientas para aprender japonés en BENKYOU. Próximamente." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ToolsPage,
});

function ToolsPage() {
  const t = useT();
  return <main className="min-h-[75vh] bg-background">
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-14">
      <PageHeading area="Herramientas" title="Herramientas" japanese="ツール" />
      <div className="flex items-center gap-4 border-y border-border py-8">
        <Wrench className="size-8 shrink-0 text-gold-ink" aria-hidden="true" />
        <p className="font-display text-3xl text-primary">{t("Próximamente")}</p>
      </div>
    </div>
  </main>;
}
