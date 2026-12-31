# Markdown+ · 图片

在单独段落写 `![首页](outputs/home.png "移动端布局")`。标题和引号中的说明可以省略；`![](outputs/home.png)` 只显示图片。`[原件](outputs/home.png)` 只打开文件。留出空行，不在句子、表格、列表、代码中嵌入。

`<File path="outputs/home.png" />` 也使用此图片视图。仅当前工作目录的 PNG、JPEG、WebP、GIF、AVIF、BMP 和 ICO，解码取决于浏览器。路径中的空格可写成 %20。不代理外部网址，不嵌入 SVG。原件按当前阅读者的 Pi Files 权限读取。历史消息再次加载时显示当时的文件，不保证版本不变。

进入视口才请求，超过 16 MiB 需点按加载。点击原图进入全屏，使用滚轮、双击或缩放按钮查看，Esc 或返回退出。右上角 ••• 可复制当前画面为 PNG、下载所见版本、打开当前文件。复制取决于浏览器剪贴板权限。

## English

Put `![Sunset](outputs/lake.png "The last boat.")` on its own. Omit the title and caption with `![](outputs/lake.png)`, or use `[Open](outputs/lake.png)` for a link. Use blank lines, not lists, tables, code or inline images.

`<File path="outputs/home.png" />` uses the same picture view. PNG, JPEG, WebP, GIF, AVIF, BMP and ICO only, subject to browser support. Use %20 for spaces. No remote URLs or SVG. The reader's Files access applies; an old answer can show a new version of the file.

Images load in view; files over 16 MiB require a click. Click to zoom, Esc to exit. The **•••** menu can copy the displayed image as PNG, download the displayed bytes or open the current file. Clipboard access depends on the browser.

## Mermaid

使用标准 `mermaid` 围栏代码块。默认沿用 Pi 的布局与正文宽度。悬停或键盘聚焦时，右上角显示「⋯」（触屏常显）。宽图菜单中的 **Actual size** 按原始大小显示，可横向滚动；用 **Fit to width** 切回。点击图表全屏查看。按住 ⌘ 或 Ctrl 滚动可缩放，放大后拖动平移，Esc 或返回退出。「⋯」中可复制 Mermaid 源码、下载 SVG 或 PNG。仅对 Pi 成功渲染的图表生效，不支持任意 SVG 输入。

Use a normal fenced `mermaid` block. Hover or focus to reveal **⋯** in the top corner. Touch screens show it without hovering. For wide diagrams the menu offers **Actual size** and **Fit to width**. Click to inspect full screen, zoom with the buttons or ⌘/Ctrl + wheel, drag to pan and press Esc to close. **⋯** copies the Mermaid source or downloads a static SVG or PNG. No new tag or permission to embed SVG files.
