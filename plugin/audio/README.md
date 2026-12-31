# Markdown+ · 音频

独立段落写 `<File path="outputs/voice.wav" />`，点击播放。可以用 `<File path="outputs/voice.wav" label="门开了 · 角色配音" />` 为标题添加一个可选的副标题。播放、暂停和拖动在卡片上，其他操作在最右侧的 ••• 菜单。只想打开文件则写 `[原件](outputs/voice.wav)`。文件相对于当前对话的工作目录，按阅读者的 Files 权限读取，指向当前文件，不是副本。不支持外部地址、绝对路径或上级目录。格式能否播放取决于浏览器。

旧回答中的 `AudioPlayer` 和音频图片语法仍可播放。

## English

Put `<File path="outputs/voice.wav" />` on its own, or use `<File path="outputs/voice.wav" label="Doorway · Voice take" />` for a subtitle. Play, pause and seek directly. Find other actions in the **•••** menu. Use `[Open](outputs/voice.wav)` to open the original instead.

The reference is relative to the conversation's working folder and uses the current reader's Files access. It points to the live file. No external URLs, absolute paths or parent traversal. Codec support depends on the browser. Historical `AudioPlayer` blocks and image-style audio remain readable.
