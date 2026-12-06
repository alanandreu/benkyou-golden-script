import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";
import { characterGroups, findCharacter, tableRows, type Character, type Script } from "@/lib/kana";
import { useT } from "@/lib/i18n";

const scripts: Script[] = ["Hiragana", "Katakana", "Hentaigana", "Kanji", "Man’yōgana"];
const scriptGroups: { id: string; mark: string; label: string; note: string; scripts: Script[] }[] = [
  { id: "modern", mark: "今", label: "Escrituras vivas", note: "De uso cotidiano en el japonés actual.", scripts: ["Hiragana", "Katakana", "Kanji"] },
  { id: "historical", mark: "古", label: "Escrituras históricas", note: "Formas antiguas y obsoletas: se muestran para profundizar y promover su conocimiento.", scripts: ["Hentaigana", "Man’yōgana"] },
];
export const Route = createFileRoute("/caracteres")({
  validateSearch: (search: Record<string, unknown>): { script?: Script } => ({
    script: scripts.includes(search["script"] as Script) ? search["script"] as Script : "Hiragana",
  }),
  head: () => ({ meta: [
    { title: "Hiragana, katakana y man’yōgana — BENKYOU" },
    { name: "description", content: "Silabarios japoneses con kana básicos, variantes sonoras, formas obsoletas, hentaigana y una selección histórica de man’yōgana." },
    { property: "og:title", content: "Hiragana, katakana y man’yōgana — BENKYOU" },
    { property: "og:description", content: "Explora los kana modernos e históricos y los primeros kanji en BENKYOU." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: CharactersPage,
});

function CharactersPage() {
  const { script } = Route.useSearch();
  return <CharacterCatalog key={script} script={script ?? "Hiragana"} />;
}

function CharacterCatalog({ script }: { script: Script }) {
  const t = useT();
  const [selected, setSelected] = useState<string>();
  const [category, setCategory] = useState("all");
  const [direction, setDirection] = useState<"west" | "east">("west");
  const result = findCharacter(script, selected);
  if (!result) return null;
  const { character, group: selectedGroup } = result;
  const groups = characterGroups[script];
  const visibleGroups = category === "all" ? groups : groups.filter((g) => g.id === category);
  const count = groups.reduce((sum, g) => sum + g.characters.length, 0);
  const historical = ["archaic", "hentaigana", "examples"].includes(selectedGroup.id);

  return <main className="min-h-[75vh] bg-background">
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:px-10 md:py-14">
      <PageHeading area="Escritura" title="Kanji & Kana" japanese="文字" />
      <nav className="panel-tint grid gap-5 p-4 md:grid-cols-2 md:gap-8 md:p-6" aria-label={t("Sistemas de escritura")}>
        {scriptGroups.map((group) => <section key={group.id} aria-labelledby={`script-group-${group.id}`} className={group.id === "historical" ? "md:border-l md:border-dashed md:border-gold md:pl-8" : undefined}>
          <h2 id={`script-group-${group.id}`} className="section-heading mb-2">
            <span className={`script-mark${group.id === "historical" ? " script-mark-antique" : ""}`} aria-hidden lang="ja">{group.mark}</span>
            <span className="min-w-0">{t(group.label)}</span>
            <span className="section-rule" />
          </h2>
          <p className="mb-3 text-xs leading-5 text-muted-foreground">{t(group.note)}</p>
          <div className="flex flex-wrap gap-2">
            {group.scripts.map((name) => <Button key={name} asChild variant="choice" className="min-w-0 sm:min-w-28">
              <Link to="/caracteres" search={{ script: name }} aria-current={script === name ? "page" : undefined}>{name}</Link>
            </Button>)}
          </div>
        </section>)}
      </nav>

      <div className="mt-5 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10">
        <aside aria-label={t("Ficha de carácter")} className="sticky top-[var(--site-header-height,80px)] z-10 order-first border-b-2 border-gold bg-background py-3 lg:order-last lg:top-[calc(var(--site-header-height,80px)+1.25rem)] lg:border-b-0 lg:border-t-2 lg:py-6">
          <div className="grid grid-cols-[104px_minmax(0,1fr)] gap-4 sm:grid-cols-[128px_minmax(0,1fr)] lg:grid-cols-1">
            <div className="grid aspect-square place-items-center border border-border bg-secondary/40 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:50%_50%] font-japanese text-5xl text-primary sm:text-6xl lg:aspect-square lg:text-8xl" lang="ja">{character.image ? <img src={character.image} alt={`Hentaigana ${character.id ?? ""}`} className="h-4/5 w-4/5 object-contain mix-blend-multiply" /> : character.glyph}</div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase text-gold-ink">{historical ? t("Ficha histórica") : t("Ficha de carácter")} / {script}</p>
              <h2 className="mt-1 break-words font-display text-3xl text-primary lg:mt-4 lg:text-4xl">{character.reading.replaceAll("-", " ")}</h2>
              <p className="mt-1 text-xs text-muted-foreground lg:mt-2">{t(selectedGroup.title)}</p>
              {character.id && <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-xs leading-5">
                <dt className="text-muted-foreground">{t("Hiragana equivalente")}</dt><dd lang="ja" className="font-japanese text-primary">{character.hiragana}</dd>
                <dt className="text-muted-foreground">{t("Kanji de origen · 字母")}</dt><dd lang="ja" className="font-japanese text-primary">{character.jibo}</dd>
                <dt className="text-muted-foreground">Unicode</dt><dd>{character.unicode ?? t("Sin código asignado")}</dd>
                {character.mj && <><dt className="text-muted-foreground">MJ</dt><dd>{character.mj}</dd></>}
                <dt className="text-muted-foreground">NINJAL</dt><dd><a href={`https://cid.ninjal.ac.jp/kana/detail/${character.id}/`} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">{character.id}</a></dd>
                {character.alternateKana && <><dt className="text-muted-foreground">{t("También se usa para")}</dt><dd lang="ja" className="font-japanese text-primary">{character.alternateKana}</dd></>}
              </dl>}
              {character.strokes !== undefined && <p className="mt-2 text-xs text-muted-foreground">{character.strokes} {character.strokes === 1 ? t("trazo") : t("trazos")}</p>}
              <p className="mt-3 hidden text-sm leading-6 text-muted-foreground lg:block">{t(character.note ?? (script === "Hentaigana" ? "Variante cursiva histórica (hentaigana). Su lectura identifica el sonido, no el significado del kanji de origen." : script === "Kanji" ? "Significado orientativo; cada kanji puede tener varias lecturas según la palabra." : character.glyph === "を" || character.glyph === "ヲ" ? "Romanizado wo; en japonés moderno se pronuncia normalmente o. を se conserva como partícula." : "Lectura de referencia del silabario japonés."))}</p>
            </div>
          </div>
          {character.note && <p className="mt-2 line-clamp-3 text-xs leading-5 text-muted-foreground lg:hidden">{t(character.note)}</p>}
        </aside>

        <div className="min-w-0">
          <div className="mb-6 grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0"><h2 className="font-display text-3xl text-primary">{script}</h2><p className="mt-1 text-xs text-muted-foreground">{count} {t(script === "Man’yōgana" ? "ejemplos seleccionados" : script === "Hentaigana" ? "variantes históricas" : "formas y combinaciones")}</p></div>
            <select aria-label={t("Categoría de caracteres")} value={category} onChange={(e) => { const id = e.target.value; setCategory(id); if (id !== "all") setSelected(groups.find((g) => g.id === id)?.characters[0]?.glyph); }} className="control-select w-full min-w-0 sm:w-56">
              <option value="all">{t("Todas las categorías")}</option>
              {groups.map((g) => <option key={g.id} value={g.id}>{t(g.title)}</option>)}
            </select>
          </div>
          <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label={t("Sentido de lectura de la tabla")}>
            <span className="mr-1 text-xs font-semibold uppercase text-gold-ink">{t("Orden")}</span>
            <Button size="sm" variant="choice" aria-pressed={direction === "west"} onClick={() => setDirection("west")}>{t("Occidental · izq. → der.")}</Button>
            <Button size="sm" variant="choice" aria-pressed={direction === "east"} onClick={() => setDirection("east")}>{t("Oriental · der. → izq.")}</Button>
          </div>
          {visibleGroups.map((group) => <section key={group.id} className="mb-8" aria-labelledby={`group-${group.id}`}>
            <div className="mb-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border pb-2">
              <h3 id={`group-${group.id}`} className="min-w-0 text-sm font-semibold text-primary">{t(group.title)}</h3><span className="shrink-0 text-xs text-gold-ink">{group.characters.length}</span>
            </div>
            {group.description && <p className="mb-4 max-w-2xl text-sm leading-6 text-muted-foreground">{t(group.description)}</p>}
            <KanaTable rows={tableRows(script, group)} direction={direction} selected={character.id ?? character.glyph} onSelect={setSelected} />
          </section>)}
          {script !== "Kanji" && <div className="border-t border-border pt-5 text-sm leading-6 text-muted-foreground">
            <p>{t(script === "Man’yōgana" ? "Fuente de los valores fonéticos:" : "Inventario histórico y formas suplementarias:")} <a className="text-primary underline underline-offset-4" href={script === "Man’yōgana" ? "https://www.sljfaq.org/afaq/manyougana-table.html" : script === "Hentaigana" ? "https://cid.ninjal.ac.jp/kana/list/" : "https://www.unicode.org/charts/PDF/U3040.pdf"} target="_blank" rel="noreferrer">{script === "Man’yōgana" ? t("sci.lang.japan · Tabla de man’yōgana") : script === "Hentaigana" ? "NINJAL · 学術情報交換用変体仮名" : "Unicode · Hiragana / Katakana"}</a>.</p>
            {(script === "Hiragana" || script === "Katakana") && <p>{t("Se distinguen signos, formas pequeñas y combinaciones de los kana básicos. Los préstamos admiten más combinaciones; no todas tienen el mismo uso o antigüedad.")}</p>}
          </div>}
        </div>
      </div>
    </div>
  </main>;
}

function KanaTable({ rows, direction, selected, onSelect }: { rows: (Character | null)[][]; direction: "west" | "east"; selected: string; onSelect: (glyph: string) => void }) {
  const width = Math.max(...rows.map((r) => r.length));
  const padded = rows.map((r) => [...r, ...Array<Character | null>(width - r.length).fill(null)]);
  // Oriental: cada serie pasa a ser una columna vertical, leídas de derecha a izquierda (dir="rtl" coloca la primera a la derecha y arranca el scroll allí).
  const grid = direction === "west" ? padded : Array.from({ length: width }, (_, i) => padded.map((r) => r[i] ?? null));
  const cols = grid[0]?.length ?? 1;
  return <div className="overflow-x-auto pb-1" dir={direction === "east" ? "rtl" : "ltr"}>
    <div className="grid gap-1 sm:gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(${cols > 7 ? "40px" : "0"}, 1fr))`, maxWidth: cols <= 5 ? "36rem" : undefined }}>
      {grid.flat().map((item, i) => item ? <Button key={item.id ?? item.glyph} variant="ghost" onClick={() => onSelect(item.id ?? item.glyph)} aria-label={`${item.glyph || item.hiragana}, ${item.reading}${item.id ? `, ${item.jibo}, NINJAL ${item.id}` : ""}`} aria-pressed={selected === (item.id ?? item.glyph)} className={`h-[64px] min-w-0 w-full flex-col gap-0.5 rounded-sm border px-0.5 py-1.5 sm:h-[80px] ${selected === (item.id ?? item.glyph) ? "border-gold bg-gold-pale text-primary" : "border-border bg-card text-foreground hover:border-gold hover:bg-secondary"}`}>
        {item.image ? <img src={item.image} alt="" loading="lazy" className="h-7 w-7 object-contain mix-blend-multiply sm:h-9 sm:w-9" /> : <span className={`font-japanese ${Array.from(item.glyph).length > 1 ? "text-lg sm:text-2xl" : "text-xl sm:text-3xl"}`} lang="ja">{item.glyph}</span>}
        <span className="w-full truncate text-[11px] leading-4 text-muted-foreground sm:text-xs">{item.hiragana ? `${item.hiragana} · ` : ""}{item.reading.replaceAll("-", " ")}</span>
      </Button> : <div key={`gap-${i}`} aria-hidden className="h-[64px] rounded-sm border border-dashed border-border/50 sm:h-[80px]" />)}
    </div>
  </div>;
}
