# Third-party notices

The lake illustration in [tests/lake.png](tests/lake.png) was created for this project and is included under the project [MIT license](LICENSE). The audio tests synthesize silent PCM at runtime. [The preview](docs/preview.png) combines crops of the plugin UI from a disposable Pi Roam test instance with sample data. [Smart links](docs/smart-links.png) shows synthetic labels and a GitHub mark in an isolated browser. No third-party audio, font files or runtime binaries are bundled.

## Pi Roam

The two `.patch` files in [patches/](patches/) contain excerpts from
[Pi Roam's Transcript plugin](https://github.com/earendil-works/pi/tree/6549fef836a13f6e9e8a073761c809616e5dd19a/apps/roam/plugins/transcript)
by Earendil Inc. They add an optional answer-body slot, a fallback to the native renderer
and the session/conversation scope. The patch target is the **distributed build**
specified in [Installation](docs/installation.md), not a Git checkout. This repository
does not redistribute the Pi Roam runtime or its dependencies.

[Pi license](https://github.com/earendil-works/pi/blob/6549fef836a13f6e9e8a073761c809616e5dd19a/LICENSE):

```text
MIT License

Copyright (c) 2026 Earendil Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Material Symbols

The eight unchanged SVG paths in `plugin/core/symbols.tsx` are from Google Material Symbols Outlined via `@earendil-works/elanor-icons-react` 0.1.0. Copyright Google LLC. Adapted to an inline React renderer. See the [license](plugin/core/material/LICENSE), [notice](plugin/core/material/NOTICE) and [upstream revision](plugin/core/material/provenance.json).

## Feishu mark

`plugin/links-feishu/web.tsx` uses the three unmodified paths and fills from the [Feishu Open Platform](https://open.feishu.cn/document/home/index) [official favicon](https://lf-package-cn.feishucdn.com/obj/feishu-static/lark/open/doc/frontend/favicon-logo.svg) without its white background tile. Original SVG SHA-256: `247c4e35716c3263d04b697ad19ff1868cb8ed321a12454e27224d34ee11f1eb`. The logo identifies links to the service; its rights belong to the respective owner, not this project's MIT license. No endorsement is implied.

## GitHub mark

[Octicons mark-github-16](https://github.com/primer/octicons/blob/main/icons/mark-github-16.svg), embedded in `plugin/links-github/web.tsx`.

```text
MIT License

Copyright (c) 2026 GitHub Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
