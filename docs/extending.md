# Extending Markdown+ from local source

Register trusted plugin code, not answer-supplied code. Declare the plugins you need in `requires`. The package exports `./contract`, `./contract.web`, `./contract.worker`, `./links` and `./embed`. The bundled plugins use relative imports. Do not replace `AnswerBody`.

## Reader enhancements

`enhance(self, definition)` contributes to `Enhancements` in [contract.web.ts](../plugin/core/contract.web.ts). It does **not** declare a tag. Names are unique per kind, case-insensitive.

- `text`: match ordinary text with `match(text)` yielding `{ start, end, attributes }` (end-exclusive JS string offsets). Earlier matches win, then longer ones. A reactive `live` component may supply a matcher via `children`. See [Glossary](../plugin/glossary/web.tsx). A text renderer receives the original words as children. No matching inside links or code.
- `link`: `match(url)` tests parsed HTTP(S) targets. The first match decorates the contents of the native anchor, not its destination. Return the original `children` on a miss; don't nest anchors or controls. For site support, prefer `linkProvider(self, { name, match, component })` in [edic.links](../plugin/links/contract.web.ts). The same provider can handle `mode: "inline"` and `mode: "card"`. Providers choose their own types and UI. `Preview` is only a shared implementation for the two bundled sites.
- `block`: `recognize(source)` sees single-line standalone Markdown links/images starting with `[` or `![` up to 1,024 characters. Return attributes or `undefined`. The first valid match wins. This adapter exists because local image targets and `thing://` can be lost to native sanitization. Never relax the host URL policy. See [image](../plugin/image/spec.ts). Use the registered `Resource` viewer and reader scope for workspace files. Do not overload image syntax for new component types.

## Explicit elements

`element(self, { ...spec, component })` contributes to `Elements` v2. The name is the tag. It is **not** a Markdown matcher. Use `kind: "block"` for a standalone self-closing tag, `container` for paired standalone markers, `inline` for a paired inline tag containing plain words. Only block/container renderers receive `scope`. See [AudioPlayer](../plugin/audio/web.tsx) and [block fixtures](../tests/blocks.mjs).

Pick a unique name. [Registration rules](../plugin/core/schema.ts) require 2–40 ASCII letters or digits starting with an uppercase letter, exclude reserved tags and allow at most 12 attribute names. Keys including `on*`, `src` and `href` are reserved. Attributes are nonblank strings, default 128 characters and at most 512. Unknown keys, braces, angle brackets and ASCII controls below 32 fail validation. A block's `id` is data: core removes one parser HTML namespace prefix. Use `values` or `validate` for semantic checks. Verify URLs separately and never spread arbitrary attributes onto DOM nodes.

## Worker hints and migration from 0.7

`Hints` remains independent. Advertise the syntax the agent should write, not automatic decoration or compatibility spellings. Use `describeElements` with an explicit example, or contribute a static usage line. Never interpolate user content, remote titles or book data.

The web registration API changed: replace `fromBlock` with a separate `kind: "block"` enhancement using `recognize`. Move `match`/`live` to `kind: "text"` enhancements. Replace `allowTag` by registering the explicit element separately. Rebuild and upgrade providers with core; the old registry contract is not interchangeable. Old **messages** need no migration: `![…](thing://…)` and `![…](file.wav)` still render via compatibility readers. These readers do not distinguish old from new messages.
