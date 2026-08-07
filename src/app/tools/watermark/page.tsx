'use client'

import { getSoftwareSchema } from '@/lib/schema'
import { useState, useCallback, useRef, useEffect } from 'react'
import ToolLayout from '@/components/ToolLayout'
import ImageUploader from '@/components/ImageUploader'
import ImagePreview from '@/components/ImagePreview'
import ProcessingOverlay, { useProcessing } from '@/components/ProcessingOverlay'
import { readFileAsDataURL, formatFileSize } from '@/lib/utils'
import { applyWatermark } from '@/lib/watermark'
import { useLang } from '@/i18n/LangContext'
import TutorialOverlay from '@/components/TutorialOverlay'
import { t } from '@/i18n/translations'

export default function WatermarkPage() {
  const { lang } = useLang()
  const [file, setFile] = useState<File | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [result, setResult] = useState<string | null>(null)
  const [resultSize, setResultSize] = useState<number>(0)
  const [text, setText] = useState('Watermark')
  const [opacity, setOpacity] = useState(0.5)
  const [fontSize, setFontSize] = useState(48)
  const [color, setColor] = useState('#ffffff')
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [imageSize, setImageSize] = useState({ w: 0, h: 0 })
  const [displaySize, setDisplaySize] = useState({ w: 0, h: 0 })
  const { processing, run } = useProcessing()
  const imgRef = useRef<HTMLImageElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const dragOffset = useRef({ x: 0, y: 0 })

  const handleFile = useCallback(async (f: File) => {
    setFile(f)
    setResult(null)
    const dataUrl = await readFileAsDataURL(f)
    setImageUrl(dataUrl)
    const img = new Image()
    img.onload = () => {
      setImageSize({ w: img.width, h: img.height })
      const initialFont = 48
      setPosition({
        x: Math.max(20, Math.round(img.width * 0.05)),
        y: Math.max(20, Math.round(img.height - initialFont - 20)),
      })
    }
    img.src = dataUrl
  }, [])

  const updateDisplaySize = useCallback(() => {
    if (imgRef.current) {
      setDisplaySize({ w: imgRef.current.clientWidth, h: imgRef.current.clientHeight })
    }
  }, [])

  useEffect(() => {
    updateDisplaySize()
    window.addEventListener('resize', updateDisplaySize)
    return () => window.removeEventListener('resize', updateDisplaySize)
  }, [updateDisplaySize, imageUrl])

  const scaleFactor = imageSize.w > 0 ? displaySize.w / imageSize.w : 1

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault()
    dragging.current = true
    const rect = e.currentTarget.getBoundingClientRect()
    dragOffset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    e.preventDefault()
    dragging.current = true
    const touch = e.touches[0]
    const rect = e.currentTarget.getBoundingClientRect()
    dragOffset.current = {
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    }
  }

  const handlePointerMove = useCallback((clientX: number, clientY: number) => {
    if (!dragging.current || !imgRef.current) return
    const imgRect = imgRef.current.getBoundingClientRect()
    let dispX = clientX - imgRect.left - dragOffset.current.x
    let dispY = clientY - imgRect.top - dragOffset.current.y
    dispX = Math.max(0, Math.min(dispX, imgRect.width))
    dispY = Math.max(0, Math.min(dispY, imgRect.height))
    setPosition({
      x: Math.round(dispX / scaleFactor),
      y: Math.round(dispY / scaleFactor),
    })
  }, [scaleFactor])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    handlePointerMove(e.clientX, e.clientY)
  }, [handlePointerMove])

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (dragging.current) e.preventDefault()
    handlePointerMove(e.touches[0].clientX, e.touches[0].clientY)
  }, [handlePointerMove])

  const stopDrag = useCallback(() => {
    dragging.current = false
  }, [])

  useEffect(() => {
    if (!file) return
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', stopDrag)
    window.addEventListener('touchmove', handleTouchMove, { passive: false })
    window.addEventListener('touchend', stopDrag)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', stopDrag)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', stopDrag)
    }
  }, [file, handleMouseMove, handleTouchMove, stopDrag])

  const handleProcess = useCallback(async () => {
    if (!file || !imageUrl) return
    gtag('event', 'tool_used', { tool_name: 'watermark' })
    await run(async () => {
      const blob = await applyWatermark(imageUrl, {
        text,
        x: position.x,
        y: position.y,
        fontSize,
        color,
        opacity,
      })
      setResult(URL.createObjectURL(blob))
      setResultSize(blob.size)
    }, t(lang, 'watermark.processing'))
  }, [file, imageUrl, text, position, fontSize, color, opacity, run, lang])

  const handleDownload = () => {
    if (!result) return
    const a = document.createElement('a')
    a.href = result
    a.download = (file?.name?.replace(/\.[^.]+$/, '') || 'image') + '-watermarked.png'
    a.click()
  }

  const handleReset = () => {
    setFile(null)
    setImageUrl(null)
    setResult(null)
    setPosition({ x: 0, y: 0 })
    setImageSize({ w: 0, h: 0 })
    setDisplaySize({ w: 0, h: 0 })
  }

  const tutorialSteps = [
    { icon: '📤', title: 'Upload a File', desc: 'Click the upload area or drag and drop a file. Most common image formats are supported including JPG, PNG, and WebP.' },
    { icon: '⚙️', title: 'Configure Settings', desc: 'Adjust the available options to customize the output according to your needs. Each tool has different settings tailored to its purpose.' },
    { icon: '⏳', title: 'Processing', desc: 'The tool processes your file locally in your browser. No data is sent to any server — everything stays on your device.' },
    { icon: '💾', title: 'Download Result', desc: 'Your processed file will download automatically. Click "Reset" or "Process another" to start over with a new file.' },
  ]

  const jsonLd = getSoftwareSchema('Add Watermark', '/tools/watermark', 'Add custom text watermark to images. Adjust opacity and drag to position. Free online image watermark tool.')

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TutorialOverlay toolName="watermark" steps={tutorialSteps} />
      <ToolLayout title={t(lang, 'watermark.title')} description={t(lang, 'watermark.desc')}>
        {!file && <ImageUploader onFileSelect={handleFile} />}

        {file && !result && imageUrl && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-zinc-100 dark:bg-zinc-800 rounded-xl px-4 py-3">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{file.name} ({formatFileSize(file.size)}, {imageSize.w}×{imageSize.h})</span>
              <button onClick={handleReset} className="text-xs text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300">Change file</button>
            </div>

            {/* Preview with draggable watermark */}
            <div
              ref={containerRef}
              className="relative rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgRef}
                src={imageUrl}
                alt="Preview"
                className="max-w-full max-h-[500px] mx-auto object-contain block"
                onLoad={updateDisplaySize}
              />
              {text && (
                <div
                  onMouseDown={handleMouseDown}
                  onTouchStart={handleTouchStart}
                  className="absolute whitespace-nowrap select-none touch-none"
                  style={{
                    left: position.x * scaleFactor,
                    top: position.y * scaleFactor,
                    fontSize: fontSize * scaleFactor,
                    color,
                    opacity,
                    cursor: 'move',
                    textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                    lineHeight: 1,
                    fontFamily: 'sans-serif',
                    fontWeight: 'bold',
                  }}
                >
                  {text}
                </div>
              )}
            </div>

            {/* Settings */}
            <div className="p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-5">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  {t(lang, 'watermark.textLabel')}
                </label>
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={t(lang, 'watermark.textPlaceholder')}
                  className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  {t(lang, 'watermark.opacityLabel')}: {Math.round(opacity * 100)}%
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.05"
                  value={opacity}
                  onChange={(e) => setOpacity(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  {t(lang, 'watermark.fontSizeLabel')}: {fontSize}px
                </label>
                <input
                  type="range"
                  min="12"
                  max="200"
                  step="4"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  {t(lang, 'watermark.colorLabel')}
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-12 h-10 rounded-lg border border-zinc-300 dark:border-zinc-700 cursor-pointer"
                  />
                  <span className="text-sm text-zinc-500 font-mono uppercase">{color}</span>
                </div>
              </div>
            </div>

            {processing ? (
              <ProcessingOverlay message={t(lang, 'watermark.processing')} />
            ) : (
              <button
                onClick={handleProcess}
                disabled={!text}
                className="w-full py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t(lang, 'watermark.btn')}
              </button>
            )}
          </div>
        )}

        {result && (
          <ImagePreview
            src={result}
            fileName={(file?.name?.replace(/\.[^.]+$/, '') || 'image') + '-watermarked.png'}
            fileSize={resultSize}
            onReset={handleReset}
            onDownload={handleDownload}
            downloadLabel={t(lang, 'watermark.download')}
            extraInfo={`${text} · ${Math.round(opacity * 100)}% · ${fontSize}px`}
          />
        )}
      </ToolLayout>

      {/* SEO content */}
      <div className="max-w-3xl mx-auto px-4 pb-16">
        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-12 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">How to Add a Watermark to an Image</h2>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-600 dark:text-zinc-400">
              <li><strong>Upload your image</strong> — Click the upload area or drag and drop a JPG, PNG, or WebP file.</li>
              <li><strong>Enter watermark text</strong> — Type the text you want to overlay on the image.</li>
              <li><strong>Adjust style</strong> — Use the sliders to change opacity and font size. Pick a color that contrasts with your image.</li>
              <li><strong>Drag to position</strong> — Click and drag the watermark preview to place it exactly where you want.</li>
              <li><strong>Click &quot;Add Watermark&quot;</strong> — Your watermarked image will be ready to download.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Tips for Best Results</h2>
            <ul className="list-disc pl-5 space-y-2 text-zinc-600 dark:text-zinc-400">
              <li>Use a semi-transparent watermark (30–60%) to protect the image without hiding the content.</li>
              <li>Choose a color that stands out against the main colors in your image.</li>
              <li>Place the watermark near a corner or edge so it does not distract viewers.</li>
              <li>The output is a PNG file to preserve image quality.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">FAQ</h2>
            <div className="space-y-4">
              <div>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Is this free?</p>
                <p className="text-sm text-zinc-500">Yes, completely free with no limits or sign-up.</p>
              </div>
              <div>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Is my image uploaded to a server?</p>
                <p className="text-sm text-zinc-500">No. All processing happens locally in your browser. Your files never leave your device.</p>
              </div>
              <div>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Can I use this on mobile?</p>
                <p className="text-sm text-zinc-500">Yes, the watermark position can be dragged on touch screens too.</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* SEO content for AdSense */}
      <div className="max-w-3xl mx-auto px-4 pb-16">
        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-12 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">How to Use This Tool</h2>
            <ol className="list-decimal pl-5 space-y-3 text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              <li><strong>Upload your file</strong> — Click the upload area or drag and drop a file. The tool supports various input formats. For best results, use high-quality source files with clear content.</li>
              <li><strong>Adjust settings</strong> — Configure the available options to customize the output. Each setting provides real-time feedback so you can see the effect before processing.</li>
              <li><strong>Process your file</strong> — Click the action button to start processing. The tool runs locally in your browser using advanced algorithms. No data is ever uploaded to any server.</li>
              <li><strong>Download the result</strong> — Your processed file will download automatically. The output maintains high quality while being optimized for your specific needs. Click &quot;Start over&quot; to process another file.</li>
            </ol>
          </section>
          <section>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Tips for Best Results</h2>
            <ul className="list-disc pl-5 space-y-2 text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              <li><strong>Use high quality source files</strong> — Higher resolution inputs produce better quality outputs. Avoid heavily compressed or low-resolution source files.</li>
              <li><strong>Optimize before processing</strong> — For large files, consider reducing dimensions first using our tools to improve processing speed.</li>
              <li><strong>Processing is local</strong> — All computation happens in your browser. Performance depends on your device&apos;s capabilities. Modern computers and laptops provide the best experience.</li>
              <li><strong>No file size limits</strong> — There are no imposed limits on file size, though very large files may take longer to process depending on your device memory.</li>
              <li><strong>Works offline after first load</strong> — Once the page is loaded, subsequent uses may work offline or with limited connectivity since processing is local.</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Is this tool free to use?</p>
                <p className="text-sm text-zinc-500">Yes, completely free with no limits, no sign-up required, and no hidden charges. You can use it as many times as you want.</p>
              </div>
              <div>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Is my file uploaded to a server?</p>
                <p className="text-sm text-zinc-500">No. All processing happens locally in your browser. Your files never leave your device.</p>
              </div>
              <div>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">What file formats are supported?</p>
                <p className="text-sm text-zinc-500">The tool supports common formats. Check the tool description for specific format support. Results maintain the original quality when possible.</p>
              </div>
              <div>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Does it work on mobile devices?</p>
                <p className="text-sm text-zinc-500">Yes, the tool works in any modern mobile browser including Chrome, Safari, and Firefox on iOS and Android. No app download needed.</p>
              </div>
              <div>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">What happens to my files after processing?</p>
                <p className="text-sm text-zinc-500">Nothing. Since all processing is local, no copies are stored on any server. Once you close the page, everything is cleared from memory.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
