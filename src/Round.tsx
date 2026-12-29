import { useEffect, useRef, useState } from 'react'
import { ROUNDS } from './daily'
import type { Pair } from './daily'
import { BANG, flightOf, heavier, ratioOf, stage } from './stage'
import { times, weigh } from './things'

const still = matchMedia('(prefers-reduced-motion: reduce)')

type RoundProps = { pair: Pair; hits: boolean[]; onAnswer: (hit: boolean) => void; onNext: () => void }

export function Round({ pair, hits, onAnswer, onNext }: RoundProps) {
  const [picked, setPicked] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  const counter = useRef<HTMLElement>(null)
  const heavy = heavier(pair)
  const ratio = ratioOf(pair)
  const locked = picked !== null
  const right = picked === heavy

  useEffect(() => {
    stage.pair = pair
    stage.came = performance.now()
    stage.dropped = Infinity
    stage.hover = -1
  }, [pair])

  function pick(side: number) {
    if (locked) return
    setPicked(side)
    stage.dropped = performance.now()
    onAnswer(side === heavy)
  }

  useEffect(() => {
    if (!locked) return
    const { time, end, lost } = flightOf(pair)
    const finish = setTimeout(() => setDone(true), still.matches ? 0 : (BANG + end) * 1000)
    let frame = 0
    // The number climbs together with the light thing
    function count(now: number) {
      const part = Math.max(0, Math.min(1, ((now - stage.dropped) / 1000 - BANG) / (lost ? time : time / 2)))
      if (counter.current) counter.current.textContent = part > 0 ? times(ratio ** (1 - (1 - part) ** 3)) : ''
      if (part < 1) frame = requestAnimationFrame(count)
    }
    if (!still.matches) frame = requestAnimationFrame(count)
    return () => {
      clearTimeout(finish)
      cancelAnimationFrame(frame)
    }
  }, [locked, pair, ratio])

  useEffect(() => {
    if (locked) return
    const press = ({ key }: KeyboardEvent) => {
      if (key === 'ArrowLeft') pick(0)
      if (key === 'ArrowRight') pick(1)
    }
    addEventListener('keydown', press)
    return () => removeEventListener('keydown', press)
  })

  const state = done ? 'told' : locked ? 'flying' : 'open'
  return (
    <main className={state}>
      <header className="top">
        <p className="marks" aria-label={`Pair ${done || !locked ? hits.length + (locked ? 0 : 1) : hits.length} of ${ROUNDS}`}>
          {Array.from({ length: ROUNDS }, (_, index) => {
            // The mark of this pair waits until the scale has shown the answer
            const known = index < hits.length - (locked && !done ? 1 : 0)
            const now = index === hits.length - (locked ? 1 : 0)
            return <i key={index} className={known ? (hits[index] ? 'hit' : 'miss') : now ? 'now' : ''} />
          })}
        </p>
        <h1 role="status">{done ? (right ? 'You got it!' : 'Nope!') : 'Which is heavier?'}</h1>
      </header>
      {locked && !done && (
        <p className="counter" aria-hidden="true">
          <strong ref={counter} />
        </p>
      )}
      <div className="bottom">
        <div className="sides">
          {pair.map((item, side) => (
            <button
              key={item.id}
              type="button"
              className={`box side${side}${picked === side ? ' picked' : ''}${done && side === heavy ? ' heavy' : ''}`}
              disabled={locked}
              onClick={() => pick(side)}
              onPointerEnter={() => (stage.hover = side)}
              onPointerLeave={() => (stage.hover = -1)}
            >
              <span>{item.name}</span>
              <small>{done ? weigh(item.weight) : locked ? '\u00a0' : side ? 'Press →' : 'Press ←'}</small>
            </button>
          ))}
        </div>
        <div className="after">
          {done && (
            <>
              <p>
                <strong>{times(ratio)}</strong> heavier
              </p>
              <button type="button" className="go" autoFocus onClick={onNext}>
                {hits.length < ROUNDS ? 'Next pair' : 'See your score'}
              </button>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
