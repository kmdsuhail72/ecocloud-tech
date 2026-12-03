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

- Website appearance is controlled by a root-level switch with browser-only saved preferences and global semantic-token overrides, so every page shares the same dark or bright mode without changing content.

- Business solution page content stays in a client-safe site section module, with its dedicated route composing the shared header and footer, to keep page presentation separate from routing.

- The marketing homepage is composed in `src/routes/index.tsx` from section components in `src/components/site/`; add new sections there rather than inline in the route, to keep the route file a readable outline.
- Brand colors, gradients and shapes (chevron, hexagon, heading underline) are tokens/utilities in `src/styles.css`; components use those utilities, never raw color values, so the palette can change in one place.
- AI Gateway calls live only in `*.server.ts` modules (e.g. `src/lib/advisor.server.ts`) reached through `createServerFn` wrappers in `*.functions.ts`; shared zod schemas sit in client-safe `*.schema.ts` so the browser can validate with the same rules.
- Admin access comes from `public.user_roles` + `has_role()`, granted by a DB trigger on confirmed team emails; server functions check the role through the caller's own client, never through the admin client.
- Public advisor submissions insert with the publishable key under an insert-only RLS policy; only admins can read or update them.
- Case study content lives in client-safe `src/lib/case-studies.ts`, shared by the homepage cards and `/case-studies/$slug`; the route loader returns only the slug because story objects hold icon components that can't be serialized from SSR.
- Shared header/footer/logo links use `/#section` (not bare `#section`) so they work from sub-pages as well as the homepage.
- Public team profiles and expertise stay in the site About section module and are reused by About Us and `/our-team` to avoid duplicate member content; `/team` remains the private advisor-request area.
- The homepage 3D hero scene (`src/components/site/HeroScene.tsx`, React Three Fiber) is lazy-loaded client-only from Hero and shown on large screens only, so SSR and phones stay light.
- The hero cloud uses a continuous beveled silhouette and reads WebGL-compatible palette tokens from global CSS; its ready attribute is set after rendered frames and animation respects reduced motion, keeping visual checks reliable and accessible.
