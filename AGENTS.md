<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the BENKYOU interface as separate dictionary, grammar, character, and games routes with shared navigation; each learning area remains directly addressable.
- Keep the initial dictionary entries as a small transparent local demonstration dataset until a persistent lexical source is connected; do not imply comprehensive coverage.
- Keep merged regional outlines separate from prefecture paths for the geography map, because region mode must not reveal prefecture boundaries or names.
- Keep script catalogs in browser-safe data modules, using URL search parameters for script selection; this makes each writing view linkable without duplicating the shared character page.
- Use Unicode names for the hentaigana inventory and a licensed supplementary font for rare kana; this prevents invented readings and missing glyphs.
- Use shared PageHeading, choice buttons and semantic study-surface tokens across learning pages to keep hierarchy and selection states consistent without duplicating layouts.
- Keep account design previews public and explicitly labeled with temporary example data until real authentication is connected; never treat a preview form as a successful sign-in.
- Keep the store on its own route with a coming-soon state until a catalog is requested; navigation must never imply purchases are available.
- Keep interface translations in browser-safe catalogs keyed by Spanish source text, using the shared language provider; preserve explicitly labeled dictionary translations and Japanese study examples as learning content.
- Keep category links in one shared catalog for desktop, mobile and footer; desktop uses a separate row below brand/account controls so growing navigation does not crowd them.
- Preserve NINJAL record IDs, documented hiragana, source kanji, and Unicode/MJ mappings in the hentaigana catalog; source IDs and image assets keep unencoded variants distinct and selectable without inventing glyphs.
- Measure the shared sticky header with ResizeObserver and expose its height through --site-header-height for sticky content offsets; navigation wrapping, language changes and mobile menus must not obscure study panels.
- Keep entertainment recommendations in a browser-safe category catalog and translate descriptive content through the shared language provider; this keeps the four selections consistent across views and languages.
