import { useEffect } from 'react'
import { stage } from './stage'
import { thing } from './things'

/** Two things that only hang there, on the screens without a question. */
export function useHanging(left: string, right: string) {
  useEffect(() => {
    stage.pair = [thing(left), thing(right)]
    stage.came = performance.now()
    stage.dropped = Infinity
    stage.hover = -1
  }, [left, right])
}
