// The harbour in the morning, with the giant scale. It is painted small with plain shapes, in
// pixels of the page, and Harbour.tsx turns the painting into characters. The scale stands where
// the choices are on the page.

import { createCat } from './cat'
import { drawModel, modelOf } from './models'
import { BANG, flightOf, heavier, LAND, LOOK, RETURN, stage } from './stage'
import { thing } from './things'

type Pen = CanvasRenderingContext2D
export type Place = { x: number; y: number; w: number; h: number }
export type Places = { top: Place | null; sides: Place[]; shelves: { id: string; place: Place }[] }

/** The color of the sky at each height above the harbour. */
const SKY: [number, number[]][] = [
  [0, [250, 158, 104]], [150, [226, 158, 146]], [420, [92, 148, 204]], [900, [44, 112, 190]], [1700, [32, 84, 172]],
  [2700, [26, 44, 128]], [3500, [14, 12, 56]], [4400, [5, 4, 22]],
]

const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}

const scatter = <T,>(seed: number, count: number, make: (random: () => number, index: number) => T) => {
  const random = seeded(seed)
  return Array.from({ length: count }, (_, index) => make(random, index))
}

const STARS = scatter(7, 420, (random) => ({ x: random(), up: 2600 + random() * 4400, size: random() > 0.85 ? 4 : 2.5, blink: random() * 9 }))
const CLOUDS = scatter(33, 17, (random, index) => ({ x: random(), up: 330 + index * 125, size: 0.7 + random() * 0.9, speed: 4 + random() * 9 }))
const DUST = scatter(5, 34, (random) => ({ way: random() * 2 - 1, up: random(), size: 6 + random() * 15 }))
const CARGO = ['#e8503a', '#2f7fd6', '#f2a52e', '#2fa88a', '#8d5bd0', '#c9cfe0']

const clamp = (value: number) => Math.max(0, Math.min(1, value))
const smooth = (value: number) => value * value * (3 - 2 * value)

const box = (g: Pen, x: number, y: number, w: number, h: number, fill: string | CanvasGradient, radius = 0) => {
  g.fillStyle = fill
  g.beginPath()
  g.roundRect(x, y, w, h, radius)
  g.fill()
}

const dot = (g: Pen, x: number, y: number, radius: number, fill: string) => {
  g.fillStyle = fill
  g.beginPath()
  g.arc(x, y, radius, 0, 7)
  g.fill()
}

const line = (g: Pen, points: number[], color: string, width: number) => {
  g.strokeStyle = color
  g.lineWidth = width
  g.beginPath()
  for (let i = 0; i < points.length; i += 2) g.lineTo(points[i], points[i + 1])
  g.stroke()
}

const shade = (g: Pen, y0: number, y1: number, ...colors: string[]) => {
  const gradient = g.createLinearGradient(0, y0, 0, y1)
  colors.forEach((color, index) => gradient.addColorStop(index / (colors.length - 1), color))
  return gradient
}

/** A soft light. The color is a hex one, #rrggbb. */
const glow = (g: Pen, x: number, y: number, radius: number, color: string, power = 1) => {
  g.save()
  g.globalCompositeOperation = 'lighter'
  g.globalAlpha = power
  const light = g.createRadialGradient(x, y, 0, x, y, radius)
  light.addColorStop(0, color)
  light.addColorStop(0.4, color + '55')
  light.addColorStop(1, color + '00')
  g.fillStyle = light
  g.fillRect(x - radius, y - radius, radius * 2, radius * 2)
  g.restore()
}

function skyAt(up: number): string {
  let index = 1
  while (index < SKY.length - 1 && SKY[index][0] < up) index++
  const [[low, from], [high, to]] = [SKY[index - 1], SKY[index]]
  const part = clamp((up - low) / (high - low))
  return `rgb(${from.map((value, i) => Math.round(value + (to[i] - value) * part)).join(' ')})`
}

