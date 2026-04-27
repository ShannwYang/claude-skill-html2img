---
name: html2img
description: >
  将 HTML 文件渲染为高清 PNG 图片。支持自定义分辨率、缩放倍数和截图区域。
  自动检测系统浏览器（Chrome / Edge / Chromium），使用 Puppeteer 进行无头渲染。
  使用场景：当用户需要把 HTML 页面、海报、网页截图导出为图片时。
  关键词：html to image、html2img、screenshot、海报导出、网页截图、render html、导出图片
allowed-tools:
  - Read
  - Write
  - Edit
  - Bash
  - Glob
  - AskUserQuestion
---

# HTML to Image Skill

将 HTML 文件渲染为高清 PNG 图片，基于 Puppeteer 无头浏览器截图。依赖已内置于 skill 目录，无需在项目中安装任何东西。

## 功能

- 自动检测系统 Chromium 内核浏览器（Chrome / Edge / Chromium）
- 支持 1x / 2x / 3x 缩放倍数（默认 2x 高清）
- 支持截取整个页面或指定 CSS 选择器的元素
- 支持自定义输出路径和视口尺寸
- 输出文件自动递增后缀，不覆盖已有文件

## 触发条件

当用户说以下类似的话时触发：
- "把 HTML 导出成图片"
- "把这个网页截图"
- "渲染这个 HTML 为图片"
- "html2img"
- "把海报导出为 PNG"

## 工作流程

### 1. 确认参数

向用户确认（或从上下文推断）：
- **HTML 文件路径**（必需）
- **输出路径**（默认：同目录下 `output/` 文件夹，文件名加 `-hd` 后缀）
- **缩放倍数**（默认：2x，可选 1x / 3x）
- **截图目标**（默认：`body` 或用户指定的 CSS 选择器）
- **视口尺寸**（默认：从 HTML 中检测，或 1280×800）

如果用户已经明确指定了参数，跳过确认直接执行。

### 2. 执行渲染

直接调用 skill 自带的渲染脚本，一条命令完成：

```bash
node ~/.claude/skills/html2img/scripts/render.mjs "<htmlPath>" "<outPath>" "<selector>" <scale> <vpWidth> <vpHeight> "<browserPath>"
```

参数说明：
- `htmlPath`：HTML 文件路径（必需）
- `outPath`：输出图片路径（必需）
- `selector`：CSS 选择器，默认 `body`
- `scale`：缩放倍数，默认 `2`
- `vpWidth` / `vpHeight`：视口尺寸，默认 `1280` / `800`
- `browserPath`：浏览器路径（可选，省略时自动检测）

脚本内置能力：
- 自动检测浏览器（Chrome → Edge → Chromium）
- 自动创建输出目录
- 自动递增文件名避免覆盖（`poster-hd.png` → `poster-hd-2.png`）

### 3. 报告结果

- 输出图片的路径、分辨率和文件大小
- 告知用户完成

## 自动检测视口

如果 HTML 中有固定尺寸的容器（如 `.poster { width: 1080px; height: 1440px }`），优先使用该尺寸作为视口。读取 HTML 文件内容，匹配 `width: Npx` 和 `height: Npx` 声明。

## 注意事项

- puppeteer-core 已内置于 skill 目录，不需要额外安装
- 需要系统已安装 Chrome、Edge 或 Chromium
- 如果 HTML 引用了本地资源（CSS、图片），确保路径正确
