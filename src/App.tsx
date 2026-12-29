import { useEffect, useState } from 'react'
import { pairsOn, ROUNDS, today } from './daily'
import { Harbour } from './Harbour'
import { countGame, isDone, loadHits, loadStats, saveHits } from './record'
import { Results } from './Results'
import { Round } from './Round'
import { THINGS, weigh } from './things'
import { useHanging } from './useHanging'

type View = 'start' | 'models' | 'results' | number

export default function App() {
  const [day, setDay] = useState(today)
  const [hits, setHits] = useState(() => loadHits(day))
  const [stats, setStats] = useState(() => loadStats(day))
  const [view, setView] = useState<View>(isDone(hits) ? 'results' : 'start')
  const pairs = pairsOn(day)

  function start() {
    // The page may have been open since yesterday
    const next = today()
    const saved = loadHits(next)
    setDay(next)
    setHits(saved)
    setStats(loadStats(next))
    setView(isDone(saved) ? 'results' : saved.length)
  }

  function answer(hit: boolean) {
    const next = [...hits, hit]
    setHits(next)
    saveHits(day, next)
    if (isDone(next)) setStats(countGame(day, next.filter(Boolean).length))
  }

  function replay() {
    saveHits(day, [])
    start()
  }

  return (
    <div className="app">
      <Harbour />
      {view === 'start' && (
        <Start day={day} streak={stats.streak} begun={hits.length > 0} onStart={start} onModels={() => setView('models')} />
      )}
      {view === 'models' && <Models onBack={() => setView(isDone(hits) ? 'results' : 'start')} />}
      {typeof view === 'number' && (
        <Round
          key={`${day} ${view}`}
          pair={pairs[view]}
          hits={hits}
          onAnswer={answer}
          onNext={() => setView(view + 1 < ROUNDS ? view + 1 : 'results')}
        />
      )}
      {view === 'results' && (
        <Results day={day} pairs={pairs} hits={hits} stats={stats} onNewDay={start} onReplay={replay} />
      )}
    </div>
  )
}

type StartProps = { day: number; streak: number; begun: boolean; onStart: () => void; onModels: () => void }

function Start({ day, streak, begun, onStart, onModels }: StartProps) {
  useHanging('cloud', 'boeing')
  return (
    <main>
      <header className="top">
        <h1 className="title">Heavyish</h1>
        <p>Which is heavier? {ROUNDS} new pairs every day, and they get harder.</p>
      </header>
      <div className="bottom">
        <div className="sides" aria-hidden="true">
          <span className="box" />
          <span className="box" />
        </div>
        <button type="button" className="go" onClick={onStart}>
          {begun ? 'Continue' : 'Play'} game #{day}
        </button>
        <p className="line">
          {streak > 0 ? `Your streak: ${streak} ${streak === 1 ? 'day' : 'days'}` : 'Everyone gets the same pairs.'}
        </p>
        {/* Only on the own computer: the weights would give the answers away */}
        {import.meta.env.DEV && (
          <button type="button" className="plain" onClick={onModels}>
            See all {THINGS.length} models (test)
          </button>
        )}
      </div>
    </main>
  )
}

function Models({ onBack }: { onBack: () => void }) {
  useEffect(() => {
    scrollTo(0, 0)
  }, [])
  return (
    <main className="models">
      <header>
        <h1>All {THINGS.length} models</h1>
        <button type="button" className="go" onClick={onBack}>
          Back
        </button>
      </header>
      <ul>
        {THINGS.map(({ id, name, weight }) => (
          <li key={id} className="shelf" data-id={id}>
            <strong>{name}</strong>
            <span>{weigh(weight)}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}
