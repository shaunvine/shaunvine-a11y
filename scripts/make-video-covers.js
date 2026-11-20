// Dev-only script: generates the 1280x720 poster images for the Findings videos.
// Run with `npm run covers`. Output goes to static/assets/video-covers/<slug>.jpg.
//
// How it works:
//   1. For each finding in video-covers-data.js, build an SVG (text + shape).
//   2. sharp turns the SVG into a JPG.
//
// Why the text is drawn as outlines (paths) and not as <text>:
// sharp's SVG renderer ignores @font-face, so it would fall back to whatever
// fonts are installed on this Mac. Instead we read League Spartan from
// @fontsource with opentype.js and turn each letter into a shape. The result
// looks the same on any machine, and we can measure the text to wrap it.

const fs = require("fs")
const path = require("path")
const sharp = require("sharp")
const opentype = require("opentype.js")
const findings = require("./video-covers-data")

const WIDTH = 1280
const HEIGHT = 720
const MARGIN = 96 // space left of the text
const SHAPE_SIZE = 280
const SHAPE_X = WIDTH - MARGIN - SHAPE_SIZE
const TEXT_WIDTH = SHAPE_X - MARGIN - 48 // keeps a gap between text and shape
const OUT_DIR = path.join(__dirname, "..", "static", "assets", "video-covers")

const fontFile = weight =>
  path.join(
    __dirname,
    "..",
    "node_modules",
    "@fontsource",
    "league-spartan",
    "files",
    `league-spartan-latin-${weight}-normal.woff`
  )
// opentype.parse wants an ArrayBuffer, so slice the file's bytes out of the Buffer.
function loadFont(weight) {
  const buf = fs.readFileSync(fontFile(weight))
  return opentype.parse(
    buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)
  )
}
const font700 = loadFont(700)
const font800 = loadFont(800)

// Split text into lines that each fit within maxWidth.
function wrap(text, font, size, maxWidth) {
  const lines = []
  let line = ""
  for (const word of text.split(" ")) {
    const attempt = line ? `${line} ${word}` : word
    if (line && font.getAdvanceWidth(attempt, size) > maxWidth) {
      lines.push(line)
      line = word
    } else {
      line = attempt
    }
  }
  lines.push(line)
  return lines
}

// Shrink the font size until the text fits in maxLines lines.
function fit(text, font, startSize, maxWidth, maxLines) {
  for (let size = startSize; size >= 40; size -= 4) {
    const lines = wrap(text, font, size, maxWidth)
    const widest = Math.max(...lines.map(l => font.getAdvanceWidth(l, size)))
    if (lines.length <= maxLines && widest <= maxWidth) return { size, lines }
  }
  throw new Error(`"${text}" does not fit in ${maxLines} lines`)
}

// Turn opentype.js path commands into an SVG path string. We do this by hand
// because path.toPathData() in opentype.js 2.0.0 stops partway through a line.
const round = n => Math.round(n * 100) / 100
function commandsToD(commands) {
  return commands
    .map(c => {
      switch (c.type) {
        case "M":
        case "L":
          return `${c.type}${round(c.x)} ${round(c.y)}`
        case "C":
          return `C${round(c.x1)} ${round(c.y1)} ${round(c.x2)} ${round(c.y2)} ${round(c.x)} ${round(c.y)}`
        case "Q":
          return `Q${round(c.x1)} ${round(c.y1)} ${round(c.x)} ${round(c.y)}`
        case "Z":
          return "Z"
        default:
          throw new Error(`Unexpected path command: ${c.type}`)
      }
    })
    .join("")
}

// One line of text as an SVG <path>. `y` is the baseline.
const textPath = (text, font, size, y, fill) =>
  `<path fill="${fill}" d="${commandsToD(font.getPath(text, MARGIN, y, size).commands)}"/>`

// Bauhaus shapes, matching the finding cards in main.css.
function shapeSvg(shape, fill) {
  const x = SHAPE_X
  const s = SHAPE_SIZE
  const y = (HEIGHT - s) / 2
  switch (shape) {
    case "circle":
      return `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s / 2}" fill="${fill}"/>`
    case "square":
      return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${fill}"/>`
    case "triangle":
      return `<polygon points="${x + s / 2},${y} ${x + s},${y + s} ${x},${y + s}" fill="${fill}"/>`
    case "half": // flat edge at the bottom
      return `<path d="M${x} ${y + s} A${s / 2} ${s / 2} 0 0 1 ${x + s} ${y + s} Z" fill="${fill}"/>`
    case "quarter": // rounded corner at the top left
      return `<path d="M${x} ${y + s} L${x} ${y + s} A${s} ${s} 0 0 1 ${x + s} ${y} L${x + s} ${y + s} Z" fill="${fill}"/>`
    default:
      throw new Error(`Unknown shape: ${shape}`)
  }
}

function buildSvg(f) {
  const label = fit(f.category, font700, 44, TEXT_WIDTH, 1)
  const title = fit(f.title, font800, 100, TEXT_WIDTH, 2)
  const sub = fit(f.subtitle, font700, 48, TEXT_WIDTH, 2)

  const titleLead = Math.round(title.size * 1.1)
  const subLead = Math.round(sub.size * 1.2)
  const gap1 = 56 // label to title
  const gap2 = 48 // title to subtitle

  // Total height of the text block, so we can centre it vertically.
  const total =
    label.size +
    gap1 +
    title.size +
    (title.lines.length - 1) * titleLead +
    gap2 +
    sub.size +
    (sub.lines.length - 1) * subLead
  let top = Math.round((HEIGHT - total) / 2)

  const parts = []
  // A glyph's top sits roughly 0.75 x size above its baseline in this font.
  const baseline = size => Math.round(size * 0.78)

  parts.push(textPath(label.lines[0], font700, label.size, top + baseline(label.size), f.fg))
  top += label.size + gap1

  title.lines.forEach((line, i) => {
    parts.push(textPath(line, font800, title.size, top + baseline(title.size) + i * titleLead, f.fg))
  })
  top += title.size + (title.lines.length - 1) * titleLead + gap2

  sub.lines.forEach((line, i) => {
    parts.push(textPath(line, font700, sub.size, top + baseline(sub.size) + i * subLead, f.fg))
  })

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
<rect width="${WIDTH}" height="${HEIGHT}" fill="${f.bg}"/>
${shapeSvg(f.shape, f.fg)}
${parts.join("\n")}
</svg>`
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  for (const f of findings) {
    const out = path.join(OUT_DIR, `${f.slug}.jpg`)
    await sharp(Buffer.from(buildSvg(f)))
      .jpeg({ quality: 90 })
      .toFile(out)
    console.log(`Wrote ${path.relative(process.cwd(), out)}`)
  }
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
