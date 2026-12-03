<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Outbound links (checkout, quiz, Amazon) live in `src/lib/links.ts`; import from there, never hard-code. Why: the user swaps these links.
- Page copy is verbatim from the user's PDF; change wording only when the user asks. Why: explicit user constraint.
- Dark-only theme: tokens in `:root` of `src/styles.css` (no `.dark` block); gold comes from `--primary`, `--gold-deep`, `--gold-bright`. Why: palette is derived from the logo.
- Scroll animations use `<Reveal>` (`src/components/Reveal.tsx`); buttons use the `btn-glow` / `btn-gold` utilities. Why: one motion and button language across pages.
- Media is served through `src/assets/*.asset.json` pointers; shared header/footer wrap `<Outlet />` in `__root.tsx`.
