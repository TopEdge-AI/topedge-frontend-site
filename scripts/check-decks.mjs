/**
 * Fail the build when a partner deck on the site is broken.
 *
 * src/marketing/data/decks.ts lists each deck's slide captions, its PDF and
 * how big that PDF is. Three things can drift apart without anyone noticing:
 * a deck is re-exported with a different number of slides and the captions no
 * longer line up; a slide image is regenerated heavier than the 100 KB image
 * budget check-image-weight.mjs enforces; or the stated download size stops
 * matching the file, so the page promises 4.7 MB and serves 9 MB.
 *
 * This checks all three against public/ (and dist/ with --dist, which is what
 * a visitor actually gets).
 *
 * Usage: node scripts/check-decks.mjs [--dist]
 */
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const withDist = process.argv.includes('--dist');

/** Same budget as check-image-weight.mjs. */
const SLIDE_BUDGET = 100 * 1024;
/** A deck re-export moves the byte count a little; a different file moves it a lot. */
const SIZE_TOLERANCE_MB = 0.2;

async function loadDecks() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'topedge-decks-'));
  const outfile = path.join(dir, 'decks.mjs');
  try {
    await build({
      entryPoints: [path.join(root, 'src/marketing/data/decks.ts')],
      bundle: true,
      format: 'esm',
      platform: 'node',
      outfile,
      logLevel: 'error',
      define: { 'import.meta.env': '{}' },
    });
    return await import(pathToFileURL(outfile).href);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const errors = [];
const notes = [];

const { DECKS, slideSrc, thumbSrc } = await loadDecks();

if (!Array.isArray(DECKS) || !DECKS.length) {
  console.error('✖ decks.ts exports no decks');
  process.exit(1);
}

const roots = [{ label: 'public', dir: path.join(root, 'public') }];
if (withDist) roots.push({ label: 'dist', dir: path.join(root, 'dist') });

for (const { label, dir } of roots) {
  if (!fs.existsSync(dir)) {
    errors.push(`${label}/ does not exist`);
    continue;
  }

  for (const deck of DECKS) {
    const where = `${label} · ${deck.slug}`;

    // 1. The PDF, and the size the page prints next to the download button.
    const pdf = path.join(dir, deck.pdfPath.replace(/^\//, ''));
    if (!fs.existsSync(pdf)) {
      errors.push(`${where}: missing PDF ${deck.pdfPath}`);
    } else {
      const actualMb = fs.statSync(pdf).size / (1024 * 1024);
      const drift = Math.abs(actualMb - deck.pdfSizeMb);
      if (drift > SIZE_TOLERANCE_MB) {
        errors.push(
          `${where}: pdfSizeMb says ${deck.pdfSizeMb} MB, the file is ${actualMb.toFixed(1)} MB`,
        );
      }
    }

    // 2. One caption per slide, one slide per caption.
    const slideDir = path.join(dir, deck.slideDir.replace(/^\//, ''));
    const onDisk = fs.existsSync(slideDir)
      ? fs.readdirSync(slideDir).filter((n) => /^\d\d\.webp$/.test(n)).length
      : 0;
    if (onDisk !== deck.slides.length) {
      errors.push(
        `${where}: decks.ts lists ${deck.slides.length} slides, ${deck.slideDir} holds ${onDisk}`,
      );
    }

    // 3. Every file the page asks for exists, and no slide busts the budget.
    deck.slides.forEach((caption, i) => {
      if (!String(caption).trim()) {
        errors.push(`${where}: slide ${i + 1} has no caption, so it has no alt text`);
      }
      const slide = path.join(dir, slideSrc(deck, i).replace(/^\//, ''));
      if (!fs.existsSync(slide)) {
        errors.push(`${where}: missing slide ${slideSrc(deck, i)}`);
        return;
      }
      const size = fs.statSync(slide).size;
      if (size > SLIDE_BUDGET) {
        errors.push(
          `${where}: ${slideSrc(deck, i)} is ${(size / 1024).toFixed(1)} KB, over the 100 KB image budget`,
        );
      }
      const thumb = path.join(dir, thumbSrc(deck, i).replace(/^\//, ''));
      if (!fs.existsSync(thumb)) errors.push(`${where}: missing thumbnail ${thumbSrc(deck, i)}`);
    });

    notes.push(`${where}: ${deck.slides.length} slides, PDF ${deck.pdfSizeMb} MB`);
  }
}

for (const note of notes) console.log(`  ${note}`);

if (errors.length) {
  console.error('\n✖ deck check failed:');
  for (const e of errors) console.error(`  - ${e}`);
  console.error('\nRegenerate with: node scripts/make-deck-slides.mjs --pdf <path> --slug <slug>');
  process.exit(1);
}

console.log(`✓ decks: ${DECKS.length} decks, slides and PDFs all present and within budget`);
