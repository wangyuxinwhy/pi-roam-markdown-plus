# How Markdown+ renders an answer

Markdown+ changes how Pi Roam displays an assistant answer, not the stored Markdown. The [Transcript patch](../patches/pi-roam-1.12.0.patch) adds the optional `AnswerBody` slot; the [scope patch](../patches/answer-scope.patch) supplies the session and conversation. Transcript keeps the wrapper, text context, copy, quote and actions. Without a provider, scope or answer ID, the patched host renders its own Markdown.

## Six local plugins

The [source manifest](../plugin/package.json) lists six plugins. `edic.markdown` owns the slot and two independent registries:

- **Web:** `Elements` maps names to trusted React renderers. `edic.glossary` supplies the live inline `Term`. `edic.audio` and `edic.image` recognize standalone Markdown as `SoundClip` and `WorkspacePicture`. Both use `edic.embed` for the shared `Resource` view and file access. `edic.thing` contributes one block renderer for both `thing://` references and explicit `<Thing ... />` tags.
- **Worker:** [core](../plugin/core/worker.ts) collects static `Hints` into the agent's `markdown_plus` section. No usable hints means no section. Documentation pointers appear only when the agent has Code Mode and can call the docs reader. Hints neither register renderers nor grant tools.

## Rendering, streaming and fallback

1. [Core](../plugin/core/web.tsx) extends the host's Markdown components and allowed tags, retaining its URL transform. It filters definitions and groups settled and open blocks. [Classification](../plugin/core/blocks.ts) is cached by block identity for one catalog snapshot.
2. Unclaimed Markdown stays Markdown. While a block is growing, core defers inline annotations and `fromBlock` views **for that block**, not the whole answer. Open containers can temporarily wrap the remaining stream, up to six levels. Unpaired markers become literal code when writing ends.
3. [Inline matching](../plugin/core/inline.ts) works on plain text leaves, not across formatting boundaries. Core skips links and protects mention and file-reference runs. If a renderer throws, its boundary shows the original words, container children or literal block source. An error escaping those boundaries falls back to the host's `BuiltIn` renderer.

## Whose permissions apply?

**Things.** [Thing](../plugin/thing/web.tsx) follows the reader's `ThingPlace` and `Locate` like the session side pane: try the home workspace first, then the session if home is not visible. Hidden and denied rows are not usable. The answer cannot nominate a different workspace. `useViewOrder` resolves the offered tab view; `HostedView` receives that view and its own local route state. A missing view does not open a Settings form inside prose. Nested embeds become links. A click opens the original via the session side pane, or normal navigation outside a session area. No Thing state is copied into the answer and no assistant-side credential is involved.

**Media.** [Embed](../plugin/embed/web.tsx) uses the reader's Files access on the conversation's chosen machine. It checks the relative path and viewer extension, then requires an exact file match below the working folder. No other machine or folder is searched. Missing context or access yields a label or error. Files are live, not snapshots. Audio requests playback on demand; visible images can preview automatically, with a click required above 16 MiB.

**Glossary.** The nearest visible book wins; books do not merge. [Book permissions](../plugin/glossary/v1.ts) separate reading (viewer), adding (participant) and creation (editor). Feedback is for human participants; editing and removal are for human editors. The [glossary worker](../plugin/glossary/worker.ts) separately exposes search and add. Adding to an inherited book requires `inherited: true` after explicit permission. Entries and feedback are data, not prompt instructions.
