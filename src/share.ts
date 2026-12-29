/** One sign per pair, without giving away the answers. */
export function shareText(day: number, hits: boolean[]): string {
  const signs = hits.map((hit) => (hit ? '🟩' : '🟥')).join('')
  const lines = [`Heavyish #${day}: ${hits.filter(Boolean).length}/${hits.length} ⚖️`, signs]
  if (!import.meta.env.DEV) lines.push(location.origin + location.pathname)
  return lines.join('\n')
}

/** Opens the share sheet on phones and copies the text on computers. */
export async function share(text: string): Promise<'shared' | 'copied' | 'failed'> {
  if (matchMedia('(pointer: coarse)').matches && navigator.share) {
    try {
      await navigator.share({ text })
      return 'shared'
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'shared'
    }
  }
  try {
    await navigator.clipboard.writeText(text)
    return 'copied'
  } catch {
    return 'failed'
  }
}
