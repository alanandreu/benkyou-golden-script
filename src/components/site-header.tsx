import { Link } from "@tanstack/react-router";
import { Check, Languages, BookOpen, Clapperboard, Grid2X2, Map, Menu, MessageSquare, Newspaper, Puzzle, Search, ShoppingBag, UserRound, Wrench, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useI18n, type Lang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const languages = [
  { code: "es", label: "Castellano", short: "ES" },
  { code: "ca", label: "Català", short: "CA" },
  { code: "en", label: "English", short: "EN" },
  { code: "ja", label: "日本語", short: "日" },
] as const;

function LanguageMenu() {
  const { lang, setLang } = useI18n();
  const current = languages.find((l) => l.code === lang) ?? languages[0];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="w-9 shrink-0 gap-1.5 px-0 sm:w-auto sm:px-2.5" aria-label={current.label}>
          <Languages /><span className="hidden text-xs font-semibold tracking-wider sm:inline">{current.short}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel className="text-xs text-muted-foreground">Idioma · Idioma · Language · 言語</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {languages.map((l) => (
          <DropdownMenuItem key={l.code} onSelect={() => setLang(l.code as Lang)} className="justify-between">
            <span className={l.code === "ja" ? "font-japanese" : undefined}>{l.label}</span>
            {l.code === lang && <Check className="size-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const links = [
  { to: "/" as const, label: "Diccionario", icon: Search },
  { to: "/gramatica" as const, label: "Gramática", icon: BookOpen },
  { to: "/caracteres" as const, label: "Kanji · Kana", icon: Grid2X2 },
  { to: "/juegos" as const, label: "Minijuegos", icon: Puzzle },
  { to: "/entretenimiento" as const, label: "Entretenimiento", icon: Clapperboard },
  { to: "/geografia" as const, label: "Geografía", icon: Map },
  { to: "/herramientas" as const, label: "Herramientas", icon: Wrench },
  { to: "/tienda" as const, label: "Tienda", icon: ShoppingBag },
  { to: "/blog" as const, label: "Blog", icon: Newspaper },
  { to: "/foro" as const, label: "Foro", icon: MessageSquare },
];

const informationLinks = [
  { to: "/sobre-nosotros" as const, label: "Sobre nosotros" },
  { to: "/contacto" as const, label: "Contacto" },
  { to: "/privacidad" as const, label: "Política de privacidad" },
  { to: "/cookies" as const, label: "Política de cookies" },
  { to: "/terminos" as const, label: "Términos de uso" },
];

export function SiteHeader() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const updateHeight = () => {
      document.documentElement.style.setProperty("--site-header-height", `${header.getBoundingClientRect().height}px`);
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--site-header-height");
    };
  }, []);
  return (
    <header ref={headerRef} className="sticky top-0 z-20 border-b border-border bg-background">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-3 sm:flex sm:justify-between sm:gap-4 sm:px-5 md:px-10 xl:gap-6">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:shrink-0 sm:gap-3" onClick={() => setOpen(false)} aria-label={t("BENKYOU, ir al diccionario")}>
          <span className="brand-seal shrink-0" aria-hidden="true">勉</span>
          <span className="flex min-w-0 flex-col leading-none"><span className="truncate font-display text-xl font-semibold text-primary sm:text-[22px] sm:tracking-[0.15em]">BENKYOU</span><span className="mt-1.5 hidden truncate text-[9px] uppercase tracking-[0.27em] text-muted-foreground min-[400px]:inline">辞典 · diccionari · diccionario</span></span>
        </Link>
        <div className="flex shrink-0 items-center gap-1"><LanguageMenu /><Button asChild variant="porcelain" className="w-9 shrink-0 px-0 sm:w-auto sm:px-3"><Link to="/acceso" onClick={() => setOpen(false)} aria-label={t("Acceso de usuarios")}><UserRound /><span className="hidden sm:inline">{t("Acceder")}</span></Link></Button><Button size="icon" variant="ghost" className="shrink-0 lg:hidden" aria-label={open ? t("Cerrar menú") : t("Abrir menú")} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div>
      </div>
      <nav className="hidden border-t border-border lg:block" aria-label={t("Navegación principal")}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-5 py-2 md:px-10">
          {links.map(({ to, label }) => <Link key={to} to={to} activeProps={{ className: "nav-link nav-link-active" }} className="nav-link">{t(label)}</Link>)}
        </div>
      </nav>
      {open && <nav className="border-t border-border bg-background px-3 py-3 sm:px-5 lg:hidden" aria-label={t("Navegación móvil")}><div className="grid grid-flow-col grid-cols-[minmax(0,1fr)_minmax(0,1fr)] grid-rows-5 gap-x-3">{links.map(({ to, label, icon: Icon }) => <Link key={to} to={to} onClick={() => setOpen(false)} activeProps={{ className: "mobile-nav-link mobile-nav-active" }} className="mobile-nav-link min-w-0"><Icon className="size-4 shrink-0" /><span className="min-w-0 break-words">{t(label)}</span></Link>)}</div><Link to="/acceso" onClick={() => setOpen(false)} className="mobile-nav-link border-t border-border"><UserRound className="size-4 shrink-0" />{t("Acceso de usuarios")}</Link></nav>}
    </header>
  );
}

export function SiteFooter() {
  const { t } = useI18n();
  return <footer className="border-t border-border bg-secondary/45">
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-10 md:py-16">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.8fr)_minmax(0,0.8fr)] md:gap-10 lg:gap-16">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="inline-flex flex-col items-start gap-4" aria-label={t("BENKYOU, ir al diccionario")}>
            <span className="footer-brand-seal" aria-hidden="true">
              <svg viewBox="0 0 64 64" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
                <rect width="64" height="64" fill="var(--primary)" />
                <rect x="3" y="3" width="58" height="58" fill="none" stroke="var(--gold)" strokeWidth="1.5" />
                <text x="32" y="46" textAnchor="middle" fontFamily="&quot;Noto Serif JP&quot;, serif" fontSize="42" fill="var(--gold-light)">勉</text>
              </svg>
            </span>
            <span className="font-display text-4xl font-semibold tracking-[0.16em] text-primary min-[400px]:text-5xl md:text-6xl">BENKYOU</span>
          </Link>
          <p className="mt-7 max-w-sm font-display text-2xl leading-snug text-primary">{t("Un espacio para encontrarse con el japonés.")}</p>
          <p className="mt-3 font-japanese text-base text-gold-ink" lang="ja">学ぶことを楽しもう</p>
        </div>
        <nav aria-label={t("Explora")}>
          <h2 className="eyebrow">{t("Explora")}</h2>
          <div className="mt-5 flex flex-col items-start">
            {links.map(({ to, label }) => <Link key={to} to={to} className="py-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">{t(label)}</Link>)}
            <Link to="/usuario" className="py-1.5 text-sm font-semibold text-primary transition-colors hover:text-gold-ink">{t("Mi espacio")}</Link>
          </div>
        </nav>
        <nav aria-label={t("Información")}>
          <h2 className="eyebrow">{t("Información")}</h2>
          <div className="mt-5 flex flex-col items-start">
            {informationLinks.map(({ to, label }) => <Link key={to} to={to} className="py-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">{t(label)}</Link>)}
          </div>
        </nav>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground">
        <span>© 2026 BENKYOU</span>
        <span className="uppercase tracking-[0.18em]">辞典 · diccionari · diccionario</span>
      </div>
    </div>
  </footer>;
}