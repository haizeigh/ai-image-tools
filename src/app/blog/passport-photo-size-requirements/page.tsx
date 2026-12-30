import type { Metadata } from 'next'
import BlogLayout from '../BlogLayout'

export const metadata: Metadata = {
  title: 'Passport & ID Photo Size Requirements by Country (+ Free Online Maker)',
  description: 'Every standard ID photo size explained — China 1/2 inch, US visa 51×51mm, EU visa 35×45mm, Japan visa 45×45mm — plus how to make a compliant photo at home for free, without uploading it anywhere.',
}

const faqs = [
  { q: 'Can I really take a passport photo at home?', a: 'For most visa and application submissions, yes — agencies care about size, pose, lighting and background, not where the shutter fired. The US, EU and Japan visa systems all accept digital uploads. For a few countries (and some in-person applications) a professional studio photo is still required — always check the official checklist for your specific application.' },
  { q: 'What background color should I choose?', a: 'White is the safe default for almost every international application. Chinese ID-type photos commonly ask for white, blue or red depending on the document — the tool offers all four (white, blue, red, gray) so you can match whatever the form specifies.' },
  { q: 'Why does the tool remove the background before adding color?', a: 'Naive tools just tint a rectangle behind your head. This one runs AI background removal first, so the new background sits behind your actual silhouette — including the tricky gaps around shoulders and hair.' },
  { q: 'Will the photo quality be good enough for printing?', a: 'The tool renders at 300 DPI, which is print standard. A photo taken in good daylight on any recent phone produces a print sharp enough that most people can\u2019t tell it from a studio shot.' },
  { q: 'Is my photo uploaded anywhere?', a: 'No. The AI segmentation runs in your browser via WebAssembly, and the composited result is rendered on canvas locally. You can disconnect from the internet after the page loads and it still works.' },
]

export default function PassportPhotoRequirementsGuide() {
  return (
    <BlogLayout title="Passport & ID Photo Size Requirements by Country (+ Free Online Maker)" prev="/blog/social-media-image-sizes" next="/blog/remove-background-without-photoshop">
      <h1>Passport & ID Photo Size Requirements by Country (+ Free Online Maker)</h1>
      <p className="text-zinc-500 text-sm">Published: December 30, 2026 · 6 min read</p>
      <p>Visa applications love to reject photos — wrong background, wrong head size, wrong pixels. The rules sound intimidating, but they boil down to a handful of standard sizes. Here’s the cheat sheet I use, followed by how I shoot compliant photos at home in about two minutes with our free <a href="/tools/id-photo" className="text-blue-600">ID photo maker</a>.</p>

      <h2>The Sizes That Matter</h2>
      <p>Almost every official photo requirement in the world maps to one of these seven standards — all of them are built into the tool as presets:</p>
      <ul>
        <li><strong>China 1 inch:</strong> 25 × 35 mm — the everyday standard for forms, resumes and domestic paperwork</li>
        <li><strong>China 2 inch:</strong> 35 × 49 mm — visas and official Chinese documents</li>
        <li><strong>China small 1 inch:</strong> 22 × 32 mm — older forms and some exam registrations</li>
        <li><strong>China large 1 inch:</strong> 33 × 48 mm — common on employment and school forms</li>
        <li><strong>US visa / DV lottery:</strong> 51 × 51 mm (2 × 2 inches), square</li>
        <li><strong>EU / Schengen visa:</strong> 35 × 45 mm</li>
        <li><strong>Japan visa:</strong> 45 × 45 mm, square</li>
      </ul>
      <p>When a form gives requirements in inches instead of millimeters: 2 × 2 inches = the US 51mm square; 1.4 × 1.7 inches ≈ the EU 35 × 45mm. When in doubt, the EU 35 × 45mm is the most common international standard.</p>

      <h2>Background Rules (Where Most Rejections Happen)</h2>
      <ul>
        <li><strong>White</strong> — the universal safe choice for US, EU and Japan applications</li>
        <li><strong>Blue</strong> — frequently requested for Chinese official documents and some employment photos</li>
        <li><strong>Red</strong> — certain Chinese certificate and exam forms</li>
        <li><strong>Gray</strong> — occasionally specified for documents where white would blend with light clothing</li>
      </ul>
      <p>The background must be uniform — no shadows, no texture. That’s hard to achieve against a wall at home, which is exactly why AI background replacement beats shooting against a bedsheet.</p>

      <h2>Step-by-Step: A Compliant Photo in Two Minutes</h2>

      <h3>Step 1: Shoot the source photo</h3>
      <p>Stand facing a window (daylight, no direct harsh sun), hold the phone at eye level or have someone else shoot, keep a neutral expression, and leave space above your shoulders. Any recent phone is plenty — the output renders at 300 DPI print quality. Plain “no glasses, no smile” rules apply to US visa photos in particular; check your agency’s pose list.</p>

      <h3>Step 2: Pick the spec and background</h3>
      <p>Open the <a href="/tools/id-photo" className="text-blue-600">ID Photo tool</a>, drop in the photo, and select the exact spec — the seven standards above are all listed with their millimeter dimensions. Then pick the background color the form asks for.</p>

      <h3>Step 3: Let the AI do the annoying part</h3>
      <p>The tool runs AI background removal locally in your browser, then composites your cutout onto a clean, uniform background at the exact print dimensions. This is the step that used to require Photoshop skills or a studio — now it’s one click, and the photo never leaves your device. Sensitive identity documents getting uploaded to random websites has never sat right with me.</p>

      <h3>Step 4: Check and download</h3>
      <p>Preview the result — head centered, background uniform, shoulders level — then download. If the form wants a specific file size (many cap uploads at 200KB or less), run it through the <a href="/tools/compress" className="text-blue-600">compressor</a>; my <a href="/blog/compress-image-to-200kb" className="text-blue-600">target-size guide</a> walks through hitting an exact number.</p>

      <h2>Common Rejection Reasons I’ve Seen</h2>
      <ul>
        <li><strong>Head too small or too large in frame</strong> — fill roughly 70–80% of the photo height with head plus shoulders</li>
        <li><strong>Shadows on the background</strong> — shoot away from walls, or let the AI replace the background entirely</li>
        <li><strong>Glasses glare</strong> — tilt your head slightly down or remove glasses for US applications</li>
        <li><strong>Over-editing</strong> — beauty filters are a rejection magnet for official photos; the tool changes background and size, not your face</li>
        <li><strong>Wrong file size or format</strong> — the compression step above fixes this in seconds</li>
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
        <p>Need a compliant photo today? Open the free <a href="/tools/id-photo" className="text-blue-600 font-medium">ID Photo Maker</a> — all seven standards, four background colors, nothing uploaded.</p>
      </div>
    </BlogLayout>
  )
}
