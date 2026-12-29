// Collects the drawings named in src/things.ts into src/art.json
import { readFileSync, writeFileSync } from 'node:fs'
import { THINGS } from '../src/things.ts'
import { DRAWINGS } from './drawings.ts'

const { icons } = JSON.parse(readFileSync('node_modules/@iconify-json/fluent-emoji-flat/icons.json', 'utf8')) as {
  icons: Record<string, { body: string }>
}
const art: Record<string, string> = {}
for (const part of new Set(THINGS.flatMap((thing) => thing.parts))) {
  const body = DRAWINGS[part] ?? icons[part]?.body
  if (!body) {
    console.error(`No drawing for: ${part}`)
    process.exitCode = 1
  }
  art[part] = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 32 32">${body}</svg>`
}
writeFileSync('src/art.json', JSON.stringify(art, null, 1))
console.log(`${THINGS.length} things, ${Object.keys(art).length} drawings saved`)
