# Mini Place Studio

一个轻量化、高颜值的多人实时协作像素画布全栈项目（`1000×1000` · `256` 色 · WebSocket 二进制同步），内置人体工学分类色盘、实时小地图、移动端单手抽屉交互以及零扩展开箱即用的网页内置 **AutoBOT** 像素绘图辅助工具箱。

A lightweight, full-stack collaborative pixel-art canvas (`1000×1000`, `256` curated colors, binary WebSocket sync) featuring an ergonomic categorized palette dock, interactive minimap, high-contrast vector reticles, mobile-first bottom sheet UI, and a built-in browser-native AutoBOT pixel toolkit.

---

## ✨ 核心特性 (Features)

- **🎨 256 色零重复专业像素画色盘 (`palette/`)**
  - 前 64 色兼容经典基础色板，后 192 色精选扩充 10 大像素画色系（黑白灰、肤发、红粉、橙褐、明黄、翠绿、青碧、蔚蓝、紫罗兰、大地金属），单字节 `Uint8Array` 原生无损存储。
  - 内置最近使用色（数字键 `1–9, 0` 秒切）、当前画布热色排行、色名/`#HEX`/序号跨分类实时检索、以及基于 **CIELAB** 感知色彩空间的任意颜色最近色自动匹配。
- **🖥️ 桌面端 & 移动端深度优化 (`frontend/`)**
  - **高反差双描边矢量准星 + 实时悬停高亮框**：在纯白 (`#FFFFFF`) 或纯黑 (`#000000`) 画布上同样清晰可见。
  - **实时交互式小地图 (`M` 键)**：支持直接点击或拖拽小地图瞬移视角；支持像素网格线 (`G`)、一键适应全图 (`F`)、吸管 (`E` / 右键) 以及确认落笔 / 即点连画 (`Q` / `Shift` 拖拽) 双模式。
  - **移动端单手拇指抽屉**：完整适配 `100dvh` 与安全区、双指缩放防误触保护、`34×34px` 触控色块与可展开 256 色抽屉。
- **🤖 网页内置 AutoBOT 像素工具箱 (`frontend/autobot/` & `extension/`)**
  - 右侧工具轨一键呼出（零插件依赖，同时提供可选 Manifest V3 浏览器扩展版本）。
  - 支持图片上传、智能缩放/抖动/256 色量化、逐像素编辑器、Blue Marble 3×3 子像素参考层、WASD 位置微调、辅助临摹自动取色、画作区域提取（Art-Extractor）与自动修复守护（Auto-Repair）。
  - 采用服务端 5 字节广播帧确认与冷却自适应流式落笔，避免网络抖动漏点。
- **⚡ 极简高性能 Node.js 后端 (`server/`)**
  - 单文件 `server.js` + `ws`，1 MB 内存级画布状态，`gzip` / `brotli` 压缩缓存，5 字节大端二进制实时像素广播 `[uint16 x, uint16 y, uint8 color]`，增量 `history.jsonl` 与定时原子持久化。

---

## 📁 目录结构 (Project Structure)

```text
mini-place-studio/
├── frontend/                   # 静态前端（可直接部署至 Cloudflare Pages / Vercel / Nginx）
│   ├── index.html              # 主画布应用（256 色盘 + 小地图 + 移动端适配）
│   └── autobot/                # 内置中文版 AutoBOT 脚本、桥接层与 6 套主题
├── server/                     # 轻量 Node.js + WebSocket 后端
│   ├── server.js               # HTTP API (/api/config, /api/canvas, /api/pixel, /health) & /ws
│   ├── package.json
│   └── mini-place.service.example
├── extension/                  # 可选的 Chrome / Edge Manifest V3 独立扩展版本
└── palette/                    # 256 色定义 JSON 与后端适配说明
    ├── palette-256.json
    ├── palette-256-meta.json
    └── BACKEND_ADAPTATION.md
```

---

## 🚀 快速开始 (Quick Start)

### 1. 启动后端 (`server/`)

```bash
cd server
npm install
# 可通过环境变量自定义端口、冷却秒数与每分钟单 IP 上限
PORT=8787 COOLDOWN_SEC=1 IP_LIMIT_PER_MIN=480 node server.js
```

后端默认监听 `http://127.0.0.1:8787`，提供以下接口：
- `GET /health` — 在线人数与画布尺寸健康检查
- `GET /api/config` — 画布尺寸、冷却时间与 256 色调色板
- `GET /api/canvas` — `Uint8Array` 原始画布二进制数据（支持 `br`/`gzip` + `ETag`）
- `GET /api/pixel?x=500&y=500` — 查询指定像素最后绘制作者与时间
- `WS /ws?token=<uuid>&nick=<name>` — 实时落笔与 5 字节二进制广播

### 2. 启动前端 (`frontend/`)

1. 打开 `frontend/index.html`，将 `API_BASE` 改为你的后端地址（本地开发默认 `http://127.0.0.1:8787`）：
   ```js
   const API_BASE = window.MINI_PLACE_API_BASE || "http://127.0.0.1:8787";
   ```
2. 使用任意静态服务器预览，或直接将 `frontend/` 部署到 Cloudflare Pages / Netlify / Vercel：
   ```bash
   npx serve frontend
   ```

---

## ⌨️ 常用快捷键

| 快捷键 | 功能 |
| :--- | :--- |
| `Space` / `Enter` | 确认放置当前选中像素 |
| `Shift + 左键拖动` | 连续拖拽绘制 |
| `鼠标右键` / `E` | 吸管吸取画布像素色号 |
| `Q` | 切换「确认模式 / 即点连画」 |
| `1 ~ 9, 0` | 秒切最近使用的 10 个颜色 |
| `WASD` / `方向键` | 逐格微调选中像素坐标 |
| `G` / `M` / `F` | 开关像素网格 / 小地图 / 适应全图 |
| `?` | 打开快捷键面板 |

---

## 📄 License

[MIT License](./LICENSE)
