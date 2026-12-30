import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { Resvg } from '@resvg/resvg-js'

const sandbox = { window: {} }
vm.createContext(sandbox)
vm.runInContext(fs.readFileSync('public/items-svg.js', 'utf8'), sandbox)
const svgs = sandbox.window.DOOH_SVGS

// map DOOH_SVGS key -> item id used in App.jsx
const mapping = {
  cappuccino: 'cappuccino',
  latte: 'latte',
  flatWhite: 'flat-white',
  mocha: 'mocha',
  cortado: 'cortado',
  saudiCoffee: 'saudi-coffee',
  icedMatchaStrawberry: 'iced-matcha-strawberry',
  icedSpanishLatte: 'iced-spanish-latte',
  icedCaramelMacchiato: 'iced-caramel',
  mojito: 'mojito',
  passionTea: 'passion-tea',
  icedAmericano: 'iced-americano',
  redTea: 'red-tea',
  moroccanTea: 'moroccan-tea',
  karak: 'karak',
  croissant: 'croissant',
  cookie: 'cookie',
  muffin: 'muffin',
  honeyCake: 'honey-cake',
}

fs.mkdirSync('public/items', { recursive: true })
for (const [key, id] of Object.entries(mapping)) {
  const uri = svgs[key]
  if (!uri) throw new Error('Missing SVG for ' + key)
  const svgStr = decodeURIComponent(uri.replace(/^data:image\/svg\+xml;utf8,/, ''))
  const resvg = new Resvg(svgStr, {
    fitTo: { mode: 'width', value: 900 },
    background: 'rgba(0,0,0,0)',
  })
  const png = resvg.render().asPng()
  const out = path.join('public/items', `${id}.png`)
  fs.writeFileSync(out, png)
  console.log('wrote', out, png.length, 'bytes')
}
