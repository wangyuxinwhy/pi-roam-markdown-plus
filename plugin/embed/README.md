# Markdown+ · 资源

每个标签独立成段。`path` 是相对当前对话工作目录的路径。`label` 是可选标题，不改变目标。

```markdown
<File path="README.md" />

<File path="src/app.ts" lines="12-26" label="初始化" />

<File path="outputs/voice.wav" />

<Directory path="src" depth="2" />
```

- `File` 默认 `view="auto"`，按扩展名选择已安装的 Pi Files 查看器。音频和图片沿用紧凑视图。未知扩展名尝试按 UTF-8 文本显示。`view="source"` 强制显示源码。`lines="12"` 或 `lines="12-26"` 也会切换到源码，从 1 开始，两端都包含；复制按钮只复制所示片段。文本读取受 Pi Files 的 1 MiB 限制，指定行号不会绕过该限制。
- `Directory` 可用 `path="."` 表示工作目录。逐层展开，按需加载下一页；点文件在树下预览，再点关闭。`depth` 可选，1–8，限制可展开的层数，不会预读；1 只列直接子项。默认可按需展开，递归保护上限 64 层。列表不显示隐藏项，不跟随符号链接。
- 有底部拖柄的视图可用 `height="360"` 指定初始内容高度（1–4096 像素）。拖动或聚焦后按上下键调整，双击恢复，点标题收起。紧凑播放器和图片使用自身布局。侧栏入口在「⋯」中。

引用的是当前文件，不是生成回答时的快照。文件编辑后行号可能错位。按阅读者自己的 Files 权限访问，不接受外部网址、绝对路径和上级目录。只需打开原件时使用普通文件链接。

## English

Use standalone tags with a relative `path` and optional `label`. `File` uses registered Pi Files viewers by extension, compact pictures and audio, or UTF-8 text. Use `view="source"` for raw text. `lines="12"` or `lines="12-26"` selects an inclusive, one-based source excerpt. Copy copies the excerpt; the native 1 MiB text limit applies to the whole file. `Directory` accepts `.` for the working folder. Expand folders on demand and click files to preview in place. Optional `depth` (1–8) limits navigation, not prefetch; 1 lists direct children only. The default guard is 64 levels. No hidden entries or symlink navigation in the tree.

On resizable views `height` sets initial pixels (1–4096); drag or use arrow keys, double-click to reset, click the title to collapse. Use **⋯** to open in the side pane. References use the reader's access to current files, not snapshots. Line numbers may drift after edits.
