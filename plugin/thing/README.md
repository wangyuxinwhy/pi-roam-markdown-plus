# Markdown+ · Thing

在助手回答里，用独立段落引用一个已有的 Roam Thing。把 `ID` 换成实际 Thing ID，不是名称、Kind 或 Session ID。每个引用上下各留一个空行。

```markdown
[打开原件](thing://ID)

![销售趋势](thing://ID)

<Thing id="ID" height="480" />
```

第一种只打开原件，后两种直接展示同一个实时对象。`height` 是 1–4096 的整数像素值，默认 420。`view` 可选，填插件注册的完整 View ID，默认交给 Roam 选择。`label` 可选。标签使用双引号，不接受 JSX 表达式。

视图以阅读者自己的权限运行，可能允许编辑或其他操作。历史回答也显示对象的当前状态，引用不复制数据、不授权。需要保留某一时刻的画面时请使用静态导出。

## English

Use a separate paragraph and a real Thing ID. A link opens the original; an image-style reference or explicit tag hosts its live view. Optional `view` selects a registered View ID, `height` sets pixels (1–4096, default 420). Reader permissions apply, including permitted edits. The reference is not a snapshot or a grant.
