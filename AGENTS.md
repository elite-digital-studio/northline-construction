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

## Northline demo
- Portfolio demo with no backend: forms and photo thumbnails stay in browser memory; nothing is sent, uploaded or stored. Why: client requirement for an honest showcase.
- Demo disclaimers live only in the root banner and the footer line; page copy carries none beyond short "Sample" tags on made-up proof (trust strip, reviews, FAQ answers, calculator prices). Why: user wants one of each, with invented proof still labelled.
- Brand constants (phone, email, service areas, process steps) live in src/lib/site.ts; pages read them from there. Why: one source for contact details.
- Inquiry-form options and per-step validation live in src/lib/quote.ts (tested in src/test/quote.test.ts); the calculator's sample rates and maths live in src/lib/estimate.ts (tested in src/test/estimate.test.ts). Why: rules stay testable without rendering.
- Project content is static in src/data/projects.ts; service icons and benefit lines in src/data/services.ts; FAQ in src/data/faqs.ts. Why: demo content needs no database.
- Amber (primary) is a background or rule colour on light surfaces, never text; use text-primary only inside dark (bg-ink) bands. Why: WCAG AA contrast.
- Estimate rates, factors, extras and rounding live in src/lib/estimate.ts (tested in src/test/estimate.test.ts). Why: one tested source for every price shown.
- An estimate travels between /estimate, /brief and /quote as URL search params read by parseEstimateSearch; no browser storage. Why: links and refreshes keep working and nothing is stored.
- The featured workshop's images and copy (reveal, build phases, hotspots, finishes) live in src/data/workshop.ts; the home, process and materials pages share the components that read it. Why: one building shown consistently.

- Calculator handoffs are normalized in src/lib/estimate-handoff.ts, accepting current brief search params and legacy nested estimate links; prices are recomputed from the shared rates. Why: saved links survive updates without stale or supplied prices.
- No missed-call text-back page or MissZero mention on this demo (removed Dec 26, 2026). Why: owner decision; the studio no longer offers MissZero.
