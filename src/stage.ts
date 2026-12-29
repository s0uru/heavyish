import type { Thing } from './things'

/** What the game tells the painted harbour. The harbour reads it before every frame. */
export const stage = {
  pair: null as [Thing, Thing] | null,
  /** When the pair came, in milliseconds of performance.now(). */
  came: 0,
  /** When the cranes let go. It is Infinity while the player is choosing. */
  dropped: Infinity,
  /** The side under the pointer: 0, 1 or nothing. */
  hover: -1,
}

/** In seconds after the cranes let go: both things land, and then the scale hits the ground. */
export const LAND = 0.5
export const BANG = 0.68

export type Flight = {
  /** How high the light thing flies, in pixels of the page. */
  apex: number
  /** Whether it is too light to ever come back. */
  lost: boolean
  /** How long it flies, or how long it goes up if it is lost. */
  time: number
  /** When the answer is over, counted from BANG. */
  end: number
}

/** A pause high above, and the way of the camera back to the ground. */
export const LOOK = 1.2
export const RETURN = 1.3

export function flightOf([a, b]: [Thing, Thing]): Flight {
  const ratio = Math.max(a.weight / b.weight, b.weight / a.weight)
  const apex = Math.min(5600, 170 + 950 * Math.log10(ratio))
  const lost = ratio > 15
  const time = lost ? 1.3 + apex / 2200 : 1.1 + apex / 900
  return { apex, lost, time, end: lost ? time + LOOK + RETURN : time + 0.3 }
}

export const ratioOf = ([a, b]: [Thing, Thing]) => Math.max(a.weight / b.weight, b.weight / a.weight)
export const heavier = ([a, b]: [Thing, Thing]) => (a.weight > b.weight ? 0 : 1)
