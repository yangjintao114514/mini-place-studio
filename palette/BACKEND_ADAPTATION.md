# Mini-Place 后端 256 色色盘与内置 AutoBOT 适配说明 (`/opt/mini-place`)

本包包含可直接部署到 Cloudflare Pages 的新版前端 `pages-dist/`（已内置完整汉化版 **WPlace AutoBOT** + **256 色分类人体工学调色坞**，已剔除所有无用的点数/购买/多账号等无关机制，完全贴合现有 1 秒冷却机制）以及后端 256 色升级配置 `palette-256.json`。

## 后端 `/opt/mini-place` 需要做的适配（仅 2 处极简改动，零协议破坏！）

### 1. 将调色板无损扩充为 256 色 (`palette-256.json`)
- **老画布 100% 无损兼容**：`palette-256.json` 的前 64 个颜色（索引 `0..63`）与当前线上的 64 色**顺序和色值 100% 完全一致**！因此服务器现有的 `canvas.bin` **不需要清空或重映射**，群友已经画好的所有图案颜色分毫不差。
- **索引 `64..255` 新增 192 色**：补齐了冷暖灰阶、线稿深色、二次元/人物肤色与发色渐变、樱粉/酒红、珊瑚/赤陶、琥珀/金属金、抹茶/森林绿、薄荷/孔雀青、天蓝/普鲁士蓝、紫罗兰/洋红、大地/木材/金属色，共计 **256 色**。
- **零额外内存与流量开销**：现有画布内存 `Uint8Array(width * height)`（每格 1 字节正好表示 `0..255`）以及 WebSocket 广播的 5 字节二进制帧 `[uint16 x, uint16 y, uint8 color]` 天然支持 `0..255`，协议无需任何变动！
- **修改方式**：
  1. 将 `palette-256.json` 放到服务器 `/opt/mini-place/palette-256.json`，在后端代码中替换原 `PALETTE` 常量：
     ```js
     const PALETTE = require('./palette-256.json'); // 共 256 色，0..63 与原版一致
     ```
  2. 检查 `WS /ws` 的 `place` 消息校验逻辑，确保颜色索引上限使用的是动态长度 `color >= 0 && color < PALETTE.length`（即允许 `0..255`，不要写死 `< 64`）。
  3. 重启 `mini-place` 服务后，确保 `/api/config` 返回新的 256 色 `palette` 数组，并刷新一次 `/api/canvas` 内存缓存（如有缓存）。

### 2. 单 IP 防刷突发上限微调（配合内置 AutoBOT 1 秒冷却连续作画）
- 保持现有的 **按客户端 `token` 1 秒冷却（`cooldown = 1`）** 不变。
- 内置的 AutoBOT 严格遵守服务端 1 秒冷却（每秒最多发送 1 次 `{ "type": "place", ... }`）。但考虑到可能有 3~5 位同校园网 / 同梯子 IP 的群友同时开着自动画图（每人 60 次/分钟），建议将后端单 IP 每分钟上限从 `120` 适当放宽到 `360`~`600` 次/分钟（每个独立 `token` 依然严格受 1 秒冷却限制），避免同 IP 群友互相卡限流。

---

## 前端 `pages-dist/` 部署说明（Cloudflare Pages：`your-mini-place.pages.dev`）

- `pages-dist/index.html` 顶部已保留当前线上后端地址：
  `const API_BASE = "https://your-backend.example.com";`
  （若 `cloudflared-quick` 未重启则无需改动，直接上传部署整个 `pages-dist/` 文件夹即可）。
- **务必连同 `pages-dist/autobot/` 整个子文件夹一起上传部署到 Cloudflare Pages**（内含完整汉化的 Auto-Image 自动画图、图像处理与抖动编辑器、Blue Marble 蓝珠参考层、Art-Extractor 框选抠图、Auto-Repair 自动守护修复及 6 套主题样式）。
