import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Clapperboard, Gamepad2, Music2 } from "lucide-react";
import type { ReactNode } from "react";
import booksImage from "@/assets/entertainment-books.webp.asset.json";
import gamesImage from "@/assets/entertainment-games.webp.asset.json";
import musicImage from "@/assets/entertainment-music.webp.asset.json";
import screenImage from "@/assets/entertainment-screen.webp.asset.json";
import { PageHeading } from "@/components/page-heading";
import { entertainmentCategories, type EntertainmentCategory, type EntertainmentItem } from "@/lib/entertainment";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/entretenimiento")({
  head: () => ({ meta: [
    { title: "Entretenimiento japonés — BENKYOU" },
    { name: "description", content: "Descubre música, animación, cine, videojuegos y literatura japonesa para aprender el idioma a través de tus aficiones." },
    { property: "og:title", content: "Entretenimiento japonés — BENKYOU" },
    { property: "og:description", content: "Música, animación, videojuegos y libros: cuatro caminos para encontrarte con el japonés." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: EntertainmentPage,
});

const categoryDetails: Record<EntertainmentCategory["id"], { image: string; alt: string; icon: ReactNode }> = {
  musica: { image: musicImage.url, alt: "Vinilo, micrófono y auriculares", icon: <Music2 /> },
  pantalla: { image: screenImage.url, alt: "Mesa de animación con un dibujo original y una claqueta", icon: <Clapperboard /> },
  videojuegos: { image: gamesImage.url, alt: "Mandos y consola de videojuegos", icon: <Gamepad2 /> },
  libros: { image: booksImage.url, alt: "Selección de libros y una obra ilustrada abierta", icon: <BookOpen /> },
};

function EntertainmentPage() {
  const t = useT();
  return <main className="atlas-section min-h-[75vh] bg-background">
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-14">
      <PageHeading area="Entretenimiento" title="Entretenimiento" japanese="娯楽">
        La cultura japonesa también se escucha, se ve, se juega y se lee. Cuatro caminos para encontrarte con el idioma a través de tus aficiones.
      </PageHeading>

      <nav aria-label={t("Explorar entretenimiento")} className="grid grid-cols-2 border-y border-border lg:grid-cols-4">
        {entertainmentCategories.map((category, index) => <a
          key={category.id}
          href={`#${category.id}`}
          className="group flex min-w-0 items-center gap-3 border-border px-3 py-4 transition-colors hover:bg-secondary/70 sm:px-5 [&:not(:nth-child(2n))]:border-r lg:[&:not(:last-child)]:border-r lg:[&:nth-child(2)]:border-r [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
        >
          <span className="text-gold-ink [&_svg]:size-5">{categoryDetails[category.id].icon}</span>
          <span className="min-w-0">
            <span className="block text-[10px] font-semibold text-gold-ink">0{index + 1}</span>
            <span className="mt-0.5 block text-xs font-semibold leading-5 text-primary sm:text-sm">{t(category.title)}</span>
          </span>
        </a>)}
      </nav>

      {entertainmentCategories.map((category, categoryIndex) => {
        const details = categoryDetails[category.id];
        return <section key={category.id} id={category.id} className="study-section scroll-mt-[calc(var(--site-header-height,80px)+1.5rem)]">
          <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
            <div className={`relative ${categoryIndex % 2 === 1 ? "lg:order-2" : ""}`}>
              <div className="overflow-hidden rounded-md border border-border bg-card shadow-[var(--shadow-plate)]">
                <img src={details.image} alt={t(details.alt)} width="1200" height="800" loading="lazy" className="aspect-[3/2] h-full w-full object-cover" />
              </div>
              <span className="absolute -bottom-3 -right-2 grid size-12 place-items-center border border-gold bg-background font-japanese text-xl text-primary shadow-sm sm:size-14" aria-hidden="true">{category.id === "pantalla" ? "映" : category.id === "videojuegos" ? "遊" : category.id === "libros" ? "読" : category.japanese.slice(0, 1)}</span>
            </div>
            <div className={categoryIndex % 2 === 1 ? "lg:order-1" : ""}>
              <div className="flex items-center gap-3 text-gold-ink"><span className="h-px w-8 bg-gold" /><span className="eyebrow">0{categoryIndex + 1} / 04</span><span className="[&_svg]:size-5">{details.icon}</span></div>
              <h2 className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[1.05] text-primary sm:text-5xl">{t(category.title)}</h2>
              <p className="mt-2 font-japanese text-xl text-gold-ink" lang="ja">{category.japanese}</p>
              <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">{t(category.introduction)}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10">
            {category.items.map((item, itemIndex) => <EntertainmentCard key={item.name} item={item} index={itemIndex} publisher={category.id === "libros"} />)}
          </div>
        </section>;
      })}
    </div>
  </main>;
}

function EntertainmentCard({ item, index, publisher }: { item: EntertainmentItem; index: number; publisher: boolean }) {
  const t = useT();
  const linkLabel = publisher ? t("Explorar editorial") : t("Sitio oficial");
  return <article className="explore-card flex h-full flex-col border border-border bg-card p-5 sm:p-6">
    <div className="flex items-start justify-between gap-4">
      <span className="font-japanese text-lg leading-7 text-gold-ink" lang="ja">{item.japanese}</span>
      <span className="text-[11px] font-semibold text-gold-ink">0{index + 1}</span>
    </div>
    <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-primary">{t(item.name)}</h3>
    <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{t(item.description)}</p>
    {item.example && <p className="mt-5 border-l-2 border-gold pl-3 text-xs leading-5 text-foreground"><span className="mb-1 block text-[10px] font-semibold uppercase text-gold-ink">{t("Una canción para empezar")}</span><span className="font-japanese text-sm">{item.example}</span></p>}
    <a href={item.url} target="_blank" rel="noreferrer" aria-label={`${linkLabel}: ${item.name}`} className="mt-6 inline-flex items-center gap-2 self-start border-t border-border pt-4 text-xs font-semibold text-primary transition-colors hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
      {linkLabel}<ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  </article>;
}