export function createHarbour() {
  const cat = createCat()
  const canvas = document.createElement('canvas')
  const g = canvas.getContext('2d')!
  let W = 0
  let H = 0

  function resize(width: number, height: number, detail: number) {
    W = width
    H = height
    canvas.width = Math.round(width * detail)
    canvas.height = Math.round(height * detail)
    g.setTransform(detail, 0, 0, detail, 0, 0)
  }

  function paintCloud(x: number, y: number, size: number) {
    for (const [a, b, r] of [[-52, 4, 22], [-24, -10, 32], [12, -16, 38], [46, 0, 26]]) dot(g, x + a * size, y + (b + 9) * size, r * size, '#a9cbe8')
    for (const [a, b, r] of [[-52, 2, 20], [-24, -12, 30], [12, -18, 36], [46, -2, 24]]) dot(g, x + a * size, y + b * size, r * size, '#ffffff')
    box(g, x - 70 * size, y + 4 * size, 138 * size, 18 * size, '#dcecf8', 9 * size)
  }

  /** The sky from the harbour up to space. The height is how far up the camera is. */
  function paintSky(t: number, horizon: number, height: number) {
    const sky = g.createLinearGradient(0, 0, 0, horizon + height > H ? H : horizon + height)
    const bottom = Math.max(0, height + horizon - H)
    const top = height + horizon
    for (let i = 0; i <= 10; i++) sky.addColorStop(i / 10, skyAt(top + (bottom - top) * (i / 10)))
    g.fillStyle = sky
    g.fillRect(0, 0, W, H)
    const at = (up: number) => horizon + height - up
    for (const { x, up, size, blink } of STARS) {
      const y = at(up)
      if (y < -5 || y > H) continue
      g.globalAlpha = clamp((up - 2500) / 900) * (0.6 + 0.4 * Math.sin(t * 1.5 + blink))
      box(g, x * W, y, size, size, '#ffffff')
    }
    g.globalAlpha = 1
    const sun = at(74)
    if (sun < H + 300) {
      glow(g, W * 0.5, sun, 330, '#ff9a40', 0.3)
      dot(g, W * 0.5, sun, 78, '#ffd884')
    }
    const moon = at(4650)
    if (moon > -200 && moon < H + 200) {
      glow(g, W * 0.2, moon, 210, '#cfd8ff', 0.4)
      dot(g, W * 0.2, moon, 74, '#e4e4f2')
      for (const [a, b, r] of [[-26, -18, 17], [22, 10, 22], [-12, 34, 11], [30, -34, 9]]) dot(g, W * 0.2 + a, moon + b, r, '#b4b6d0')
    }
    const planet = at(5750)
    if (planet > -200 && planet < H + 200) drawModel(g, thing('saturn'), W * 0.84, planet + 80, 190, 0.3)
    const station = at(3650)
    if (station > -200 && station < H + 200) drawModel(g, thing('station'), ((t * 22) % (W + 300)) - 150, station, 120, Math.sin(t * 0.5) * 0.5, 0.3)
    // Somebody who came to see the match in Hundredish
    const saucer = at(5150) + Math.sin(t * 2) * 12
    if (saucer > -100 && saucer < H + 100) {
      const x = W * 0.72 + Math.sin(t * 0.7) * 60
      glow(g, x, saucer + 8, 90, '#58ffd6', 0.6)
      g.fillStyle = '#a8fff0'; g.beginPath(); g.ellipse(x, saucer - 9, 20, 18, 0, 0, 7); g.fill()
      g.fillStyle = '#c9c6e6'; g.beginPath(); g.ellipse(x, saucer, 50, 13, 0, 0, 7); g.fill()
      for (let i = -2; i < 3; i++) dot(g, x + i * 18, saucer + 2, 4.5, Math.floor(t * 6 + i) % 2 ? '#ff5a9d' : '#fff27a')
    }
    for (const { x, up, size, speed } of CLOUDS) {
      const y = at(up)
      if (y > -90 && y < H + 90) paintCloud(((x * (W + 300) + t * speed) % (W + 300)) - 150, y, size)
    }
  }

  function paintCargo(x: number, foot: number, w: number, h: number, color: string) {
    box(g, x, foot - h, w - 2, h - 2, color)
    g.fillStyle = '#ffffff44'; g.fillRect(x, foot - h, w - 2, 4)
    g.fillStyle = '#1b123833'
    for (let a = x + 6; a < x + w - 6; a += 9) g.fillRect(a, foot - h + 6, 3.500, h - 11)
  }

  function paintSea(t: number, horizon: number, ground: number) {
    g.fillStyle = shade(g, horizon, ground, '#3f9dbb', '#175f96')
    g.fillRect(0, horizon, W, ground - horizon + 4)
    const random = seeded(11)
    for (let y = horizon + 5; y < ground; y += 9) for (let i = 0; i < W / 90; i++) {
      const x = (random() * W + Math.sin(t * 0.8 + y) * 14 + W) % W
      box(g, x, y, 14 + random() * 26, 3, Math.abs(x - W / 2) < 90 ? '#ffd890' : '#66c0d6')
    }
    // Cranes of the harbour, far away
    for (const [far, tall] of [[0.05, 190], [0.13, 150], [0.8, 170], [0.99, 200]]) {
      const x = far * W
      line(g, [x, horizon, x, horizon - tall, x + 76, horizon - tall - 34], '#9c6f8c', 7)
      line(g, [x + 26, horizon, x + 26, horizon - tall, x - 26, horizon - tall + 4], '#9c6f8c', 7)
      line(g, [x + 76, horizon - tall - 34, x + 76, horizon - tall + 30], '#9c6f8c', 2)
    }
    // Ships pass far away
    const ship = ((t * 9) % (W + 400)) - 200
    box(g, ship, horizon - 12, 130, 15, '#34406e'); box(g, ship + 100, horizon - 30, 18, 18, '#f4f6fb')
    CARGO.forEach((color, i) => box(g, ship + 8 + i * 15, horizon - 24 + (i % 3) * 3, 14, 12, color))
    // The lighthouse
    const light = W * 0.93
    g.fillStyle = '#5d7f6a'; g.beginPath(); g.ellipse(light, horizon + 6, 90, 20, 0, 0, 7); g.fill()
    for (let i = 0; i < 5; i++) box(g, light - 13, horizon - 92 + i * 18, 30, 18, i % 2 ? '#ffffff' : '#e8503a')
    box(g, light - 11, horizon - 108, 26, 16, '#ffe27a'); box(g, light - 14, horizon - 114, 32, 7, '#34406e')
  }

  function paintQuay(ground: number) {
    g.fillStyle = shade(g, ground, H, '#8a87a6', '#57547a')
    g.fillRect(0, ground, W, H - ground + 60)
    box(g, 0, ground, W, 5, '#c4c1da')
    for (let x = -20; x < W + 20; x += 36) {
      g.fillStyle = '#ffd21f'; g.beginPath(); g.moveTo(x, ground + 20); g.lineTo(x + 18, ground + 20); g.lineTo(x + 28, ground + 8); g.lineTo(x + 10, ground + 8); g.fill()
    }
    g.fillStyle = '#4d4a6a'
    for (let x = 60; x < W; x += 190) g.fillRect(x, ground + 26, 3, H)
  }

  /** The crane over the whole quay, with containers behind its legs. */
  function paintCrane(girder: number, ground: number, left: number, right: number, end: number) {
    const random = seeded(4)
    for (const side of [-1, 1]) {
      const edge = side < 0 ? left - 26 : right + 26
      for (let i = 0; i * 92 < W / 2; i++) {
        const x = side < 0 ? edge - (i + 1) * 92 : edge + i * 92
        const high = 2 + Math.floor(random() * 3 + Math.min(2, i * 0.6))
        for (let row = 0; row < high; row++) paintCargo(x, ground - row * 39, 91, 39, CARGO[Math.floor(random() * CARGO.length)])
      }
    }
    for (const x of [left, right]) {
      box(g, x - 11, girder, 22, ground - girder, '#f0a020')
      box(g, x - 11, girder, 7, ground - girder, '#ffd46a')
      for (let y = girder + 40; y < ground - 40; y += 44) line(g, [x - 9, y, x + 9, y + 22, x - 9, y + 44], '#a85f10', 3)
      box(g, x - 24, ground - 15, 48, 15, '#34406e', 4)
    }
    box(g, W - end, girder - 8, 2 * end - W, 24, '#f0a020')
    box(g, W - end, girder - 8, 2 * end - W, 6, '#ffd46a')
    for (let x = W - end + 10; x < end - 30; x += 28) line(g, [x, girder + 15, x + 14, girder, x + 28, girder + 15], '#a85f10', 3)
  }

  /**
   * A platform on ropes, so that a thing of any shape can hang there. It opens in the middle like a
   * trapdoor, and then the crane pulls it up. Open and up go from 0 to 1.
   */
  function paintPlatform(x: number, girder: number, hook: number, deck: number, wide: number, open: number, up: number) {
    const half = wide * (1 - 0.62 * up)
    const top = hook - 26 * up
    const foot = top + (deck - hook) * (1 - 0.8 * up)
    box(g, x - 25, girder + 12, 50, 15, '#34406e', 4)
    line(g, [x - 6, girder + 26, x - 6, top - 10], '#2a2f52', 3)
    line(g, [x + 6, girder + 26, x + 6, top - 10], '#2a2f52', 3)
    for (const side of [-1, 1]) {
      line(g, [x, top, x + side * half, foot], '#2a2f52', 5)
      // Each half of the floor turns around the end of its rope
      g.save(); g.translate(x + side * half, foot); g.scale(-side, 1); g.rotate(open * 1.45)
      box(g, 0, 0, half + 0.5, 13, '#a85f10', 2); box(g, 0, 0, half + 0.5, 5, '#ffd46a', 2)
      for (let i = 0.15; i < 1; i += 0.28) box(g, half * i, 5, 4, 8, '#7a4210')
      g.restore()
      dot(g, x + side * half, foot + 4, 7, '#34406e')
    }
    box(g, x - 15, top - 13, 30, 15, '#ffd21f', 3)
    dot(g, x, top + 4, 6, '#34406e')
  }

  /** The cat sleeps on the right end of the crane, until something falls on the scale. */
  function paintCat(x: number, y: number, size: number, t: number, awake: boolean) {
    g.save(); g.translate(x, y); g.scale(size, size)
    cat.paint(g, t, awake, 48)
    g.restore()
  }

  /** The tip goes from -1, when the left side is down, to 1. */
  function paintScale(xs: number[], pans: number[], ground: number, rest: number, k: number, tip: number, t: number) {
    const middle = (xs[0] + xs[1]) / 2
    const beam = rest + 34 * k
    for (const [i, x] of xs.entries()) line(g, [middle, beam, x, pans[i] + 26 * k], '#1f2850', 19 * k)
    for (const [i, x] of xs.entries()) line(g, [middle, beam - 4 * k, x, pans[i] + 22 * k], '#5f79c8', 7 * k)
    g.fillStyle = '#c8402e'; g.beginPath()
    g.moveTo(middle - 62 * k, ground); g.lineTo(middle - 34 * k, rest - 14 * k); g.lineTo(middle + 34 * k, rest - 14 * k); g.lineTo(middle + 62 * k, ground); g.fill()
    g.fillStyle = '#f0705a'; g.beginPath()
    g.moveTo(middle - 62 * k, ground); g.lineTo(middle - 34 * k, rest - 14 * k); g.lineTo(middle - 22 * k, rest - 14 * k); g.lineTo(middle - 44 * k, ground); g.fill()
    box(g, middle - 76 * k, ground - 13 * k, 152 * k, 13 * k, '#34406e', 4)
    const face = rest - 34 * k
    dot(g, middle, face, 53 * k, '#ffd21f'); dot(g, middle, face, 44 * k, '#fffbe9')
    for (let i = -4; i <= 4; i++) {
      const turn = i * 0.3
      dot(g, middle + Math.sin(turn) * 36 * k, face - Math.cos(turn) * 36 * k, 3 * k, i ? '#34406e' : '#e8503a')
    }
    const needle = tip * 1.15 + Math.sin(t * 2.3) * 0.03
    line(g, [middle, face, middle + Math.sin(needle) * 33 * k, face - Math.cos(needle) * 33 * k], '#e8503a', 6 * k)
    dot(g, middle, face, 7 * k, '#34406e')
    for (const [i, x] of xs.entries()) {
      box(g, x - 10 * k, pans[i] + 8 * k, 20 * k, 26 * k, '#34406e')
      box(g, x - 118 * k, pans[i], 236 * k, 13 * k, '#eef2fb', 5 * k)
      box(g, x - 108 * k, pans[i] + 11 * k, 216 * k, 9 * k, '#7f8db4', 5 * k)
    }
  }

  function paintBang(x: number, ground: number, age: number, k: number) {
    if (age < 0 || age > 1.1) return
    if (age < 0.16) glow(g, x, ground - 20, 420 * k, '#fff3c0', 1 - age / 0.16)
    const part = 1 - (1 - age / 1.1) ** 3
    g.globalAlpha = 1 - age / 1.1
    for (const { way, up, size } of DUST) {
      dot(g, x + way * 290 * k * part, ground - 6 - up * 95 * k * Math.sin(part * 2.6), size * (0.6 + part) * k, up > 0.5 ? '#fff4dc' : '#d8c4a4')
    }
    for (let i = 0; i < 12; i++) {
      const turn = Math.PI + (i + 0.5) * (Math.PI / 12), far = (130 + 230 * part) * k
      line(g, [x + Math.cos(turn) * far * 0.8, ground + Math.sin(turn) * far * 0.8, x + Math.cos(turn) * far, ground + Math.sin(turn) * far], '#ffffff', 6 * k)
    }
    g.globalAlpha = 1
  }

  function paintGulls(t: number, horizon: number) {
    for (let i = 0; i < 5; i++) {
      const x = ((t * (24 + i * 5) + i * 330) % (W + 200)) - 100, y = horizon - 210 - i * 34 + Math.sin(t + i * 2) * 14
      const flap = Math.sin(t * 6 + i) * 8
      line(g, [x - 17, y - flap, x - 6, y - 3, x, y + 2, x + 6, y - 3, x + 17, y - flap], '#ffffff', 5)
    }
  }

  function paintGame(t: number, now: number, { top, sides }: Places, calm: boolean) {
    const [a, b] = sides
    const xs = [a.x + a.w / 2, b.x + b.w / 2]
    // The cat lies next to the text at the top. Without space for that, the crane is lower and the cat lies under the text.
    const beside = W >= 1080
    const nap = beside ? 0.6 : 0.45
    const girder = (top ? top.y + top.h : 0) + (beside ? 24 : 58)
    const ground = a.y - 14
    const size = Math.min(250, a.w * 0.8, (ground - girder) * 0.41)
    const k = size / 250
    const rest = ground - 84 * k
    const horizon = ground - Math.min(120, H * 0.13)
    const pair = stage.pair
    const heavy = pair ? heavier(pair) : 0
    const flight = pair ? flightOf(pair) : null
    const age = calm && stage.dropped < Infinity ? 1e6 : (now - stage.dropped) / 1000
    const after = age - BANG

    const tipped = clamp((age - LAND) / (BANG - LAND)) ** 2
    const swing = after > 0 && after < 2 ? Math.sin(after * 17) * Math.exp(-after * 4) * 0.13 : 0
    const tip = tipped - Math.abs(swing)
    const pans = [0, 1].map((side) => rest + (side === heavy ? 62 : -62) * k * tip)

    // Where the light thing is, and how far up the camera follows it
    let up = 0
    if (flight && after > 0) {
      const part = clamp(after / flight.time)
      up = flight.lost ? flight.apex * (1 - (1 - part) ** 3) : flight.apex * 4 * part * (1 - part)
    }
    let height = Math.max(0, up - (rest - size / 2 - H * 0.42))
    let gone = false
    if (flight?.lost && after > flight.time + LOOK) {
      const back = clamp((after - flight.time - LOOK) / RETURN)
      height *= 1 - smooth(back)
      gone = back === 1
    }

    paintSky(t, horizon, height)
    g.save()
    if (after > 0 && after < 0.5 && !calm) {
      const power = 15 * (1 - after / 0.5)
      g.translate(Math.sin(after * 95) * power, Math.cos(after * 80) * power)
    }
    g.translate(0, height)
    if (height < H) {
      paintGulls(t, horizon)
      paintSea(t, horizon, ground)
      const right = Math.min(W - 16, xs[1] + size * 0.86)
      const end = beside ? W / 2 + 530 : Math.min(W, right + 50)
      paintCrane(girder, ground, W - right, right, end)
      paintQuay(ground)
      const awake = after > 0 && after < (flight?.end ?? 0) + 1.5
      const hop = after > 0 && after < 0.6 ? Math.sin((after / 0.6) * Math.PI) * 16 : 0
      paintScale(xs, pans, ground, rest, k, tip * (heavy ? 1 : -1), t)
      paintCat(end - 118 * nap, girder - 8 - hop, nap, t, awake)
    }
    if (pair) {
      const come = calm ? 1 : clamp((now - stage.came) / 700)
      const lower = (1 - (1 - come) ** 3 - 1) * (girder + size + 60)
      for (const side of [0, 1]) {
        const item = pair[side]
        const model = modelOf(item)
        if (!model) continue
        const big = size * (stage.hover === side && age < 0 ? 1.06 : 1)
        const sway = Math.sin(t * 1.3 + side * 2)
        // It stands on the platform, and then it falls until its foot is on the pan
        const hook = girder + 48 + lower
        const hang = hook + size + 8
        const fall = Math.max(0, age)
        const landing = clamp(fall / LAND) ** 2
        const yaw = Math.sin(t * 0.9 + side * 2.4) * 0.5 * (1 - landing)
        const swinging = calm ? 0 : sway * 0.018 * (1 - landing)
        g.save()
        g.translate(xs[side], girder); g.rotate(swinging); g.translate(-xs[side], -girder)
        if (height < H) paintPlatform(xs[side], girder, hook, hang, size * 0.56, smooth(clamp(fall * 7)), smooth(clamp((fall - 0.12) * 2.6)))
        if (side === heavy || after <= 0) {
          drawModel(g, item, xs[side], hang + (pans[side] - hang) * landing, big, side === heavy && after > 0 ? 0.25 : yaw)
        } else if (!gone) {
          const spin = flight!.lost ? up / 420 : clamp(after / flight!.time)
          const drift = flight!.lost ? Math.sin(after * 1.6) * 16 * clamp(up / 2000) : 0
          // It flies to the middle, so that it is seen well on the way
          const x = xs[side] + (W / 2 - xs[side]) * (flight!.lost ? clamp(up / 1500) : 0)
          const roll = (flight!.lost ? up / 900 : spin * Math.PI * 2 * (flight!.apex > 330 ? 1 : 0)) * (side ? 1 : -1)
          if (up > 60 && after < flight!.time) for (let i = 1; i < 6; i++) dot(g, x, pans[side] - up + size * (0.2 + i * 0.32), size * 0.13 * (1 - i / 7), '#ffffff')
          drawModel(g, item, x, pans[side] - up + drift, size, flight!.lost ? up / 520 + Math.sin(after) * 0.3 : spin * Math.PI * 2 + 0.25, roll)
        }
        g.restore()
      }
    }
    if (!calm) paintBang(xs[heavy], ground, after, k)
    if (!calm && flight && !flight.lost) paintBang(xs[1 - heavy], pans[1 - heavy], after - flight.time, k * 0.45)
    g.restore()
  }

  /** All the models on the shelves of a warehouse. */
  function paintShelves(t: number, shelves: Places['shelves'], calm: boolean) {
    g.fillStyle = shade(g, 0, H, '#2a3566', '#1b2148')
    g.fillRect(0, 0, W, H)
    for (const { id, place: { x, y, w, h } } of shelves) {
      if (y > H || y + h < 0) continue
      const foot = y + h * 0.7
      glow(g, x + w / 2, y + h * 0.36, w * 0.6, '#5f80e0', 0.35)
      box(g, x - 8, foot, w + 16, 11, '#f0a020'); box(g, x - 8, foot, w + 16, 4, '#ffd46a')
      drawModel(g, thing(id), x + w / 2, foot, Math.min(w * 0.72, h * 0.6), calm ? 0.35 : Math.sin(t * 0.9 + x * 0.01 + y * 0.004) * 0.6)
    }
  }

  /** The time stands still for players who do not want motion. */
  function paint(now: number, places: Places, calm: boolean) {
    const t = calm ? 30 : now / 1000
    if (places.shelves.length) paintShelves(t, places.shelves, calm)
    else if (places.sides.length === 2) paintGame(t, now, places, calm)
  }

  return { canvas, resize, paint }
}

