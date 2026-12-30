/* Puts the finished words into each page, so search engines and slow phones get them without waiting for the script. */
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
const { pages } = await import('./.ssr/server.js')
for (const [name, body] of Object.entries(pages)) {
  const file = `../${name}.html`, html = readFileSync(file, 'utf8')
  if (!html.includes('<!--app-->')) throw new Error(`${name}.html has no <!--app--> mark`)
  writeFileSync(file, html.replace('<!--app-->', () => body))
}
rmSync('.ssr', { recursive: true })
