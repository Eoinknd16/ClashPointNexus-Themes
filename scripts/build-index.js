// Builds index.json: every theme folder, in one small file every Nexus (PC, phone, Fire TV,
// Samsung TV) can read without the GitHub API. Also checks each theme.json; exits 1 on errors.
// Usage: node scripts/build-index.js [--check]
const fs = require('fs')
const path = require('path')
const ROOT = path.join(__dirname, '..')
const RAW = 'https://raw.githubusercontent.com/Eoinknd16/ClashPointNexus-Themes/main/'
const BACKDROPS = ['stars', 'nebula', 'grid', 'waves', 'plain']
const IMG = /\.(png|jpe?g|webp)$/i

const hex = (rgb) => '#' + rgb.split(/[\s,]+/).slice(0, 3).map((n) => Math.max(0, Math.min(255, parseInt(n, 10) || 0)).toString(16).padStart(2, '0')).join('').toUpperCase()
const isHex = (s) => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s)
const lum = (h) => { const n = parseInt(h.slice(1), 16); return (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255 }

const errors = []
const themes = []
for (const folder of fs.readdirSync(ROOT).sort()) {
  const dir = path.join(ROOT, folder)
  if (folder.startsWith('.') || folder === 'scripts' || !fs.statSync(dir).isDirectory()) continue
  const file = path.join(dir, 'theme.json')
  let t = {}
  if (fs.existsSync(file)) {
    try { t = JSON.parse(fs.readFileSync(file, 'utf8')) } catch (e) { errors.push(`${folder}/theme.json isn't valid JSON: ${e.message}`); continue }
  }
  const files = fs.readdirSync(dir)
  const has = (f) => f && files.includes(f)
  for (const f of [t.heroImage, ...Object.values(t.tileImages || {})]) if (f && !has(f)) errors.push(`${folder}: ${f} is listed but not in the folder`)
  const v = t.vars || {}
  // Cross-platform colours: "colors" wins, else taken from the PC's CSS vars, else defaults.
  const c = Object.assign({
    bg: v['--color-bg'] ? hex(v['--color-bg']) : '#0A0A10',
    surface: v['--color-surface'] ? hex(v['--color-surface']) : '#15151F',
    panel: v['--color-surface-hi'] ? hex(v['--color-surface-hi']) : '#1E1E2C',
    accent: v['--color-accent'] ? hex(v['--color-accent']) : '#5B8CFF',
    accent2: v['--color-accent-2'] ? hex(v['--color-accent-2']) : '#A06BFF',
    muted: v['--color-muted'] ? hex(v['--color-muted']) : '#8F8FA3',
  }, t.colors || {})
  if (!c.text) c.text = lum(c.bg) > 0.5 ? '#101018' : '#EEF2F8'
  for (const [k, val] of Object.entries(c)) if (!isHex(val)) errors.push(`${folder}: colors.${k} should look like #12AB9F (got ${val})`)
  if (t.backdrop && !BACKDROPS.includes(t.backdrop)) errors.push(`${folder}: backdrop must be one of ${BACKDROPS.join(', ')}`)
  const hero = has(t.heroImage) ? t.heroImage : files.find((f) => /^hero\./i.test(f) && IMG.test(f))
  const preview = has(t.preview) ? t.preview : hero || files.find((f) => IMG.test(f))
  const url = (f) => (f ? RAW + encodeURIComponent(folder) + '/' + encodeURIComponent(f) : null)
  themes.push({
    folder,
    name: t.name && t.name !== 'My Theme' ? t.name : folder,
    author: t.author || null,
    description: t.description || null,
    colors: c,
    backdrop: t.backdrop || 'stars',
    font: t.font || null,
    // "media" = made for the TV / movies & shows section; "launcher" = home screens; "all" = both.
    category: ['media', 'launcher', 'all'].includes(t.category) ? t.category : 'all',
    platforms: Array.isArray(t.platforms) ? t.platforms : ['pc', 'phone', 'firetv', 'samsung'],
    // How the movies & shows section looks: poster size and corners, focus effect, titles, ratings.
    media: t.media || null,
    // Full Android / Fire TV theme: palette, fonts, shape, backdrop, motion and movies & TV layout.
    android: t.android || null,
    // Variants people can pick when customising this theme (each choice patches the fields above).
    options: Array.isArray(t.options) ? t.options : [],
    hero: url(hero),
    preview: url(preview),
    tiles: Object.fromEntries(Object.entries(t.tileImages || {}).filter(([, f]) => has(f)).map(([k, f]) => [k, url(f)])),
    vars: v,
  })
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
const out = JSON.stringify({ version: 2, updated: process.argv.includes('--check') ? undefined : new Date().toISOString(), themes }, null, 2) + '\n'
if (!process.argv.includes('--check')) fs.writeFileSync(path.join(ROOT, 'index.json'), out)
console.log(`${themes.length} themes OK`)
