// Keep the chips at their natural size even when the profile column is narrow.
import { writeFileSync } from 'node:fs'

const colors = ['#CDB4DB', '#FFC8DD', '#FFAFCC', '#BDE0FE', '#A2D2FF']
const groups = [
  ['Python','TypeScript','Rust','Go','C','C++','Bash','Node','Vue','Vite','Tailwind'],
  ['Linux','Docker','Nginx','SQLite','Redis','Git','GitHub Actions','Cloudflare','VSCode','Postman','AstrBot']
]

function row(items, index, dark) {
  let x = 0
  const chips = items.map((name, i) => {
    const color = colors[(i + index * 3) % colors.length]
    const w = 34 + 10 * name.length
    const left = x
    x += w + 12
    return `      <g transform="translate(${left} 0)">
        <rect x="1" y="1" width="${w-2}" height="40" rx="12" fill="${color}" fill-opacity="${dark ? 0.14 : 0.56}" stroke="${dark ? color : '#56446D'}" stroke-opacity="${dark ? 0.55 : 0.16}"/>
        <text x="${w/2}" y="26" fill="${dark ? color : '#36264E'}">${name.toUpperCase()}</text>
      </g>`
  }).join('\n')
  return { width:x, chips }
}

function render(dark) {
  const rows = groups.map((items,i) => row(items,i,dark))
  const lines = groups.flatMap(items => [items.slice(0,6), items.slice(6)])
  const still = lines.map((items,i) => {
    const widths = items.map(name => name.length*9+12)
    let x = (490 - widths.reduce((a,b)=>a+b+5, -5))/2
    return items.map((name,j) => {
      const color = colors[(2*i+j)%colors.length]
      const w = widths[j]
      const left = x
      x += w+5
      return `    <rect x="${left}" y="${i*26+3}" width="${w}" height="22" rx="6" fill="${color}" fill-opacity="${dark?0.18:0.52}"/>
    <text x="${left+w/2}" y="${i*26+19}" fill="${dark?color:'#36264E'}">${name}</text>`
    }).join('\n')
  }).join('\n')
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="100%" height="108" role="img">
  <title>${groups.flat().join(' · ')}</title>
  <style>
    text { font: bold 15px ui-monospace, 'Cascadia Mono', Consolas, monospace; text-anchor:middle; letter-spacing:0.5px }
    .still { display:none }
    .still text { font-size:14px; letter-spacing:0 }
    @keyframes left { to { transform: translateX(-${rows[0].width}px) } }
    @keyframes right { from { transform: translateX(-${rows[1].width}px) } }
    .top { animation: left 19s linear infinite }
    .bottom { animation: right 26s linear infinite }
    @media (prefers-reduced-motion: reduce) {
      .moving { display:none }
      .top, .bottom { animation:none }
      .still { display:block }
    }
  </style>
  <defs>
    <linearGradient id="edge">
      <stop stop-color="white" stop-opacity="0"/>
      <stop offset=".055" stop-color="white"/>
      <stop offset=".945" stop-color="white"/>
      <stop offset="1" stop-color="white" stop-opacity="0"/>
    </linearGradient>
    <mask id="fade" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
      <rect width="100%" height="100%" fill="url(#edge)"/>
    </mask>
    <g id="first">
${rows[0].chips}
    </g>
    <g id="second">
${rows[1].chips}
    </g>
  </defs>
  <g class="moving" mask="url(#fade)">
    <g class="top">
      <use xlink:href="#first" y="6"/>
      <use xlink:href="#first" x="${rows[0].width}" y="6"/>
      <use xlink:href="#first" x="${rows[0].width*2}" y="6"/>
    </g>
    <g class="bottom">
      <use xlink:href="#second" y="60"/>
      <use xlink:href="#second" x="${rows[1].width}" y="60"/>
      <use xlink:href="#second" x="${rows[1].width*2}" y="60"/>
    </g>
  </g>
  <svg class="still" width="100%" height="108" viewBox="0 0 490 108">
${still}
  </svg>
</svg>
`
}

for (const theme of ['light','dark']) {
  writeFileSync(new URL('../assets/marquee-' + theme + '.svg', import.meta.url), render(theme === 'dark'))
}
