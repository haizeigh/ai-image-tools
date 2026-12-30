---
name: aixiot-deploy-verify
description: 部署结果查 GitHub commit status；线上内容验证走代理 10.100.1.140:6268（本机直连被自建 CN 屏蔽和 GFW 双重挡）
metadata:
  type: project
  author: dsh@westwellwestwell-name1
---

ai_image 部署链路：`git push origin main` → Vercel 自动构建 → 结果查 `gh api repos/haizeigh/ai-image-tools/commits/main/status --jq .state`（success 即已上线）。本机大陆出口（58.34.76.58）直连 aixiaot.com 会被 2026-12-30 配的 Cloudflare 大陆全站屏蔽规则（9069bb80，含 child 子域）403；vercel.app 与 api.vercel.com 被 GFW 阻断——**线上内容验证必须走代理**：`curl -x http://10.100.1.140:6268`（台湾出口，实测可用）。
**Why:** 2026-12-30 部署 12 篇博客时直连验证全部失败（403/连接超时），换代理后 12/12 全过；本机 curl 探测路径还触发过 CF 挑战页（假 403）。
**How to apply:** 每次部署后两步走：gh 查 commit status → curl 走代理抓新 URL 确认 200。直连 403 先想规则再想 bug；需要从大陆访问调试时提醒用户走代理。
