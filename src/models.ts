import art from './art.json'
import type { Thing } from './things'

type Pen = CanvasRenderingContext2D
type Model = { front: HTMLCanvasElement; side: HTMLCanvasElement }

const SIZE = 320
const LAYERS = 9
const drawings: Record<string, string> = art
const models = new Map<string, Model | null>()

function createCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(width))
  canvas.height = Math.max(1, Math.round(height))
  return canvas
}

/** Cuts off the empty edges. */
function trim(raw: HTMLCanvasElement): HTMLCanvasElement {
  const { width, height } = raw
  const { data } = raw.getContext('2d')!.getImageData(0, 0, width, height)
  let [left, top, right, bottom] = [width, height, 0, 0]
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] < 20) continue
      left = Math.min(left, x)
      right = Math.max(right, x)
      top = Math.min(top, y)
      bottom = Math.max(bottom, y)
    }
  }
  const result = createCanvas(right - left + 1, bottom - top + 1)
  result.getContext('2d')!.drawImage(raw, -left, -top)
  return result
}

async function drawPart(part: string): Promise<HTMLCanvasElement> {
  const image = new Image()
  image.src = `data:image/svg+xml,${encodeURIComponent(drawings[part])}`
  await image.decode()
  const raw = createCanvas(SIZE, SIZE)
  raw.getContext('2d', { willReadFrequently: true })!.drawImage(image, 0, 0, SIZE, SIZE)
  return trim(raw)
}

/** The number of things in each row of a pile, from the top. */
function rowsOf(count: number): number[] {
  const rows: number[] = []
  for (let left = count, row = 1; left > 0; left -= row, row++) rows.push(Math.min(left, row))
  return rows
}

function pile(parts: HTMLCanvasElement[]): HTMLCanvasElement {
  const rows = rowsOf(parts.length)
  const cell = SIZE / (rows.length * 0.8 + 0.2)
  const canvas = createCanvas(SIZE, SIZE * 1.1)
  const g = canvas.getContext('2d', { willReadFrequently: true })!
  let next = 0
  rows.forEach((count, row) => {
    const foot = canvas.height - (rows.length - 1 - row) * cell * 0.62
    for (let i = 0; i < count; i++) {
      const part = parts[next++]
      const scale = cell / Math.max(part.width, part.height)
      const [w, h] = [part.width * scale, part.height * scale]
      const x = SIZE / 2 + (i - (count - 1) / 2) * cell * 0.8
      // A thin shadow keeps the things in the pile apart
      g.shadowColor = '#1a1030aa'
      g.shadowBlur = cell * 0.09
      g.drawImage(part, x - w / 2, foot - h, w, h)
    }
  })
  return trim(canvas)
}

async function build({ parts }: Thing): Promise<Model> {
  const drawn = await Promise.all(parts.map(drawPart))
  const front = drawn.length > 1 ? pile(drawn) : drawn[0]
  const side = createCanvas(front.width, front.height)
  const g = side.getContext('2d')!
  g.drawImage(front, 0, 0)
  g.globalCompositeOperation = 'source-atop'
  g.fillStyle = '#1b1238a8'
  g.fillRect(0, 0, side.width, side.height)
  return { front, side }
}

/** Gives back null until the model is ready. */
export function modelOf(thing: Thing): Model | null {
  const model = models.get(thing.id)
  if (model !== undefined) return model
  models.set(thing.id, null)
  build(thing).then((built) => models.set(thing.id, built), console.error)
  return null
}

export function sizeOf(model: Model, size: number) {
  const scale = size / Math.max(model.front.width, model.front.height)
  return { w: model.front.width * scale, h: model.front.height * scale }
}

/**
 * Draws a thing that stands at x, y. It is flat but thick, like cut out of a board, so it can turn
 * around: the yaw is the turn to the side and the roll is the turn on the page, around its middle.
 */
export function drawModel(g: Pen, thing: Thing, x: number, y: number, size: number, yaw = 0, roll = 0) {
  const model = modelOf(thing)
  if (!model) return
  const { w, h } = sizeOf(model, size)
  const thick = size * 0.17
  const [cos, sin] = [Math.cos(yaw), Math.sin(yaw)]
  g.save()
  g.translate(x, y - h / 2)
  g.rotate(roll)
  for (let i = 0; i <= LAYERS; i++) {
    // From the farthest layer to the nearest one, which has the light on it
    const depth = (i / LAYERS - 0.5) * thick * (cos < 0 ? -1 : 1)
    g.save()
    g.translate(depth * sin, 0)
    g.scale(Math.abs(cos) < 0.04 ? 0.04 : cos, 1)
    g.drawImage(i === LAYERS ? model.front : model.side, -w / 2, -h / 2, w, h)
    g.restore()
  }
  g.restore()
}
