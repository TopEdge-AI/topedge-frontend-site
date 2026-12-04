/**
 * Turn a slide deck PDF into the assets the site serves for it.
 *
 * Why this exists. The partner decks are exported from the deck tool as one
 * full-page JPEG per slide inside a 960x540pt PDF, at 2880px wide. That is the
 * right size for the file a partner downloads and the wrong size for a web
 * page: 16 slides at export size are 5 MB, and check-image-weight.mjs refuses
 * any image over 100 KB. So the site serves two things from one source file:
 *
 *   1. the PDF itself, copied into public/decks, for the download button;
 *   2. one WebP per slide at 1600px, for the in-page slide viewer, which is
 *      what almost everyone actually looks at (a PDF opens badly on a phone).
 *
 * The page images are pulled straight out of the PDF with pypdf, so there is no
 * re-rasterising and no ghostscript. Only the resize and the WebP encode are
 * lossy, and cwebp does those.
 *
 * Requirements: python3 with pypdf, and cwebp (brew install webp).
 *
 * Usage:
 *   node scripts/make-deck-slides.mjs --pdf <path> --slug partner-program [--width 1600] [--quality 76]
 *
 * The slug must match an entry in src/marketing/data/decks.ts, and the slide
 * count there must match what this prints, or check-decks.mjs fails the build.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? fallback : process.argv[i + 1];
}

const pdfPath = arg('pdf');
const slug = arg('slug');
const width = Number(arg('width', '1600'));
const quality = Number(arg('quality', '76'));
/** check-image-weight.mjs budget, in bytes. Stay under it with room to spare. */
const BUDGET = 100 * 1024;

if (!pdfPath || !slug) {
  console.error('Usage: node scripts/make-deck-slides.mjs --pdf <path> --slug <slug>');
  process.exit(1);
}
if (!fs.existsSync(pdfPath)) {
  console.error(`✖ no such PDF: ${pdfPath}`);
  process.exit(1);
}

const outDir = path.join(root, 'public/decks', slug);
const thumbDir = path.join(outDir, 'thumbs');
fs.mkdirSync(thumbDir, { recursive: true });

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'topedge-deck-'));
const extractor = path.join(tmp, 'extract.py');
fs.writeFileSync(
  extractor,
  `import sys, os
from pypdf import PdfReader
src, out = sys.argv[1], sys.argv[2]
reader = PdfReader(src)
for i, page in enumerate(reader.pages):
    images = list(page.images)
    if len(images) != 1:
        raise SystemExit(f"page {i + 1} holds {len(images)} images, expected exactly 1")
    with open(os.path.join(out, "%02d.jpg" % (i + 1)), "wb") as fh:
        fh.write(images[0].data)
print(len(reader.pages))
`,
);

let pageCount = 0;
try {
  // -I: the PDF is untrusted input, so do not let its directory onto sys.path.
  const out = execFileSync('python3', ['-I', extractor, pdfPath, tmp], { encoding: 'utf8' });
  pageCount = Number(String(out).trim());
} catch (err) {
  console.error('✖ could not read the PDF. Is pypdf installed? (python3 -m pip install pypdf)');
  console.error(String(err.stderr || err.message));
  process.exit(1);
}

// Clear slides from an older, longer version of the same deck.
for (const dir of [outDir, thumbDir]) {
  for (const name of fs.readdirSync(dir)) {
    if (/^\d\d\.webp$/.test(name)) fs.rmSync(path.join(dir, name));
  }
}

let heaviest = 0;
let total = 0;
for (let i = 1; i <= pageCount; i += 1) {
  const n = String(i).padStart(2, '0');
  const src = path.join(tmp, `${n}.jpg`);
  const dest = path.join(outDir, `${n}.webp`);
  execFileSync('cwebp', ['-quiet', '-q', String(quality), '-resize', String(width), '0', src, '-o', dest]);
  // The viewer's thumbnail rail renders at about 110px wide. Serving the full
  // slide there would cost more than every slide anyone actually reads.
  execFileSync('cwebp', [
    '-quiet',
    '-q',
    '70',
    '-resize',
    '320',
    '0',
    src,
    '-o',
    path.join(thumbDir, `${n}.webp`),
  ]);
  const size = fs.statSync(dest).size;
  heaviest = Math.max(heaviest, size);
  total += size;
}

fs.rmSync(tmp, { recursive: true, force: true });

const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
console.log(`✓ ${slug}: ${pageCount} slides → public/decks/${slug}/`);
console.log(`  ${width}px wide, quality ${quality}, heaviest ${kb(heaviest)}, total ${kb(total)}`);
if (heaviest > BUDGET) {
  console.error(`✖ heaviest slide is over the ${kb(BUDGET)} image budget. Lower --quality or --width.`);
  process.exit(1);
}
