// Render the newest open issues selected by the maintainer with the guestbook label.
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const start = '<!-- guestbook:start -->'
const end = '<!-- guestbook:end -->'
const segments = new Intl.Segmenter('zh', {granularity: 'grapheme'})

function excerpt(body) {
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069\s]+/gu, ' ')
    .trim()
  let text = '', length = 0
  for (const {segment} of segments.segment(plain)) {
    if (++length > 48) return text + '…'
    text += segment
  }
  return text
}

// Only the template may contain HTML or Markdown. Issue text is plain text.
function escapeText(value) {
  return value.replace(/[&<>"']/g, ch => '&#' + ch.codePointAt(0) + ';')
}

export function render(readme, issues) {
  if (readme.split(start).length !== 2 || readme.split(end).length !== 2 ||
      readme.indexOf(start) >= readme.indexOf(end)) {
    throw new Error('README 中需要一对顺序正确的 guestbook 标记')
  }
  if (!Array.isArray(issues) || issues.some(i =>
    !Number.isSafeInteger(i?.number) || i.number < 1 ||
    typeof i.body !== 'string' || typeof i.createdAt !== 'string' ||
    !['OPEN','CLOSED'].includes(i.state))) {
    throw new Error('留言数据格式不正确，保留原有内容')
  }

  const lines = []
  const open = issues.filter(i => i.state === 'OPEN')
    .sort((a,b) => b.createdAt.localeCompare(a.createdAt))
  for (const i of open) {
    const text = excerpt(i.body)
    if (!text) continue
    const url = 'https://github.com/xqyhy/xqyhy/issues/' + i.number
    const name = escapeText(i.author?.login || 'ghost')
    lines.push('<li><a href="' + url + '">@' + name + '</a>　' + escapeText(text) + '</li>')
    if (lines.length === 6) break
  }
  const nl = readme.includes('\r\n') ? '\r\n' : '\n'
  const block = lines.length ? ['<ul>', ...lines, '</ul>'].join(nl) + nl : ''
  return readme.slice(0, readme.indexOf(start) + start.length) + nl +
    block + readme.slice(readme.indexOf(end))
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const file = new URL('../README.md', import.meta.url)
  const readme = readFileSync(file, 'utf8')
  const issues = JSON.parse(readFileSync(process.argv[2] || 'issues.json', 'utf8'))
  const next = render(readme, issues)
  if (next !== readme) writeFileSync(file, next)
}
