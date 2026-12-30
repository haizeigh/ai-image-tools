import type { Metadata } from 'next'
import BlogLayout from '../BlogLayout'

export const metadata: Metadata = {
  title: 'Best Image Sizes for E-commerce Product Photos (Amazon, Shopify, eBay)',
  description: 'Marketplace image requirements explained — Amazon 2000×2000, Shopify 2048, eBay 1600+ — plus a local, upload-free workflow: remove background, composite white, resize, compress.',
}

const faqs = [
  { q: 'Why do marketplaces want such large images?', a: 'Zoom. Amazon enables the hover-zoom feature only when the longest side is at least 1000px (2000px recommended), and buyers convert better when they can inspect detail. Large masters also survive future re-crops without re-shooting.' },
  { q: 'Does the main image really need a pure white background?', a: 'Amazon requires it for the main image; Shopify and eBay strongly prefer it. AI background removal followed by a JPG conversion gives a clean, uniform white without a studio \u2014 the composite step in the workflow above.' },
  { q: 'Should I upload PNG or JPG for product photos?', a: 'JPG for the marketplace uploads \u2014 photos in PNG weigh 5\u201310\u00d7 more with zero visual benefit here. Keep a PNG master only if you need transparency for other designs; the format rules are in my PNG vs JPG vs WebP guide.' },
  { q: 'What about lifestyle shots that aren\u2019t square?', a: 'Only the main image must be square/white-background. Secondary images can be lifestyle, 4:5 or 1:1 \u2014 resize to the platform\u2019s recommended pixel width with the custom-size option.' },
  { q: 'Will compression hurt my product detail?', a: 'At 80\u201390% quality, visually no. Product photos have clean backgrounds that compress extremely well \u2014 a 2048px Shopify image typically lands at 300\u2013600KB with no visible loss. Avoid going below ~70% on product detail shots.' },
]

export default function EcommercePhotoSizesGuide() {
  return (
    <BlogLayout title="Best Image Sizes for E-commerce Product Photos (Amazon, Shopify, eBay)" prev="/blog/social-media-image-sizes" next="/blog/passport-photo-size-requirements">
      <h1>Best Image Sizes for E-commerce Product Photos (Amazon, Shopify, eBay)</h1>
      <p className="text-zinc-500 text-sm">Published: December 30, 2026 · 6 min read</p>
      <p>Product photos get rejected, un-zoomed, or quietly downgraded for two reasons: wrong dimensions and dirty backgrounds. Marketplaces are pickier than social media — Amazon won’t even enable zoom unless your image is big enough. Here’s the size sheet I keep for store work, and the fully local workflow I use to prep shots without uploading client products anywhere.</p>

      <h2>The Marketplace Size Sheet</h2>
      <p>Requirements change occasionally, so treat these as current best practice and double-check each platform’s help doc before a big upload:</p>
      <ul>
        <li><strong>Amazon:</strong> main image 2000 × 2000 px (square, pure white background, product fills ~85% of frame; zoom activates at ≥1000px on the longest side)</li>
        <li><strong>Shopify:</strong> 2048 × 2048 px square is the safe master; product shots at 1024px+ square look crisp on all themes</li>
        <li><strong>eBay:</strong> 1600 × 1600 px or larger on the longest side (enables the zoom/enlarge feature)</li>
        <li><strong>Etsy:</strong> at least 2000 px wide (thumbnails crop to 4:3, 1:1 and 16:9 — keep the subject centered)</li>
        <li><strong>Generic rule:</strong> square master ≥1600px, white background for the main shot, JPG under the platform’s file cap (Amazon 10MB, eBay 7MB)</li>
      </ul>

      <h2>My Local Workflow (No Uploads, ~2 Minutes per Photo)</h2>

      <h3>Step 1: Clean the background</h3>
      <p>Run the shot through the <a href="/tools/remove-bg" className="text-blue-600">AI background remover</a>. It runs in the browser via a local model — important for client products under NDA or unreleased items. You get a transparent PNG cutout.</p>

      <h3>Step 2: Composite onto pure white</h3>
      <p>Marketplace main images need a <em>uniform</em> white background, not transparency. Convert the cutout to JPG with the <a href="/tools/format-convert" className="text-blue-600">Format Converter</a> — JPG has no alpha channel, so the transparent area becomes clean white automatically. (For brand-colored composites, do the composite in any editor, then continue.)</p>

      <h3>Step 3: Crop square, then resize to spec</h3>
      <p>Crop to 1:1 with the subject centered (the <a href="/tools/crop" className="text-blue-600">crop tool</a>), then set the exact marketplace dimension in the <a href="/tools/resize" className="text-blue-600">Image Resizer</a> — 2000px for Amazon, 2048px for Shopify, 1600px+ for eBay. There are no e-commerce presets in the tool; I just type the number. Always resize <em>down</em> from a larger original — upscaling a small photo adds mush, not detail.</p>

      <h3>Step 4: Compress under the cap</h3>
      <p>A 2048px JPG at 85% quality typically lands between 300–600KB — comfortably under every marketplace cap and fast for buyers on mobile data. If a form demands a specific size, my <a href="/blog/compress-image-to-200kb" className="text-blue-600">target-size method</a> (width first, then quality) hits exact numbers.</p>

      <h2>Quality Rules That Prevent Rejections</h2>
      <ul>
        <li><strong>Product fills 85% of the frame</strong> in the main image — Amazon’s most common auto-rejection</li>
        <li><strong>No props, no text, no logos, no watermarks</strong> on the main image (accessories sold separately go in secondary shots)</li>
        <li><strong>Consistent scale across your catalog</strong> — shoot everything at the same distance/height so listings look uniform in search grids</li>
        <li><strong>Sharp at 100% zoom</strong> — check the final file at full size before uploading; marketplace zoom is where detail sells</li>
        <li><strong>JPG, sRGB, 80–90% quality</strong> — the boring, correct default</li>
      </ul>

      <h2>FAQ</h2>
      {faqs.map((f, i) => (
        <div key={i}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }) }}
      />

      <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-900 my-8">
        <p>Prep your next product shot locally: start with the <a href="/tools/remove-bg" className="text-blue-600 font-medium">Background Remover</a> and follow the four steps above — free, no watermark, nothing uploaded.</p>
      </div>
    </BlogLayout>
  )
}
