# html2img - Claude Code Skill

将 HTML 文件渲染为高清 PNG 图片。基于 Puppeteer 无头浏览器截图，支持自定义分辨率、缩放倍数和截图区域。

## 功能

- 自动检测系统 Chromium 内核浏览器（Chrome / Edge / Chromium）
- 支持 1x / 2x / 3x 缩放倍数（默认 2x 高清）
- 支持截取整个页面或指定 CSS 选择器的元素
- 支持自定义输出路径和视口尺寸
- 输出文件自动递增后缀，不覆盖已有文件

## 安装

将本目录复制到 `~/.claude/skills/html2img/`，然后安装依赖：

```bash
cd ~/.claude/skills/html2img
npm install
```

> 仅安装 `puppeteer-core`（不下载浏览器，`node_modules` 约 51MB）。需要系统已安装 Chrome、Edge 或 Chromium。

## 使用

在 Claude Code 中说：

- "把 HTML 导出成图片"
- "把这个网页截图"
- "html2img"

或手动调用脚本：

```bash
node ~/.claude/skills/html2img/scripts/render.mjs input.html output.png
```

### 参数

```
node render.mjs <htmlPath> <outPath> [selector] [scale] [vpWidth] [vpHeight] [browserPath]
```

| 参数 | 说明 | 默认值 |
|------|------|--------|
| htmlPath | HTML 文件路径（必需） | - |
| outPath | 输出图片路径（必需） | - |
| selector | CSS 选择器 | body |
| scale | 缩放倍数 | 2 |
| vpWidth | 视口宽度 | 1280 |
| vpHeight | 视口高度 | 800 |
| browserPath | 浏览器路径（省略则自动检测） | auto |

## License

MIT
