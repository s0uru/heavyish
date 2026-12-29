import { useEffect, useState } from 'react'
import { today, untilTomorrow } from './daily'
import type { Pair } from './daily'
import type { Stats } from './record'
import { share, shareText } from './share'
import { heavier, ratioOf } from './stage'
import { times, weigh } from './things'
import type { Thing } from './things'
import { useHanging } from './useHanging'

const SHARE_TEXT = { idle: 'Share your score', shared: 'Share your score', copied: 'Copied!', failed: 'Could not copy' }

type ResultsProps = {
  day: number
  pairs: Pair[]
  hits: boolean[]
  stats: Stats
  onNewDay: () => void
  onReplay: () => void
}

export function Results({ day, pairs, hits, stats, onNewDay, onReplay }: ResultsProps) {
  useHanging('sun', 'trophy')
  const [shared, setShared] = useState<keyof typeof SHARE_TEXT>('idle')
  return (
    <main className="results">
      <header className="top">
        <h1 className="title">
          {hits.filter(Boolean).length} of {hits.length}
        </h1>
        <p>
          Game #{day} · Streak {stats.streak} · Played {stats.played} · Best {stats.best}
        </p>
      </header>
      <div className="bottom">
        <div className="sides" aria-hidden="true">
          <span className="box" />
          <span className="box" />
        </div>
        <button type="button" className="go" onClick={async () => setShared(await share(shareText(day, hits)))}>
          <span aria-live="polite">{SHARE_TEXT[shared]}</span>
        </button>
        <Next day={day} onNewDay={onNewDay} onReplay={onReplay} />
      </div>
      <ol className="answers">
        {pairs.map((pair, index) => {
          const heavy = heavier(pair)
          return (
            <li key={pair[0].id} className={hits[index] ? 'hit' : 'miss'}>
              <Weight item={pair[heavy]} />, {times(ratioOf(pair))} heavier than <Weight item={pair[1 - heavy]} />
              <span className="mark">{hits[index] ? 'Right' : 'Wrong'}</span>
            </li>
          )
        })}
      </ol>
      <p className="line about">Weights are typical ones, and the huge ones are estimates.</p>
    </main>
  )
}

/** The name with the weight, and a link to the place where the weight can be checked. */
function Weight({ item }: { item: Thing }) {
  const name = item.name[0].toLowerCase() + item.name.slice(1)
  return (
    <span>
      <strong>{name}</strong> (
      {item.article ? (
        <a href={`https://en.wikipedia.org/wiki/${item.article.replaceAll(' ', '_')}`} target="_blank" rel="noreferrer">
          {weigh(item.weight)}
        </a>
      ) : (
        weigh(item.weight)
      )}
      )
    </span>
  )
}

/** Counts down to the next pairs, then lets the player start them. */
function Next({ day, onNewDay, onReplay }: Pick<ResultsProps, 'day' | 'onNewDay' | 'onReplay'>) {
  const [left, setLeft] = useState(untilTomorrow)

  useEffect(() => {
    const timer = setInterval(() => setLeft(untilTomorrow()), 1000)
    return () => clearInterval(timer)
  }, [])

  if (today() !== day) {
    return (
      <button type="button" className="plain" onClick={onNewDay}>
        Play today's pairs
      </button>
    )
  }
  const seconds = Math.floor(left / 1000)
  const time = [seconds / 3600, (seconds / 60) % 60, seconds % 60]
    .map((part) => String(Math.floor(part)).padStart(2, '0'))
    .join(':')
  return (
    <>
      <p className="line">
        Next pairs in <time>{time}</time>
      </p>
      {/* Only on the own computer, for trying changes: players get one game a day */}
      {import.meta.env.DEV && (
        <button type="button" className="plain" onClick={onReplay}>
          Play again (test)
        </button>
      )}
    </>
  )
}
