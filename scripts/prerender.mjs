import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resume, resumePlainText, siteUrl } from '../src/data/resume.js'

const distIndex = new URL('../dist/index.html', import.meta.url)
const serverEntry = pathToFileURL(new URL('../dist-ssr/entry-server.js', import.meta.url).pathname)

const { render } = await import(serverEntry.href)
const appHtml = await render()
const html = await readFile(distIndex, 'utf8')

const open = '<div id="app">'
const start = html.indexOf(open)
const end = html.lastIndexOf('</div>')
if (start === -1 || end < start) {
  throw new Error('Could not find the #app root in dist/index.html')
}

const prerendered = `${html.slice(0, start + open.length)}${appHtml}${html.slice(end)}`
if (!prerendered.includes(resume.name) || !prerendered.includes('Summary')) {
  throw new Error('Prerendered HTML is missing resume content')
}

await writeFile(distIndex, prerendered)

const plain = resumePlainText()
await writeFile(new URL('../dist/resume.txt', import.meta.url), plain)
await writeFile(
  new URL('../dist/resume.json', import.meta.url),
  `${JSON.stringify({ url: siteUrl, ...resume }, null, 2)}\n`,
)
await writeFile(
  new URL('../dist/llms.txt', import.meta.url),
  `# ${resume.name}\n\n> ${resume.title} in ${resume.location}.\n\n${plain}\nCanonical page: ${siteUrl}/\nPlain-text resume: ${siteUrl}/resume.txt\n`,
)

await mkdir(new URL('../dist/', import.meta.url), { recursive: true })
