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

- Homepage is a frontend-only demo: sections live in src/components/site, form uses local state only (no backend/API calls) because the client asked for a pure UI demo.
- Public content pages reuse the site Header, Footer and ServiceCard; category data is shared so the homepage and services overview stay aligned.
- Service links use validated homepage search presets and the existing form options, preserving the form's service taxonomy while recording a specific entertainment request in notes.
- Party effects are bounded CSS-only decorations and hidden under reduced motion, avoiding animation libraries and input interference.
