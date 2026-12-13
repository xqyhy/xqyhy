import test from 'node:test'
import assert from 'node:assert/strict'
import { render } from './render-guestbook.mjs'

const blank = '前文\n<!-- guestbook:start -->\n<!-- guestbook:end -->\n后文'
function issue(number, body = '你好') {
  return { number, state: 'OPEN', body, author: { login: 'fox' },
    createdAt: '2026-10-' + String(number).padStart(2, '0') + 'T12:00:00Z' }
}

test('最近六条非空留言按新到旧排列，关闭后移除', () => {
  const items = Array.from({ length: 8 }, (_, i) => issue(i + 1))
  items.push(issue(9, '    '), { ...issue(10), state: 'CLOSED' })
  const full = render(blank, items)
  assert.deepEqual([...full.matchAll(/issues\/(\d+)/g)].map(m => +m[1]), [8,7,6,5,4,3])
  assert.equal(render(full, items), full)
  assert.equal(render(full, []), blank)
})

test('忽略代码块、行内图片和 HTML，留言不能插入链接或覆盖标记', () => {
  const result = render(blank, [issue(3,
    '<a href="bad">你好</a> & [hi](bad) ![图](bad)\n```bad```\n<!-- guestbook:end -->')])
  assert.match(result, /你好 &#38; hi/)
  assert.doesNotMatch(result, /bad/)
  assert.equal(render(result, []), blank)
})

test('长文本保留完整 emoji 和 Windows 换行', () => {
  const crlf = blank.replaceAll('\n', '\r\n')
  const result = render(crlf, [issue(1, '🧑‍💻'.repeat(49))])
  assert.ok(result.includes('🧑‍💻'.repeat(48) + '…'))
  assert.equal(render(result, []), crlf)
})

test('损坏的输入和错误的标记会使工作流失败', () => {
  for (const invalid of [{}, [null], [{ ...issue(1), number: '..' }]]) {
    assert.throws(() => render(blank, invalid))
  }
  for (const invalid of ['', blank + blank, '<!-- guestbook:end --><!-- guestbook:start -->']) {
    assert.throws(() => render(invalid, []))
  }
})
