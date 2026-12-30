# Changelog

All notable changes to this project will be documented in this file.
Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added — 2026-12-30 (dsh@westwellwestwell-name1)
- 博客 +6 篇长尾指南，均带 per-page metadata（title+description）与 FAQPage JSON-LD：
  `src/app/blog/{compress-image-to-200kb,social-media-image-sizes,passport-photo-size-requirements,remove-background-without-photoshop,png-vs-jpg-vs-webp,ecommerce-product-photo-sizes}/page.tsx`
- 电商尺寸指南含本地四步工作流：去背景 → 转 JPG 合成白底 → 裁方图 → 按平台尺寸压缩
- 证件照规格文章引用 `src/lib/idPhoto.ts` 真实规格（7 种证件 × 4 种底色），无编造

### Fixed — 2026-12-30 (dsh@westwellwestwell-name1)
- sitemap 此前完全缺失博客 URL：已补 `/blog` 索引 + 全部 15 篇博客（现 26 个 URL）
- 博客列表页漏列 enlarge-image、image-to-text-ocr 两篇旧文：已补入

### 运维 — 2026-12-30 (dsh@westwellwestwell-name1)
- Cloudflare：大陆全站屏蔽（9069bb80）、未知名主机/探测路径拦截（83f802b4/ad337bf3）、静态资源缓存（34ed318e）、HTML 30min 边缘缓存（Crawler Hints 对文章页生效）
- AdSense 被拒（Low value content）：整改路径与复审决策日（2027-02-27）见 项目总结.md
- 周更节奏制度化：候选关键词清单已入 项目总结.md，每周一提醒执行
