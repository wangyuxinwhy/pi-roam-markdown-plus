# Markdown+

在 Pi Roam 原生回答中渲染声明式组件，给每个会话的 Agent 提供当前可用组件的简短说明。仅适用于已带 AnswerBody 接口的 Pi Roam。

## 使用

优先用普通 Markdown 写作。Thing 支持独立的 `thing://` 引用与 `<Thing id="…" />` 标签。词典自动识别术语和别名；工作区图片、音频以独立段落中的 Markdown 引用或嵌入。仅在相关插件启用时生效，用法以当前 markdown_plus 段为准。

## 扩展

同一份 ElementSpec 在 Web 侧通过 element 绑定组件，在 Worker 侧通过 describeElements 提供静态用法。组件来自可信插件，不执行模型给出的 JS 或表达式。只有当前 Agent 可以读取 Pi 文档时才提供文档入口。关闭全部用法提供者后不再注入说明。没有新增 Agent 工具或权限。

## English

This plugin renders trusted extensions in Pi Roam assistant answers. It needs the patched Transcript `AnswerBody` slot. Prefer ordinary Markdown. Thing also accepts an explicit `<Thing id="…" />` block. A glossary can recognize terms automatically, and media references must stand alone. Only enabled providers contribute usage hints; no provider means no hint section.

Extensions share an `ElementSpec` between facets. Register its renderer with `element` on the web and optional static usage with `describeElements` on the worker. The core does not evaluate expressions from an answer or grant agent tools.
