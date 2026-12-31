# Markdown+ for Pi Roam

[简体中文](README.zh-CN.md) · [Installation](docs/installation.md) · [Architecture](docs/architecture.md) · [Tests](docs/testing.md)

Browse a folder, inspect source lines, embed a live Roam Thing, look up a term, play an audio clip or zoom into a picture **inside an assistant answer**. Markdown+ changes the view, not the stored message. Copying or quoting the answer still gives you its Markdown.

> **Source preview · 0.10.3.** This is an independent project. It requires a small local patch to the built-in Transcript plugin on **Pi Roam 1.12.0, macOS build 202612251826**. The stock build lacks the `AnswerBody` slot. Installing `plugin/` alone will not work. There is no npm release.

![Image with caption, audio player and glossary entry in Pi Roam](docs/preview.png)

## What an answer looks like in source

```markdown
MDX lets you use JSX in a Markdown document.

![Sunset](outputs/lake.png "The last boat heading home.")

<File path="outputs/door.wav" label="Doorway · Voice take" />

[Open the original](outputs/door.wav)
```

- **Glossary.** `MDX` is one of three starter entries. Point at or tap an underlined term to see its definition. Open **+ → 术语库** to add entries, aliases and feedback. Edits update existing answers. The nearest visible glossary wins; books do not merge.
- **Images.** A stand-alone image gets an optional title and caption. Click to inspect the original resolution. A preview waits until the image reaches the viewport; files over 16 MiB need a click.
- **Audio.** A `File` pointing at audio gets a compact player. Older `AudioPlayer` blocks still work. A spaced ` · ` separates the subtitle. Playback starts on demand. Speed, loop, volume, open and download are in the **•••** menu.

Leave blank lines around media. An ordinary stand-alone link opens the file instead of embedding it. Put the actual files in the conversation's working folder; the names above are examples. Inline file references, code and media in lists are left to Pi's renderer. Embed actions use English labels; starter glossary definitions are in Simplified Chinese.

## Inspect a Mermaid diagram

Write a normal fenced `mermaid` block. The host still draws it and fits it to the column. Click the diagram for full-screen zoom and pan. Hover or focus the diagram’s **⋯** menu (always visible on touch). For a wide drawing, use **Actual size** to scroll horizontally in place, then **Fit to width** to switch back. **⋯** offers source copy and static SVG or PNG downloads. No custom tag, layout rewrite or remote renderer.

## Read files without leaving the answer

```markdown
<File path="src/app.ts" lines="12-26" />

<File path="README.md" />

<Directory path="src" depth="2" />
```

`File` selects an installed Pi Files viewer by extension. Use `view="source"` for text or `lines="12-26"` for an inclusive excerpt with original line numbers. The copy button copies just the excerpt. Line numbers can drift when files change.

Expand a `Directory` on demand and click a file to preview below the tree. Optional `depth` limits navigation, not prefetch. Use `.` for the working folder. [Options and limits](plugin/embed/README.md)

![Source excerpt, Markdown preview and directory in an isolated Pi Roam session](docs/workspace.png)

Click a panel title to collapse. Drag its bottom edge or use arrow keys to resize; double-click to restore the initial `height`. This changes only this embed, not the message or file. Compact pictures and audio keep their own controls.

## Reference a live Thing

Use **one** of these standalone paragraphs, replacing `ID` with the real Thing ID:

```markdown
[Open the chart](thing://ID)

<Thing id="ID" height="480" />
```

The first opens the original. The second mounts the Thing's own interactive Roam view in the answer. Omit `view` to let Roam pick, or pass the registered View ID as `view="…"`. Use **⋯** to open the original. Collapsing the embed leaves its view mounted. No kind-specific renderer, screenshot or extra grant is involved. [Thing options](plugin/thing/README.md)

## Enhance a link or request a card

Ordinary GitHub and Feishu links keep their labels, with local icons and hover details. For a card, write an explicit block:

```markdown
See [the fix](https://github.com/owner/repo/pull/42).

<LinkCard url="https://github.com/owner/repo/pull/42" />
```

![Smart links and cards in a disposable browser session with simulated titles](docs/smart-links.png)

Remote title lookup is **off by default**. See [Smart links](docs/smart-links.md) for opt-in, reader binding and fallbacks. Historical Thing and audio image spellings remain readable; new components use tags.

## What travels with the message?

**Things:** an ID and any label/options in the answer. The view follows the reader's current access and the object's **live** state, including in older answers. Changes made through the view can modify the original. Use a static export instead for a point-in-time report.

**Files and directories:**

Only the relative path and text. The reader must have access through Pi Files. Replacing a file changes what the next load shows; deleting it can break old references. There is no media upload, snapshot or proxy. External URLs are not workspace paths. SVG is not rendered as a picture. Audio and image decoding depend on the browser. See [security and privacy](SECURITY.md).

## Try it locally

Read [Installation and rollback](docs/installation.md) before changing a runtime. On a compatible Mac, these checks **do not patch the running server**:

```sh
node runtime.mjs test
./test.sh
```

The second command requires the [test prerequisites](docs/testing.md) and runs a disposable instance. It is not an installer. To see how the patch works, read the [two diffs](patches/). They add a place for a trusted renderer inside a native answer and pass the correct conversation scope.

## Build on it

The [local package](plugin/package.json) contains nine plugins: [Core](plugin/core/), [Glossary](plugin/glossary/), [Embed](plugin/embed/), [Audio](plugin/audio/), [Image](plugin/image/), [Thing](plugin/thing/), [Links](plugin/links/), [GitHub](plugin/links-github/) and [Feishu](plugin/links-feishu/). Trusted extensions register schemas, renderers and optional usage hints. The answer itself cannot register or execute components. See [Extending Markdown+](docs/extending.md) and [Contributing](CONTRIBUTING.md).

[MIT](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
