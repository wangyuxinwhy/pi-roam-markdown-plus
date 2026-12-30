# Extending Markdown+ from local source

Contribute an element from a trusted Pi Roam plugin. Do not replace `AnswerBody` or edit the core catalog. Declare `edic.markdown` in your plugin's `requires` and include any host or resource plugins you use. See the [image manifest](../plugin/image/plugin.json). When linking the [local source package](../plugin/package.json), use its `./contract`, `./contract.web`, `./contract.worker` and `./embed` exports. The bundled plugins use relative imports internally.

## 1. Define the data

Share an [ElementSpec](../plugin/core/contract.ts) between facets. Pick a unique name (case-insensitive registry keys), a `kind` and a `schema`. [Registration rules](../plugin/core/schema.ts) require 2–40 ASCII letters or digits starting with an uppercase letter, exclude reserved tags and allow at most 12 attribute names. Check the reserved keys too, including `on*`, `src` and `href`.

Attributes are nonblank strings, required unless `optional`. Length defaults to 128 and cannot exceed 512. Unknown keys, braces, angle brackets and ASCII control codes below 32 fail validation. Use `values` for an allowlist and `validate` for additional checks. Treat even validated values as data, never as executable code or arbitrary DOM props.

## 2. Bind a web component

Use [element](../plugin/core/contract.web.ts) inside your web facet. Choose a recognition path:

- **Inline text:** `match(text)` yields `{ start, end, attributes }` with end-exclusive JavaScript string offsets. Earlier matches win, then longer ones. For changing data, a `live` component calls `children` with the current matcher. The [glossary facet](../plugin/glossary/web.tsx) registers `element(self, { ...termSpec, live: Live, component: Term })`. Its [Live and Term](../plugin/glossary/live.tsx) share an index; `Term` preserves `children` when a lookup fails. Inline renderers do not receive `scope`.
- **Standalone Markdown:** follow [audio's spec](../plugin/audio/spec.ts) and [web facet](../plugin/audio/web.tsx). A `block` with `fromBlock` sees single-line blocks starting with `[` or `![` up to 1,024 characters. Return attributes or `undefined`; the first valid result wins. By default this disables the corresponding custom tag. Opt into **both** forms with `element(self, { ...spec, fromBlock, allowTag: true, component: ThingEmbed })` as in [Thing](../plugin/thing/web.tsx). Both pass through the same schema and `validate`. For explicit block attributes, `id` is application data: Core removes the parser’s one HTML namespace prefix before validation. Never spread attributes onto DOM nodes. For workspace files, use [Resource](../plugin/embed/contract.web.ts) with the supplied `scope`, a registered viewer and a `Player`. Fall back to the label if scope or view is missing.
- **Explicit blocks and containers:** without `fromBlock`, standalone self-closing blocks and paired container markers are supported. Containers receive rendered Markdown as `children`. See [parser fixtures](../tests/blocks.mjs), not shipped components. Prefer ordinary Markdown; the agent guide allows only explicitly advertised tags.

## 3. Optionally describe usage

For automatic matching, follow the [glossary spec](../plugin/glossary/spec.ts) and [worker](../plugin/glossary/worker.ts): set `guide.example` to `"automatic"` and call `describeElements(self, [termSpec], "edic.glossary")` with your own spec and documentation ID. For Markdown syntax, contribute a static `{ name, usage, doc }` to [Hints](../plugin/core/contract.worker.ts) as in the [image worker](../plugin/image/worker.ts). Never interpolate conversation text, attributes or workspace data into hints.

Check valid input, incomplete streams, missing providers and rejected paths against the [block](../tests/blocks.mjs), [media](../tests/image-blocks.mjs) and [guide](../tests/guide.mjs) examples.
