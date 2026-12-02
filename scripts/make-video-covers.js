// Dev-only script: generates the poster images for the Findings videos.
// Run with `npm run covers`. Output goes to static/assets/video-covers/<slug>.jpg.
//
// How it works:
//   1. ffprobe reads each video's real width and height, so every cover is
//      exactly the same shape as its video (the videos are not 16:9).
//   2. For each finding in video-covers-data.js, build an SVG (text + shape).
//   3. sharp turns the SVG into a JPG.
//
// Why the text is drawn as outlines (paths) and not as <text>:
// sharp's SVG renderer ignores @font-face, so it would fall back to whatever
// fonts are installed on this Mac. Instead we read League Spartan from
// @fontsource with opentype.js and turn each letter into a shape. The result
// looks the same on any machine, and we can measure the text to wrap it.

const fs = require("fs")
const path = require("path")
const { execFileSync } = require("child_process")
const sharp = require("sharp")
const opentype = require("opentype.js")
const ffprobe = require("ffprobe-static")
const findings = require("./video-covers-data")

const VIDEO_DIR = path.join(__dirname, "..", "static", "assets", "videos")
const OUT_DIR = path.join(__dirname, "..", "static", "assets", "video-covers")

// Read a video's width and height with ffprobe. If the file is flagged as
// rotated by 90 or 270 degrees, players swap the two, so we do too.
function videoSize(file) {
  const out = execFileSync(
    ffprobe.path,
    ["-v", "error", "-select_streams", "v:0", "-show_streams", "-of", "json", file],
    { encoding: "utf8" }
  )
  const stream = JSON.parse(out).streams[0]
  const rotation = Math.abs(
    Number(
      (stream.tags && stream.tags.rotate) ||
        ((stream.side_data_list || []).find(d => d.rotation !== undefined) || {}).rotation ||
        0
    )
  )
  const swap = rotation === 90 || rotation === 270
  return {
    width: swap ? stream.height : stream.width,
    height: swap ? stream.width : stream.height,
  }
}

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
const textPath = (text, font, size, x, y, fill) =>
  `<path fill="${fill}" d="${commandsToD(font.getPath(text, x, y, size).commands)}"/>`

// Bauhaus shapes, matching the finding cards in main.css.
// (x, y) is the top left of the shape's s x s box.
function shapeSvg(shape, x, y, s, fill) {
  switch (shape) {
    case "circle":
      return `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s / 2}" fill="${fill}"/>`
    case "square":
      return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${fill}"/>`
    case "triangle":
      return `<polygon points="${x + s / 2},${y} ${x + s},${y + s} ${x},${y + s}" fill="${fill}"/>`
    case "half": // flat edge at the bottom; drawn s wide and s/2 tall
      return `<path d="M${x} ${y + s} A${s / 2} ${s / 2} 0 0 1 ${x + s} ${y + s} Z" fill="${fill}"/>`
    case "quarter": // rounded corner at the top left
      return `<path d="M${x} ${y + s} A${s} ${s} 0 0 1 ${x + s} ${y} L${x + s} ${y + s} Z" fill="${fill}"/>`
    default:
      throw new Error(`Unknown shape: ${shape}`)
  }
}

// Layout for a tall frame (W x H), as fractions of the height:
//   - text starts at 8% and must finish above 60%,
//   - the shape sits lower down, bottom edge at 78%,
//   - the bottom 20% is left empty: the browser's video controls and their
//     dark gradient cover it, so nothing important may be there.
const TEXT_TOP = 0.08
const TEXT_LIMIT = 0.6
const SHAPE_BOTTOM = 0.78
const SAFE_BOTTOM = 0.8

function buildSvg(f, W, H) {
  const margin = Math.round(W * 0.08)
  const textWidth = W - margin * 2
  const label = fit(f.category, font700, 44, textWidth, 1)
  const title = fit(f.title, font800, 120, textWidth, 3)
  const sub = fit(f.subtitle, font700, 52, textWidth, 2)

  const titleLead = Math.round(title.size * 1.1)
  const subLead = Math.round(sub.size * 1.2)
  const gap1 = 56 // label to title
  const gap2 = 48 // title to subtitle

  let top = Math.round(H * TEXT_TOP)
  const parts = []
  // A glyph's top sits roughly 0.78 x size above its baseline in this font.
  const baseline = size => Math.round(size * 0.78)

  parts.push(textPath(label.lines[0], font700, label.size, margin, top + baseline(label.size), f.fg))
  top += label.size + gap1

  title.lines.forEach((line, i) => {
    parts.push(textPath(line, font800, title.size, margin, top + baseline(title.size) + i * titleLead, f.fg))
  })
  top += title.size + (title.lines.length - 1) * titleLead + gap2

  sub.lines.forEach((line, i) => {
    parts.push(textPath(line, font700, sub.size, margin, top + baseline(sub.size) + i * subLead, f.fg))
  })
  const textBottom = top + sub.size + (sub.lines.length - 1) * subLead

  if (textBottom > H * TEXT_LIMIT) {
    throw new Error(`${f.slug}: text ends at ${textBottom}px, past ${TEXT_LIMIT * 100}% of the height`)
  }

  // The shape is right-aligned and sits just above the safe-area line.
  const shapeSize = Math.round(H * 0.17)
  const shapeX = W - margin - shapeSize
  const shapeY = Math.round(H * SHAPE_BOTTOM) - shapeSize
  if (shapeY < textBottom + 40) {
    throw new Error(`${f.slug}: shape would sit too close to the text`)
  }
  if (shapeY + shapeSize > H * SAFE_BOTTOM) {
    throw new Error(`${f.slug}: shape reaches into the bottom ${(1 - SAFE_BOTTOM) * 100}%`)
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${f.bg}"/>
${shapeSvg(f.shape, shapeX, shapeY, shapeSize, f.fg)}
${parts.join("\n")}
</svg>`
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  for (const f of findings) {
    const { width, height } = videoSize(path.join(VIDEO_DIR, f.video))
    const out = path.join(OUT_DIR, `${f.slug}.jpg`)
    await sharp(Buffer.from(buildSvg(f, width, height)))
      .jpeg({ quality: 90 })
      .toFile(out)
    console.log(`Wrote ${path.relative(process.cwd(), out)} (${width}x${height}, from ${f.video})`)
  }
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
