# How Markdown+ renders an answer

Markdown+ changes how Pi Roam displays an assistant answer, not the stored Markdown. The [Transcript patch](../patches/pi-roam-1.12.0.patch) adds the optional `AnswerBody` slot; the [scope patch](../patches/answer-scope.patch) supplies the session and conversation. Transcript keeps the wrapper, text context, copy, quote and actions. Without a provider, scope or answer ID, the patched host renders its own Markdown.

## Two ways to extend the reader

The [source manifest](../plugin/package.json) lists nine plugins. `edic.markdown` owns the slot and three registries:

- **Web / `Enhancements`**: trusted readers decorate text (Glossary), links (Smart Links), native diagrams (Image) and standalone resource references (Image, Audio, Thing). This does not declare any tags.
- **Web / `Elements` v2**: trusted renderers for explicit `File`, `Directory`, `Thing`, `LinkCard`, legacy `AudioPlayer` and paired inline `Term`. The same plugin may register both capabilities. Audio and Thing share renderers with compatibility readers for earlier messages. Audio and Image also supply compact presentations to File through Roam component tokens. `edic.links` owns a separate `LinkProviders` registry, so both inline and card rendering can select the same GitHub or Feishu provider. See [Smart links](smart-links.md).
- **Worker:** [core](../plugin/core/worker.ts) collects static `Hints` into the agent's `markdown_plus` section. No usable hints means no section. Documentation pointers appear only when the agent has Code Mode and can call the docs reader. Hints neither register renderers nor grant tools.

## Rendering, streaming and fallback

1. [Core](../plugin/core/web.tsx) extends the host's Markdown components and allowed tags, retaining its URL transform. It filters definitions and groups settled and open blocks. [Classification](../plugin/core/blocks.ts) is cached by block identity for one catalog snapshot.
2. Unclaimed Markdown stays Markdown. While a block is growing, core defers inline annotations, link decoration, standalone enhancements and block elements **for that block**, not the whole answer. Open containers can temporarily wrap the remaining stream, up to six levels. Unpaired markers become literal code when writing ends.
3. [Inline matching](../plugin/core/inline.ts) works on plain text leaves, not across formatting boundaries. Core skips links and protects mention and file-reference runs. If a renderer throws, its boundary shows the original words, container children or literal block source. An error escaping those boundaries falls back to the host's `BuiltIn` renderer.

## Native diagrams

The `diagram` enhancement wraps the host's existing diagram component after its block settles. [Image](../plugin/image/diagram.tsx) observes only the local rendered figure, including replacement on width changes. Code fallback gets no drawing controls. The reader changes only this figure's width constraint, never the conversation column, layout direction or source. Full-screen inspection uses Elanor ImageViewer and Roam sheet history. Export starts with the host-checked SVG, not the Mermaid string.

## Workspace references and presentation

[File and Directory](../plugin/embed/workspace.tsx) are separate block elements. They start resolving on first visibility. File chooses from the host's `FileViewers`, using the compact audio or picture presentation where available. Source mode and line ranges render text directly with native code highlighting. Directory reads one `FolderListing` per expanded level and reuses File for the selected entry. Its depth option does not trigger recursive reads.

The shared [panel](../plugin/core/panel.tsx) is a private layout, not a tag or registry. It owns reader-local height and collapse state. A collapsed Thing keeps its native view mounted; a collapsed directory closes its selected preview. The header handles the resource, not the application's toolbar.

[Resize anchoring](../plugin/core/resize.ts) is specific to the 1.12 Transcript scroller. A resize keeps the panel top in viewport coordinates. At the end, shortening a panel can otherwise clamp the scroll position; the column temporarily reserves just the space still in view. Scrolling back or filling the space with new content releases it. Recheck this behavior against the host list implementation before porting to a new build.

## Whose permissions apply?

**Things.** [Thing](../plugin/thing/web.tsx) follows the reader's `ThingPlace` and `Locate` like the session side pane: try the home workspace first, then the session if home is not visible. Hidden and denied rows are not usable. The answer cannot nominate a different workspace. `useViewOrder` resolves the offered tab view; `HostedView` receives that view and its own local route state. A missing view does not open a Settings form inside prose. Nested embeds become links. The link or the embed menu opens the original via the session side pane, or normal navigation outside a session area. No Thing state is copied into the answer and no assistant-side credential is involved.

**Workspace files.** [Embed](../plugin/embed/web.tsx) uses the reader's Files access on the conversation's chosen machine. It checks the relative path and viewer extension, then requires an exact file match below the working folder. No other machine or folder is searched. Missing context or access yields a label or error. Files are live, not snapshots. Audio requests playback on demand; visible images can preview automatically, with a click required above 16 MiB.

**Glossary.** The nearest visible book wins; books do not merge. [Book permissions](../plugin/glossary/v1.ts) separate reading (viewer), adding (participant) and creation (editor). Feedback is for human participants; editing and removal are for human editors. The [glossary worker](../plugin/glossary/worker.ts) separately exposes search and add. Adding to an inherited book requires `inherited: true` after explicit permission. Entries and feedback are data, not prompt instructions.
