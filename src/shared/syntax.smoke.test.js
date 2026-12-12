// Owner: Sarwar (S13 production build readiness). A quick check that every source file is well formed, WITHOUT installing anything.
// .js files are parsed by Node itself (a real syntax check). .jsx files cannot be parsed without the build tools, so they get a
// weaker check: brackets balance and every tag that opens also closes. `npm run build` remains the real test.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
const all = walk(SRC)
const rel = (f) => path.relative(SRC, f).replaceAll('\\', '/')

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1').replace(/`(?:\\.|[^`\\])*`/g, '``')
  .replace(/'(?:\\.|[^'\\\n])*'/g, "''").replace(/"(?:\\.|[^"\\\n])*"/g, '""')
function balanced(text) {
  const pairs = { ')': '(', ']': '[', '}': '{' }, stack = []
  for (const ch of strip(text)) {
    if ('([{'.includes(ch)) stack.push(ch)
    else if (pairs[ch] && stack.pop() !== pairs[ch]) return false
  }
  return stack.length === 0
}
const VOID = new Set(['img', 'input', 'br', 'hr', 'meta', 'link'])
function tagProblems(text) {
  const t = strip(text).replaceAll('=>', '=_').replace(/ [<>]=? /g, ' _ ')
    .replace(/\{<[A-Za-z](?:[^{}]|\{[^{}]*\})*?\/>\}/g, '{}')       // an element used as an attribute value, like element={<Layout nav={nav} />}
  const open = {}, close = {}
  for (const m of t.matchAll(/<(\/?)([A-Za-z][A-Za-z0-9.]*)\b[^<>]*?(\/?)>/g)) {
    const [, closing, name, selfClose] = m
    if (VOID.has(name) || selfClose) continue
    const bucket = closing ? close : open
    bucket[name] = (bucket[name] || 0) + 1
  }
  return [...new Set([...Object.keys(open), ...Object.keys(close)])].filter((n) => (open[n] || 0) !== (close[n] || 0))
}

test('every .js file is valid JavaScript (checked by Node)', () => {
  const js = all.filter((f) => f.endsWith('.js'))
  assert.ok(js.length > 40)
  for (const f of js) assert.doesNotThrow(() => execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }), rel(f))
})
test('every .jsx file has balanced brackets', () => {
  const jsx = all.filter((f) => f.endsWith('.jsx')); assert.ok(jsx.length > 60)
  for (const f of jsx) assert.ok(balanced(fs.readFileSync(f, 'utf8')), `${rel(f)}: brackets do not balance`)
})
test('every .jsx file closes the tags it opens', () => {
  for (const f of all.filter((x) => x.endsWith('.jsx'))) assert.deepEqual(tagProblems(fs.readFileSync(f, 'utf8')), [], rel(f))
})
test('the checks themselves can fail', () => {
  assert.equal(balanced('function a() { return (1 }'), false); assert.equal(balanced('const a = { b: [1, 2] }'), true)
  assert.deepEqual(tagProblems('<Card><p>text</Card>'), ['p']); assert.deepEqual(tagProblems('<Card><p>text</p><img src="x" /></Card>'), [])
  assert.deepEqual(tagProblems('<A onClick={() => go()}>x</A>'), []); assert.deepEqual(tagProblems('<A disabled={n > 0}>x</A>'), [])
  assert.deepEqual(tagProblems('<Route element={<Layout nav={nav} />}><X /></Route>'), [])          // the shape that fooled the first version
  assert.deepEqual(tagProblems('<Route element={<Layout />}><X />'), ['Route'])                      // and a real missing closing tag is still found
})
test('every import in the source points at a file that exists', () => {
  for (const f of all.filter((x) => /\.jsx?$/.test(x))) {
    for (const m of fs.readFileSync(f, 'utf8').matchAll(/(?:from|import)\s+['"](\.[^'"]+)['"]/g)) {
      if (m[1].endsWith('.css')) continue
      assert.ok(fs.existsSync(path.resolve(path.dirname(f), m[1])), `${rel(f)} imports ${m[1]} which does not exist`)
    }
  }
})
