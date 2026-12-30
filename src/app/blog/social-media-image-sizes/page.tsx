import type { Metadata } from 'next'
import BlogLayout from '../BlogLayout'

export const metadata: Metadata = {
  title: 'Social Media Image Sizes in 2027: Complete Guide (+ Free Resizer)',
  description: 'Every image size you need for Instagram, X/Twitter, LinkedIn, YouTube and Facebook in 2027 — plus a free browser resizer with one-click presets that never uploads your photos.',
}

const faqs = [
  { q: 'What happens if I upload the wrong size?', a: 'The platform crops or letterboxes your image automatically — usually in the ugliest possible way. Headers get their edges chopped, avatars zoom in on foreheads. Uploading the exact recommended size is the only way to control what people see.' },
  { q: 'Does Instagram reduce image quality?', a: 'Yes, Instagram recompresses every upload. Feeding it a correctly-sized, cleanly compressed image (1080px wide, quality ~80%) minimizes the damage. Huge 4000px originals get downscaled with more visible artifacts.' },
  { q: 'Is 1080×1350 (4:5) really better than square on Instagram?', a: 'For feed posts, yes for reach: 4:5 occupies more screen area while scrolling. Keep a square crop of the same shot for grid consistency if your profile aesthetic matters.' },
  { q: 'Do I need to keep up with size changes every year?', a: 'The sizes in this guide have been stable for a couple of years, and the tool\u2019s presets get updated when platforms change. Bookmark the resizer instead of memorizing numbers.' },
]

export default function SocialMediaImageSizesGuide() {
  return (
    <BlogLayout title="Social Media Image Sizes in 2027: The Complete Guide (+ Free Resizer)" prev="/blog/compress-image-to-200kb" next="/blog/passport-photo-size-requirements">
      <h1>Social Media Image Sizes in 2027: The Complete Guide (+ Free Resizer)</h1>
      <p className="text-zinc-500 text-sm">Published: December 30, 2026 · 6 min read</p>
      <p>Every platform crops your images differently, and a photo that looks perfect on Instagram can get its edges amputated as a LinkedIn banner. I keep this cheat sheet pinned for my own work — and our <a href="/tools/resize" className="text-blue-600">Image Resizer</a> has one-click presets for every size below, so you never have to memorize them.</p>

      <h2>Instagram</h2>
      <ul>
        <li><strong>Feed square:</strong> 1080 × 1080 px (1:1)</li>
        <li><strong>Feed portrait (best reach):</strong> 1080 × 1350 px (4:5) — takes up more screen while scrolling</li>
        <li><strong>Story / Reel cover:</strong> 1080 × 1920 px (9:16)</li>
        <li><strong>Profile picture:</strong> 320 × 320 px (upload larger, it displays small)</li>
      </ul>
      <p>My habit: shoot/crop once at 4:5 for the feed, keep the same image in 9:16 for stories. The <a href="/tools/crop" className="text-blue-600">crop tool</a> handles the aspect change, the resizer handles the pixels.</p>

      <h2>X / Twitter</h2>
      <ul>
        <li><strong>Header (banner):</strong> 1500 × 500 px</li>
        <li><strong>Timeline image:</strong> 1200 × 675 px (16:9)</li>
        <li><strong>Profile picture:</strong> 400 × 400 px (displays as a circle — keep the subject centered)</li>
      </ul>
      <p>Headers are the classic heartbreak: the top and bottom get cropped on mobile. Leave 60px of safe margin top and bottom, or test your upload on your phone before committing.</p>

      <h2>LinkedIn</h2>
      <ul>
        <li><strong>Profile picture:</strong> 400 × 400 px</li>
        <li><strong>Banner:</strong> 1584 × 396 px</li>
        <li><strong>Post image:</strong> 1200 × 627 px (1.91:1)</li>
        <li><strong>Company logo:</strong> 300 × 300 px</li>
      </ul>
      <p>LinkedIn is the most forgiving feed in terms of aspect ratio, but a clean 1200 × 627 gets consistent previews when your post is shared.</p>

      <h2>YouTube</h2>
      <ul>
        <li><strong>Thumbnail:</strong> 1280 × 720 px (16:9) — the single highest-leverage image on the platform</li>
        <li><strong>Channel banner:</strong> 2048 × 1152 px (safe area is the center 1235 × 338 — different devices crop very differently)</li>
        <li><strong>Profile picture:</strong> 800 × 800 px</li>
      </ul>

      <h2>Facebook</h2>
      <ul>
        <li><strong>Cover:</strong> 820 × 312 px desktop (164 × 66 on mobile — design for the smaller crop)</li>
        <li><strong>Shared post image:</strong> 1200 × 630 px</li>
        <li><strong>Profile picture:</strong> 170 × 170 px</li>
      </ul>

      <h2>Step-by-Step: Resize Without Losing Quality</h2>
      <h3>Step 1: Start from the largest clean version</h3>
      <p>Always resize <em>down</em>, never up. If your source is smaller than the target, resizing up adds blur — re-shoot or use the <a href="/tools/upscale" className="text-blue-600">AI upscaler</a> instead.</p>
      <h3>Step 2: Crop to the aspect ratio first, resize second</h3>
      <p>Cropping changes composition, resizing changes pixels. Do the <a href="/tools/crop" className="text-blue-600">crop</a> first so you decide what gets cut, then let the resizer hit the exact dimensions.</p>
      <h3>Step 3: Use the presets</h3>
      <p>Open the <a href="/tools/resize" className="text-blue-600">Image Resizer</a> and pick the platform preset — Instagram, Twitter, YouTube, LinkedIn and Facebook are all built in (plus a 4K option). The tool runs locally, so client work and personal photos never get uploaded anywhere.</p>
      <h3>Step 4: Compress before upload</h3>
      <p>Platforms recompress everything, but starting with a lean file keeps artifacts invisible. A quick pass through the <a href="/tools/compress" className="text-blue-600">compressor</a> at 80% quality shaves 50–70% off the size with no visible loss — details in <a href="/blog/compress-image" className="text-blue-600">my web-compression guide</a>.</p>

      <h2>My 30-Second Checklist Before Any Upload</h2>
      <ul>
        <li>Correct aspect ratio for the slot (crop, don't squish)</li>
        <li>Exact pixel dimensions from the presets (resize, don't let the platform guess)</li>
        <li>Subject centered — assume a circle or edge crop is coming</li>
        <li>Compressed once, ~80% quality</li>
        <li>Checked on a phone, not just a desktop monitor</li>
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
        <p>Skip the memorizing: open the <a href="/tools/resize" className="text-blue-600 font-medium">Image Resizer</a> and click the platform preset. Free, local, no watermark.</p>
      </div>
    </BlogLayout>
  )
}
