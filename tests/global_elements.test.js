const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')

const sourcePath = path.join(__dirname, '../web/globalElements.js')

function loadGlobalElements(component) {
  const source = fs.readFileSync(sourcePath, 'utf8')
  const moduleSource = source
    .replace(/^import Hud from ['"]\.\/Hud\.vue['"]\s*$/m, 'const Hud = component')
    .replace(/^export default/m, 'return')
  assert.notEqual(moduleSource, source, 'expected to transform the component import and default export')
  return new Function('component', moduleSource)(component)
}

test('registers the HUD as visible and positionable with its default layout', () => {
  const component = { name: 'Hud' }
  const [hud] = loadGlobalElements(component)

  assert.equal(hud.name, 'hud')
  assert.equal(hud.component, component)
  assert.equal(hud.defaultVisible, true)
  assert.equal(hud.positionable, true)
  assert.deepEqual(hud.defaultLayout, { x: 34, y: 968, width: 360, align: 'left' })
})
