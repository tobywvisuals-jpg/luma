import { readFileSync } from 'node:fs'
import { Script, runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'
import test from 'node:test'

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1])
for (const script of scripts) new Script(script)
// Keep the browser build self-contained. Load the actual maths without starting the UI.
const ui = scripts.at(-1)
const functions = ['result', 'needed', 'burstCalc'].map(name => {
  const start = ui.indexOf('function ' + name + '(')
  assert.ok(start >= 0, name)
  return ui.slice(start, ui.indexOf('\n}', start) + 2)
})
const sizes = ui.match(/sizes=(\[[\d,]+\])/)[1]
const { result, needed, burstCalc } = runInNewContext(
  ['const sizes=' + sizes, ...functions, '({result, needed, burstCalc})'].join('\n')
)

test('128 GB at 400 Mb/s gives 42m 40s before overhead', () => {
  assert.equal(result(128, 400, 0, true), 2560)
  assert.equal(result(128, 400, 10, true), 2304)
})
test('photo counts round down and respect camera limits', () => {
  assert.equal(result(64, 30, 0, false), 2133)
  assert.equal(result(64, 30, 0, false, 999), 999)
})
test('card selection accounts for reserve and impossible targets', () => {
  assert.equal(needed(40, 400, 0, true).best, 128)
  assert.equal(needed(40, 400, 10, true).best, 256)
  assert.equal(needed(1000, 30, 0, false, 999).best, undefined)
})
test('burst backlog drains at the sustained write speed', () => {
  const burst = burstCalc(10, 20, 100, 30)
  assert.equal(burst.backlog, 300)
  assert.equal(burst.clear, 3)
  assert.equal(burstCalc(10, 20, 250, 30).backlog, 0)
})
