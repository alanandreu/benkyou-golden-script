import { PageHeading } from "@/components/page-heading";
import { useT } from "@/lib/i18n";

export function ComingSoonPage({ area, title, japanese }: { area: string; title: string; japanese: string }) {
  const t = useT();
  return <main className="min-h-[75vh] bg-background">
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-14">
      <PageHeading area={area} title={title} japanese={japanese} />
      <div className="border-y border-border py-8">
        <p className="font-display text-3xl text-primary">{t("Próximamente")}</p>
      </div>
    </div>
  </main>;
}
