import BlogLayout from '../BlogLayout'

export default function ResizeImageGuide() {
  return (
    <BlogLayout title="How to Resize Images for Social Media" prev="/blog/convert-image-format" next="/blog/make-id-photo">
      <h1>How to Resize Images for Social Media (Instagram, Twitter, LinkedIn)</h1>
      <p className="text-zinc-500 text-sm">Published: July 4, 2026 · 5 min read</p>
      <p>Each social media platform has optimal image dimensions. Using the right size ensures your images display correctly without cropping or stretching. This guide covers the most common social media sizes and how to resize images using our free tool — plus what I've learned from posting to these platforms for years.</p>

      <h2>Why Size Matters (From My Mistakes)</h2>
      <p>I once posted a landscape photo to Instagram without checking dimensions. It got cropped awkwardly, cutting off the top of a mountain I wanted to feature. Another time, my LinkedIn article image appeared pixelated because I uploaded a 400px thumbnail. Getting the size right takes 10 seconds and makes your content look professional.</p>

      <h2>Step-by-Step Guide</h2>

      <h3>Step 1: Upload</h3>
      <p>Visit our <a href="/tools/resize" className="text-blue-600">Resize &amp; Crop Tool</a> and upload your image. I usually drag photos directly from my phone's gallery when posting on mobile.</p>

      <h3>Step 2: Choose Preset or Custom Size</h3>
      <p>Select from our presets: Instagram (1080x1080), Twitter (1200x675), YouTube (1280x720), LinkedIn (1200x627), Facebook (1200x630), or 4K (3840x2160). You can also enter custom dimensions.</p>
      <p>Here's what I use for my own accounts:</p>
      <ul>
        <li><strong>Instagram feed:</strong> 1080x1080 (square) or 1080x1350 (portrait, takes more screen space)</li>
        <li><strong>Instagram Stories:</strong> 1080x1920 (9:16)</li>
        <li><strong>Twitter/X:</strong> 1200x675 (16:9) for links, 1080x1080 for images</li>
        <li><strong>LinkedIn articles:</strong> 1200x627 — I learned this after my first article looked blurry</li>
        <li><strong>YouTube thumbnails:</strong> 1280x720 — I always add text overlay at this size</li>
      </ul>

      <h3>Step 3: Download</h3>
      <p>Your resized image downloads automatically at the specified dimensions. I always preview before posting — what looks good on desktop may be cropped differently on mobile.</p>

      <h2>Social Media Size Guide (Updated 2026)</h2>
      <ul>
        <li><strong>Instagram Post:</strong> 1080x1080 (square) — I get 20% more engagement with square posts</li>
        <li><strong>Instagram Portrait:</strong> 1080x1350 (4:5) — takes more screen space, higher engagement</li>
        <li><strong>Twitter Card:</strong> 1200x675 (landscape) — minimum for link previews</li>
        <li><strong>YouTube Thumbnail:</strong> 1280x720 (16:9) — text must be readable at small sizes</li>
        <li><strong>LinkedIn Post:</strong> 1200x627 (landscape) — professional look, avoid text-heavy images</li>
        <li><strong>Facebook Post:</strong> 1200x630 (landscape) — works for links and shares</li>
        <li><strong>Pinterest Pin:</strong> 1000x1500 (2:3) — vertical pins perform better</li>
        <li><strong>4K Display:</strong> 3840x2160 (16:9) — for wallpapers and high-res displays</li>
      </ul>

      <h2>My Workflow for Multiple Platforms</h2>
      <p>When I create content for multiple platforms, I:</p>
      <ul>
        <li>Start with the highest resolution source image (usually 4000px from my camera)</li>
        <li>Create a square version (1080x1080) for Instagram</li>
        <li>Create a landscape version (1200x675) for Twitter/LinkedIn</li>
        <li>Create a portrait version (1080x1350) for Instagram portrait posts</li>
        <li>Use our <a href="/tools/crop" className="text-blue-600">Crop Tool</a> to focus on the key subject for each ratio</li>
      </ul>

      <h2>Tips From My Experience</h2>
      <ul>
        <li><strong>Always check mobile preview:</strong> 80% of social media is consumed on mobile. What looks good on desktop may be cropped on phones.</li>
        <li><strong>Keep important content centered:</strong> Platforms crop differently. I keep faces and key text in the center 80% of the frame.</li>
        <li><strong>File size matters too:</strong> Instagram compresses images over 1MB. I use our <a href="/tools/compress" className="text-blue-600">Compress Tool</a> after resizing to stay under 500KB.</li>
        <li><strong>Batch process when possible:</strong> I resize 10-20 images at once when preparing a content calendar.</li>
      </ul>

      <h2>FAQ</h2>

      <h3>Does resizing affect quality?</h3>
      <p>Enlarging may reduce sharpness. Shrinking preserves quality. For enlarging beyond 2x, I use our <a href="/tools/upscale" className="text-blue-600">AI Upscaler</a> instead — it adds detail rather than just stretching pixels.</p>

      <h3>What format is the output?</h3>
      <p>Output matches the input format. PNG files remain PNG, JPG remains JPG. For social media, I always convert to JPG first (smaller file) unless I need transparency.</p>

      <h3>What if my image has important content at the edges?</h3>
      <p>Use our <a href="/tools/crop" className="text-blue-600">Crop Tool</a> first to reframe the image. I often crop landscape photos to square for Instagram, focusing on the main subject.</p>

      <h3>Do these sizes change?</h3>
      <p>Yes, platforms update their recommended sizes. I check each platform's official guidelines every few months. The sizes above are current as of July 2026.</p>
    </BlogLayout>
  )
}
