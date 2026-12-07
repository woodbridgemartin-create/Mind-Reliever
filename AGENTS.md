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

## Application invariants
- `nextLesson` must return an existing lesson or throw explicitly; this keeps all programme consumers safe when the lesson catalogue is empty.
- AccountProvider owns the single root auth subscription and private profile reads/writes; wellbeing browser storage stays separate so signing in never imports or overwrites existing device information.
- Persist a scoring version with every new assessment; unversioned historical results retain their stored values and must not receive current-score interpretations or recommendations.
- Keep paid lesson education in server-only modules and deliver it through authenticated entitlement checks; public catalogues contain summaries only so hiding buttons is not the access boundary.
- Use account-scoped caches and optimistic cloud-save timestamps with explicit device imports; conflicts preserve an unsaved local copy instead of overwriting newer account data.
- Scope interior theme tokens to the app and portal dialogs; preserve the public homepage's global styles.
