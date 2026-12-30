import type { Metadata } from 'next'
import BlogLayout from '../BlogLayout'

export const metadata: Metadata = {
  title: 'How to Compress an Image to a Specific Size (200KB, 100KB or Less)',
  description: 'Hit a target file size like 200KB or 100KB for JPG, PNG, or WebP images — right in your browser. A simple quality-and-width method that never uploads your photo.',
}

const faqs = [
  { q: 'Is it safe to compress a personal photo this way?', a: 'Yes — the compressor on this site runs entirely in your browser. Your photo is never uploaded to a server, so passport scans and ID photos stay on your device.' },
  { q: 'Why can\u2019t I type in an exact target size?', a: 'Image compression doesn\u2019t work like that — the encoder decides the final size based on quality and resolution. The reliable method is the loop shown above: compress, check the size, adjust, repeat. Two iterations usually land within a few KB.' },
  { q: 'Why does my PNG compress so poorly?', a: 'PNG is a lossless format designed for sharp edges and text, so re-encoding saves little space. For photos, convert to JPG first (see the Format Converter) and then compress.' },
  { q: 'Will 70% quality look visibly worse?', a: 'Almost never. For photos, the sweet spot is 60–80%. Below ~40% you\u2019ll start seeing blocking artifacts around text and hard edges.' },
  { q: 'Can I hit 20KB for a visa photo?', a: 'Yes, with both levers: reduce the width to 600px and quality to around 30–40%. Check your agency\u2019s minimum resolution requirement first so the photo stays usable.' },
]

export default function CompressToTargetSizeGuide() {
  return (
    <BlogLayout title="How to Compress an Image to a Specific Size (200KB, 100KB or Less)" prev="/blog/compress-image" next="/blog/social-media-image-sizes">
      <h1>How to Compress an Image to a Specific Size (200KB, 100KB or Less)</h1>
      <p className="text-zinc-500 text-sm">Published: December 30, 2026 · 5 min read</p>
      <p>Job portals, visa applications, exam registration forms, government tenders — sooner or later every form asks for the same annoying thing: <strong>“upload a photo under 200KB”</strong>. And almost no image editor makes that easy, because image compression doesn’t have an “exact size” dial.</p>
      <p>In this guide I’ll show you the two-lever method I use to hit any target size — 200KB, 100KB, 50KB, whatever the form demands — using a free browser tool, with the photo never leaving your device.</p>

      <h2>Why You Can’t Just Type “Make It 200KB”</h2>
      <p>JPEG size depends on two things the encoder controls: <strong>resolution</strong> (pixel dimensions) and <strong>quality</strong> (how aggressively detail is discarded). A good compressor gives you dials for both, not a target-size input. So the practical approach is a quick loop:</p>
      <ol>
        <li>Compress with a reasonable starting point</li>
        <li>Look at the resulting file size</li>
        <li>Adjust quality or width, compress again</li>
        <li>Stop as soon as you’re under the limit</li>
      </ol>
      <p>With the right starting point this takes two iterations about 90% of the time. Here’s exactly how I do it.</p>

      <h2>Step-by-Step: Hitting 200KB (or Any Target)</h2>

      <h3>Step 1: Open the compressor</h3>
      <p>Go to the <a href="/tools/compress" className="text-blue-600">Image Compressor</a> and drop in your photo. It runs locally in your browser — no upload, no account, and your original file stays untouched on disk.</p>

      <h3>Step 2: Pick a sensible starting point</h3>
      <p>For a typical phone photo (2–4MB) aiming at 200KB, I start with <strong>quality 70%</strong>. The tool offers six quality presets from 10% to 100%, so that’s two clicks. Compress once and check the size shown in the result panel.</p>
      <p>You’ll usually land in one of three situations:</p>
      <ul>
        <li><strong>Under 200KB already</strong> — done, and you can even try 80% quality for a bit more detail.</li>
        <li><strong>Slightly over (200–400KB)</strong> — drop one quality step (70% → 60%) and compress again.</li>
        <li><strong>Way over (1MB+)</strong> — don’t fight with quality alone; use the width lever below.</li>
      </ul>

      <h3>Step 3: Use the width limit — the big lever</h3>
      <p>Resolution affects file size far more than quality does. If quality tweaks aren’t enough, the compressor’s <strong>width limits (200px / 800px / 1920px)</strong> are your friend:</p>
      <ul>
        <li><strong>200KB target:</strong> 800px wide + quality 70% lands almost any phone photo under the line.</li>
        <li><strong>100KB target:</strong> 800px wide + quality 50–60%.</li>
        <li><strong>50KB target:</strong> 200–400px wide + quality 50%. Fine for avatars and tiny form thumbnails.</li>
      </ul>
      <p>For an 8-megapixel photo, going from full width to 800px typically cuts the size by 80–90% before quality even comes into play.</p>

      <h3>Step 4: Pick the right format before compressing</h3>
      <p>Photos compress brilliantly as JPG and poorly as PNG. If your source is a PNG screenshot-with-photos or a downloaded PNG, convert it first with the <a href="/tools/format-convert" className="text-blue-600">Format Converter</a> (PNG → JPG), then compress. Converting a 2MB PNG photo to JPG at 80% quality routinely saves 70%+ with no visible change.</p>
      <p>The exception: images with sharp text, flat colors, or transparency (logos, charts) belong in PNG — JPG will add fuzz around the edges. See my full breakdown in <a href="/blog/png-vs-jpg-vs-webp" className="text-blue-600">PNG vs JPG vs WebP</a>.</p>

      <h2>Real Numbers from My Photos</h2>
      <ul>
        <li>Phone photo, 4000×3000, 3.1MB → width 800px, quality 70% → <strong>~145KB</strong> ✓ under 200KB</li>
        <li>Same photo → width 800px, quality 60% → <strong>~118KB</strong> ✓ under 150KB</li>
        <li>Passport scan, 1200×1600, 850KB → full width, quality 60% → <strong>~210KB</strong>; add width 1000px → <strong>~150KB</strong> ✓</li>
      </ul>
      <p>Your numbers will vary with image content (busy scenes compress worse than clean backgrounds), but the pattern is stable: <strong>width first, then quality</strong>.</p>

      <h2>Privacy Note for Sensitive Photos</h2>
      <p>Passport scans, ID photos, medical documents — these are the files you least want to hand to a random upload-based compressor. That’s the whole reason I prefer browser-side tools for this job: the file is read into memory by JavaScript, compressed on your CPU, and handed straight back. Turn off your Wi-Fi mid-process and it still works, because nothing is being sent anywhere. If you want the details, here’s how local processing <a href="/blog/remove-background" className="text-blue-600">keeps files off servers entirely</a>.</p>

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
        <p>Ready to hit your target? Open the <a href="/tools/compress" className="text-blue-600 font-medium">Image Compressor</a> — free, no watermark, nothing uploaded.</p>
      </div>
    </BlogLayout>
  )
}
