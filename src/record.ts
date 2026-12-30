import { pairsOn, ROUNDS } from './daily'

export type Stats = { played: number; best: number; streak: number; lastDay: number }

const GAME = 'heavyish:game'
const STATS = 'heavyish:record'

export const isDone = (hits: boolean[]) => hits.length === ROUNDS

const pairIds = (day: number) => pairsOn(day).map(([a, b]) => `${a.id} ${b.id}`).join()

/** The hits belong to their pairs. When an update of the page changes the pairs, the day starts again. */
export function loadHits(day: number): boolean[] {
  const saved = load<{ day: number; hits: boolean[]; pairs?: string }>(GAME)
  return saved?.day === day && saved.pairs === pairIds(day) ? saved.hits : []
}

export function saveHits(day: number, hits: boolean[]) {
  save(GAME, { day, hits, pairs: pairIds(day) })
}

/** The streak is over when a whole day was skipped. */
export function loadStats(day: number): Stats {
  const stats = load<Stats>(STATS) ?? { played: 0, best: 0, streak: 0, lastDay: -1 }
  return stats.lastDay >= day - 1 ? stats : { ...stats, streak: 0 }
}

export function countGame(day: number, score: number): Stats {
  const stats = loadStats(day)
  if (stats.lastDay === day) return stats
  const next = {
    played: stats.played + 1,
    best: Math.max(stats.best, score),
    streak: stats.streak + 1,
    lastDay: day,
  }
  save(STATS, next)
  return next
}

function load<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Without storage the game lasts until the page is closed
  }
}
