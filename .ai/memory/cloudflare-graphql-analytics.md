---
name: cloudflare-graphql-analytics
description: Zone Analytics REST API 已下线；流量查询走 GraphQL，count 已含采样还原、勿乘 sampleInterval
metadata:
  type: project
  author: dsh@westwellwestwell-name1
---

Cloudflare Zone Analytics REST 端点（/zones/{id}/analytics/dashboard）已下线（错误码 1015），查流量必须用 GraphQL API。`httpRequestsAdaptiveGroups` 的 `count` 已是采样还原后的请求数——不要再乘 sampleInterval（2026-12-30 实测单日 Σcount=4732 ≈ 1d 数据集 4760）。cf CLI 的 OAuth token 有效期仅 1 小时，直接 curl API 前先跑 `cf auth whoami` 触发自动刷新。GraphQL 维度坑：用 `clientRequestHTTPHost`（不是 hostname）、`userAgentBrowser`（没有 clientRequestUserAgent）、botScore 免费计划拿不到。
**Why:** 2026-12-30 做流量基线分析时连踩三坑：dashboard 端点 404、sampleInterval 乘法把月请求虚增 23 倍、token 过期静默 401。
**How to apply:** 需要流量/hostname/UA 拆解时直接写 GraphQL 查询（zone ID 72eb6d7a86b763b95291188b55745e55）；旧脚本若用 dashboard 端点或乘 sampleInterval 一律要改。
