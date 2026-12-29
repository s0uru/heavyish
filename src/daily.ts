import { ratioOf } from './stage'
import { THINGS } from './things'
import type { Thing } from './things'

export type Pair = [Thing, Thing]

const DAY = 864e5
/** The day of game number 1. */
const FIRST_DAY = Date.UTC(2026, 11, 29) / DAY

/**
 * How many times heavier one thing of each pair is, at least and at most. The day starts with a
 * thing that flies into space, and then the pairs get closer and closer.
 */
const STEPS = [[1e4, 1e6], [40, 400], [15, 60], [8, 20], [6, 12], [4.5, 8], [3.5, 6], [3, 4.5], [2.5, 3.8], [1.8, 3.2]]
export const ROUNDS = STEPS.length
/** So many pairs of a day should have a pile or something too big to know its weight by heart. */
const HARD_PAIRS = 7
/** For so many days a thing does not come back, or a shorter time if there are not enough others. */
const REST = 10
const SHORT_REST = 4
/** So many days are made together. */
const CYCLE = 60
const GROUPS = 4

/** The number of today's game. It changes at midnight on the clock of the player. */
export function today(): number {
  const now = new Date()
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY - FIRST_DAY + 1
}

export function untilTomorrow(): number {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime()
}

const isHard = ({ parts, weight }: Thing) => parts.length > 1 || weight >= 1e5

/** A rough weight needs a bigger difference, so that nobody can argue about the answer. */
const isFair = ([a, b]: Pair) => ratioOf([a, b]) >= Math.max(a.margin, b.margin)

/** Every pair that is a good question, mixed. */
function makePairs(): Pair[] {
  const pairs: Pair[] = []
  THINGS.forEach((a, index) => {
    for (const b of THINGS.slice(index + 1)) {
      // A cow against a hundred cows is no question
      if (isFair([a, b]) && !a.parts.some((part) => b.parts.includes(part))) pairs.push([a, b])
    }
  })
  return shuffle(pairs, seeded(100))
}

let everyPair: Pair[] | undefined
let known: { cycle: number; days: Pair[][] } = { cycle: -1, days: [] }

/**
 * The same pairs for everyone on that day. All days of a cycle are made together, so that nothing
 * comes back too soon. Changing things.ts changes the pairs of every day.
 */
export function pairsOn(day: number): Pair[] {
  const cycle = Math.floor((day - 1) / CYCLE)
  if (known.cycle !== cycle) known = { cycle, days: makeCycle(cycle) }
  return known.days[day - 1 - cycle * CYCLE]
}

function makeCycle(cycle: number): Pair[][] {
  everyPair ??= makePairs()
  // Dealt out like cards, so that a pair comes back only after months
  const dealt = everyPair.filter((_, index) => index % GROUPS === cycle % GROUPS)
  const all = STEPS.map(([least, most]) => dealt.filter((pair) => ratioOf(pair) >= least && ratioOf(pair) <= most))
  const random = seeded(cycle + 1)
  const last = new Map<string, number>()
  const used = new Set<string>()
  return Array.from({ length: CYCLE }, (_, day) => {
    const hard = shuffle(STEPS.map((_, step) => step < HARD_PAIRS), random)
    return all.map((pairs, step) => {
      const from = Math.floor(random() * pairs.length)
      function find(rest: number, onlyHard: boolean): Pair | undefined {
        for (let i = 0; i < pairs.length; i++) {
          const pair = pairs[(from + i) % pairs.length]
          const free = pair.every(({ id }) => day - (last.get(id) ?? -99) > rest)
          if (free && !used.has(pair[0].id + pair[1].id) && (!onlyHard || pair.some(isHard))) return pair
        }
      }
      const [a, b] =
        (hard[step] && (find(REST, true) ?? find(SHORT_REST, true))) || (find(REST, false) ?? find(SHORT_REST, false) ?? find(0, false) ?? pairs[from])
      used.add(a.id + b.id)
      for (const { id } of [a, b]) last.set(id, day)
      return random() < 0.5 ? [a, b] : [b, a]
    })
  })
}

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/** Random numbers that are the same on every computer (mulberry32). */
function seeded(seed: number): () => number {
  let state = Math.imul(seed, 0x9e3779b9)
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 2 ** 32
  }
}
