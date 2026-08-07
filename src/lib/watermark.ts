import { canvasToBlob, loadImage } from './utils'

export interface WatermarkOptions {
  text: string
  x: number
  y: number
  fontSize: number
  color: string
  opacity: number
}

export async function applyWatermark(
  imageSrc: string,
  options: WatermarkOptions
): Promise<Blob> {
  const img = await loadImage(imageSrc)
  const canvas = document.createElement('canvas')
  canvas.width = img.width
  canvas.height = img.height
  const ctx = canvas.getContext('2d')!

  ctx.drawImage(img, 0, 0)

  if (!options.text) {
    return canvasToBlob(canvas, 'image/png')
  }

  ctx.save()
  ctx.globalAlpha = options.opacity
  ctx.font = `bold ${options.fontSize}px sans-serif`
  ctx.fillStyle = options.color
  ctx.textBaseline = 'top'

  // Add a subtle drop shadow so the watermark is visible on any background
  ctx.shadowColor = 'rgba(0, 0, 0, 0.4)'
  ctx.shadowBlur = 4
  ctx.shadowOffsetX = 1
  ctx.shadowOffsetY = 1

  const metrics = ctx.measureText(options.text)
  const textWidth = metrics.width
  const textHeight = options.fontSize

  // Clamp position so the text stays inside the image (with a small padding)
  const padding = 4
  const x = Math.max(padding, Math.min(options.x, img.width - textWidth - padding))
  const y = Math.max(padding, Math.min(options.y, img.height - textHeight - padding))

  ctx.fillText(options.text, x, y)
  ctx.restore()

  return canvasToBlob(canvas, 'image/png')
}
