// Build the two self-contained SVGs with Node. Keep source logos in tech-logos.json.
import { readFileSync, writeFileSync } from 'node:fs'

const source = JSON.parse(readFileSync(new URL('tech-logos.json', import.meta.url), 'utf8'))
const groups = [
  [
    ['python', 'Python'], ['typescript', 'TypeScript'], ['rust', 'Rust'], ['go', 'Go'],
    ['c', 'C'], ['cplusplus', 'C++'], ['bash', 'Bash'], ['nodejs', 'Node.js'],
    ['vuejs', 'Vue'], ['vitejs', 'Vite'], ['tailwindcss', 'Tailwind CSS']
  ],
  [
    ['linux', 'Linux'], ['docker', 'Docker'], ['nginx', 'Nginx'], ['sqlite', 'SQLite'],
    ['redis', 'Redis'], ['git', 'Git'], ['githubactions', 'GitHub Actions'],
    ['cloudflare', 'Cloudflare'], ['vscode', 'VS Code'], ['postman', 'Postman'], ['astrbot', 'AstrBot']
  ]
]

const pitch = 108
const rowHeight = 98
const sizes = { go: 61, cloudflare: 58, tailwindcss: 54, docker: 55, astrbot: 55, sqlite: 50, nginx: 49 }

// Prefix paint servers and masks. The original icons reuse short IDs like "a".
function symbol(id, dark) {
  const svg = source.logos[id]
  if (!svg || !/^[a-z0-9]+$/.test(id)) throw new Error('Missing logo: ' + id)
  const viewBox = svg.match(/viewBox="([^"]+)"/)[1]
  const body = svg.replace(/^<svg[^>]*>|<\/svg>$/g, '')
    .replace(/\bid="([^"]+)"/g, `id="${id}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${id}-$1)`)
  // Only the monochrome Rust gear needs a light fill on a dark background.
  const ink = dark && id === 'rust' ? '#EFFBF9' : '#152D3C'
  return `    <symbol id="logo-${id}" viewBox="${viewBox}" fill="${ink}">${body}</symbol>`
}

function tiles(items, dark) {
  return items.map(([id,name], i) => {
    const size = sizes[id] ?? 44
    const compact = name.length > 11 ? ' font-size="12"' : ''
    const pale = dark && ['linux','bash','sqlite'].includes(id)
    return `      <g transform="translate(${i*pitch} 0)">
        <rect x="4" y="2" width="100" height="90" rx="14" fill="url(#tile)" stroke="${dark ? '#254252' : '#DBE9ED'}"/>
        ${pale ? '<rect x="28" y="7" rx="12" width="52" height="52" fill="#E8F4F6"/>' : ''}
        <use xlink:href="#logo-${id}" x="${(pitch-size)/2}" y="${33-size/2}" width="${size}" height="${size}"/>
        <text x="54" y="78"${compact}>${name}</text>
      </g>`
  }).join('\n')
}

function track(items, index) {
  // Three copies cover a full cycle at profile widths up to two complete rows.
  const length = items.length * pitch
  const copies = [0,1,2].map(i =>
    `      <use xlink:href="#row-${index}" x="${length*i}"/>`
  ).join('\n')
  return `    <g transform="translate(0 ${4+index*rowHeight})">
      <g class="track track-${index}">
${copies}
      </g>
    </g>`
}

function render(dark) {
  const items = groups.flat()
  const symbols = [...new Set(items.map(([id])=>id))].map(id=>symbol(id,dark))
  const rows = groups.map((row,i)=>`    <g id="row-${i}">\n${tiles(row,dark)}\n    </g>`)
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="100%" height="${rowHeight*2+4}" role="img">
  <title>${items.map(([,name])=>name).join(' · ')}</title>
  <!-- Devicon v2.17.0: ${source.devicon}
${source.license}

AstrBot icon: ${source.astrbot} -->
  <style>
    text { fill:${dark?'#F0FBFD':'#123448'}; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; font-weight:600; text-anchor:middle }
    @keyframes west { from { transform:translateX(0) } to { transform:translateX(-${pitch*groups[0].length}px) } }
    @keyframes east { from { transform:translateX(-${pitch*groups[1].length}px) } to { transform:translateX(0) } }
    .track-0 { animation:west 19s linear infinite }
    .track-1 { animation:east 26s linear infinite }
    @media (prefers-reduced-motion:reduce) {
      .track-0 { animation-duration:48s }
      .track-1 { animation-duration:56s }
    }
  </style>
  <defs>
    <linearGradient id="tile" x2="0" y2="1">
      <stop stop-color="${dark?'#162E3C':'#FFFFFF'}"/>
      <stop offset="1" stop-color="${dark?'#0F202F':'#F1F9FB'}"/>
    </linearGradient>
    <linearGradient id="edge">
      <stop stop-color="white" stop-opacity=".14"/>
      <stop offset=".04" stop-color="white"/>
      <stop offset=".96" stop-color="white"/>
      <stop offset="1" stop-color="white" stop-opacity=".14"/>
    </linearGradient>
    <mask id="fade" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
      <rect width="100%" height="100%" fill="url(#edge)"/>
    </mask>
${symbols.join('\n')}
${rows.join('\n')}
  </defs>
  <g mask="url(#fade)" font-size="13.5">
${groups.map(track).join('\n')}
  </g>
</svg>
`
}

for (const theme of ['light','dark']) {
  writeFileSync(new URL('../assets/marquee-' + theme + '.svg', import.meta.url), render(theme === 'dark'))
}
