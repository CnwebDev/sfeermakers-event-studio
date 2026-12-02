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

- Homepage sections live in src/components/site; request forms keep local draft state and save the finished request to the Lovable Cloud `requests` table (anon insert only) because the owner asked for stored requests in an admin area.
- Form options load from the `form_options` table via src/hooks/use-form-options.ts with src/content/request-options.ts as fallback, so admins can edit them without code changes.
- Admin lives at /admin under the `_authenticated` gate; public sign-up is disabled and a trigger makes every owner-added account an admin, checked via has_role() in RLS.
- Public content pages reuse the site Header, Footer and ServiceCard; category data is shared so the homepage and services overview stay aligned.
- Existing service links retain validated homepage presets; act/category links add validated catalog slugs to open a compact local request within the same homepage form, preserving the full five-step flow and transferring entered fields between modes.
- Party effects are bounded CSS-only decorations and hidden under reduced motion, avoiding animation libraries and input interference.
- Typed local catalogs drive existing service pages and unnested dynamic category/act routes; shared compact request fields and validation serve homepage act requests and the B2B inquiry without backend submission.
- Partner media stays in CDN asset pointers with per-act source attribution; video players mount only after an explicit click and show a source fallback on failure.
- Static catalog detail routes validate slugs in beforeLoad; sitemap expands catalog slugs against router matching, preventing unknown or duplicate detail URLs.
- SEO metadata and indexability use central configuration; indexing requires an approved non-demo HTTPS production origin, preventing accidental demo indexing.
- Sitemap paths derive from required route staticData decisions and the router; omit timestamps without authoritative page-specific content dates.
- Reviews and projects publish only from owner-approved, verifiable collections; archive illustrative content separately so it cannot become a public testimonial.
- Unverified contact fields and legal drafts remain centrally configurable but hidden until approved, avoiding fabricated public business information.

- Homepage uses the unique category projection and shared partner-photo metadata; keep event cards and services aligned without expanding the approved act catalog.
- Explicit homepage request search modes select the existing compact form or wizard; both share browser-only state and preserve entered values when switching.
- Retired rental URLs redirect to the entertainment catalog and stay out of the sitemap; this preserves incoming links without advertising removed services.
- Request form options live as plain serializable data in src/content/request-options.ts with string icon keys resolved by src/components/site/icon-registry.ts; this lets a future admin/database supply them without code changes.
- Homepage request forms open in RequestModal (Radix modal={false} + forceMount + own overlay) so entered values survive closing; modal forceMount leaves the page aria-hidden.
