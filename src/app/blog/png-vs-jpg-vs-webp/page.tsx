import type { Metadata } from 'next'
import BlogLayout from '../BlogLayout'

export const metadata: Metadata = {
  title: 'PNG vs JPG vs WebP: Which Image Format Should You Use (and When)',
  description: 'A practical guide to choosing between PNG, JPG and WebP — quality, transparency, file size and browser support — plus a free browser converter to switch formats in seconds.',
}

const faqs = [
  { q: 'Is WebP always smaller than JPG?', a: 'For photographic content, WebP typically saves 25\u201335% over a same-quality JPG. For simple graphics the gap narrows, and some tools encode WebP poorly \u2014 always eyeball the result. Where universal compatibility matters (email, older systems, print shops), JPG remains the safe choice.' },
  { q: 'Can JPG have transparency?', a: 'No. Transparency requires PNG or WebP. If you need a logo floating over a background, convert from JPG isn\u2019t an option \u2014 start from a PNG source or remove the background first.' },
  { q: 'Does converting PNG to JPG ruin quality?', a: 'One conversion at 80\u201392% quality is visually indistinguishable for photos. What ruins images is repeated re-saving: each JPG save re-compresses. Keep a lossless master (PNG) and export JPG copies.' },
  { q: 'What about AVIF and HEIC?', a: 'AVIF compresses even better than WebP but tooling support is still uneven; HEIC is Apple\u2019s phone format that you\u2019ll usually want to convert to JPG before sharing anywhere. WebP is the pragmatic 2027 sweet spot.' },
  { q: 'How do I convert between formats without installing anything?', a: 'Use a browser-based converter \u2014 ours runs locally so the image never uploads. Pick the target format, set quality if it\u2019s a lossy format, download.' },
]

export default function PngVsJpgVsWebpGuide() {
  return (
    <BlogLayout title="PNG vs JPG vs WebP: Which Image Format Should You Use (and When)" prev="/blog/remove-background-without-photoshop" next="/blog/compress-image">
      <h1>PNG vs JPG vs WebP: Which Image Format Should You Use (and When)</h1>
      <p className="text-zinc-500 text-sm">Published: December 30, 2026 · 5 min read</p>
      <p>Picking the wrong image format is the silent quality-killer of the web: transparent logos saved as JPG get white boxes, photos saved as PNG weigh ten times what they should. The rules are actually simple once you understand what each format optimizes for. Here’s the version I wish someone had given me years ago.</p>

      <h2>The 30-Second Answer</h2>
      <ul>
        <li><strong>Photos → JPG</strong> (or WebP when supported). Millions of colors, smooth gradients — lossy compression is invisible at 80–90% quality.</li>
        <li><strong>Graphics, text, transparency → PNG.</strong> Logos, screenshots, charts, anything with sharp edges where fuzz is unforgivable.</li>
        <li><strong>Web delivery → WebP.</strong> Both worlds: lossy mode for photos, lossless mode for graphics, 25–35% smaller than JPG at equal quality.</li>
      </ul>

      <h2>PNG: Lossless and Transparent</h2>
      <p>PNG compresses without discarding a single pixel — every save is identical to the last. That’s why it’s the format for logos, UI screenshots, and anything you’ll edit repeatedly (re-saving a JPG ten times progressively mangles it; re-saving a PNG never does).</p>
      <p>Its superpower is the alpha channel: true transparency, including soft edges. Every background-removed image you export should be PNG.</p>
      <p>The cost: photos are enormous in PNG. A 2MB JPG portrait becomes 8–12MB as PNG, because lossless encoding has to preserve (and store) all that photographic noise exactly.</p>

      <h2>JPG: The Photo Workhorse</h2>
      <p>JPG throws away information your eye barely misses — that’s the “lossy” part — and in exchange delivers photos at fractions of the size. The quality slider is your control: 80–90% is the sweet spot where savings are massive and artifacts invisible; below ~50% you get blocking around faces and text.</p>
      <p>Two JPG facts that save headaches: it has <strong>no transparency</strong> (a “transparent” area becomes white or black), and it <strong>degrades on every re-save</strong>. Keep a PNG master, export JPG copies.</p>

      <h2>WebP: The Modern Default for the Web</h2>
      <p>WebP does both jobs — lossy mode beats JPG by 25–35% at the same visual quality, and lossless mode beats PNG for graphics. Every modern browser supports it, which makes it the right choice for websites, newsletters and app assets.</p>
      <p>The remaining friction is compatibility outside browsers: some older software, some print shops, some government upload forms still choke on it. My rule: <strong>WebP for anything served on the web, JPG/PNG masters for anything that might leave it.</strong></p>

      <h2>Converting Between Formats (Without Installing Anything)</h2>
      <p>When reality hands you the wrong format — a JPG you need transparent, a PNG photo you need ten times smaller — the <a href="/tools/format-convert" className="text-blue-600">Format Converter</a> switches between JPG, PNG and WebP right in the browser, with a quality control for the lossy targets. Nothing uploads, which matters when the image is a client file or an ID scan.</p>
      <p>Typical conversion workflows I run weekly:</p>
      <ul>
        <li><strong>PNG photo → JPG/WebP</strong> for the web: 70–90% size reduction, no visible change</li>
        <li><strong>WebP → JPG</strong> for a picky upload form: instant compatibility</li>
        <li><strong>Background-removed PNG → composited PNG</strong>: keep it lossless through every step — compress only at the very end, if at all (<a href="/blog/compress-image-to-200kb" className="text-blue-600">target-size method here</a>)</li>
      </ul>

      <h2>Decision Cheat Sheet</h2>
      <ul>
        <li>Website hero photo → WebP, JPG fallback</li>
        <li>E-mail attachment → JPG (maximum compatibility)</li>
        <li>Logo with transparency → PNG</li>
        <li>Screenshot with text → PNG</li>
        <li>Profile picture upload → JPG at 85–90%</li>
        <li>Image for a government form with a size cap → JPG, then compress to target (<a href="/blog/compress-image-to-200kb" className="text-blue-600">guide</a>)</li>
        <li>Archival master of an edited photo → PNG</li>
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
        <p>Got the wrong format in hand? Convert it in seconds with the free <a href="/tools/format-convert" className="text-blue-600 font-medium">Format Converter</a> — JPG ⇄ PNG ⇄ WebP, nothing uploaded.</p>
      </div>
    </BlogLayout>
  )
}
