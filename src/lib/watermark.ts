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
  ctx.font = `${options.fontSize}px sans-serif`
  ctx.fillStyle = options.color
  ctx.textBaseline = 'top'
  ctx.fillText(options.text, options.x, options.y)
  ctx.restore()

  return canvasToBlob(canvas, 'image/png')
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}
