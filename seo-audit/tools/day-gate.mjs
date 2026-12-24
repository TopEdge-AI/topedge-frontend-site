#!/usr/bin/env node
/**
 * Day gate: blocks a push when a step DAILY-PROMPT requires is missing (owner, 24 Dec 2026).
 *
 *   node seo-audit/tools/day-gate.mjs            before a push (what is committed but not pushed)
 *   node seo-audit/tools/day-gate.mjs --after    after a deploy, before the day is reported as done
 *
 * Testing only: --range <a>..<b>, --date YYYY-MM-DD, --no-dist.
 * Exit 0: nothing missing. Exit 1: something is missing, listed with the rule. Exit 2: the gate could not run.
 *
 * It checks that a step left its proof, not that the thinking was good: a review file full of "Pass" that
 * nobody thought about still passes here. The rules stay in DAILY-PROMPT; this file only tests for them.
 *
 * An owner decision in chat can lift one check for one day. Write it in seo-audit/<date>/gate-exceptions.md as
 *   - one-deploy: "the owner's exact words"
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const argv = process.argv.slice(2);
const opt = (n) => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : null);
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 }).trimEnd();
const EXCEPTABLE = new Set(['one-deploy', 'google-watch', 'page-removed', 'fourteen-days', 'new-page']);
const DEPLOY_REF = 'origin/update-pricing';

const isSite = (f) => !/^(seo-audit|\.claude|docs)\//.test(f) && !/^[^/]+\.md$/.test(f);
const lines = (s) => s.split('\n').filter(Boolean);
const read = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : '');
const localDate = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const isListing = (p) => /^\/(blog|compare|features|docs|tools)$|^\/blog\/(page|category)\//.test(p);
const slugOf = (p) => (p === '/' ? 'home' : p.split('/').pop());

/**
 * Dates come from the live sitemap (before) and the built dist/sitemap.xml (after). Never from the committed
 * public/sitemap.xml: a later build step corrects its dates, so it names pages that do not really move.
 */
function sitemap(where) {
  const xml = where === 'live'
    ? execFileSync('curl', ['-sSf', '--max-time', '20', 'https://topedgeai.com/sitemap.xml'], { encoding: 'utf8', maxBuffer: 1 << 26 })
    : where === 'dist' ? read('dist/sitemap.xml') : git('show', `${where}:public/sitemap.xml`);
  if (!xml.includes('<loc>')) throw new Error(`no URLs in the ${where} sitemap: build first`);
  return new Map([...xml.matchAll(/<loc>https:\/\/topedgeai\.com([^<]*)<\/loc><lastmod>([^<]*)/g)].map((m) => [m[1] || '/', m[2]]));
}

/** A page has proof in a folder when a file is named after it, or a file there names its path. */
function proofFor(dir, page) {
  if (!existsSync(dir)) return null;
  const files = readdirSync(dir).filter((f) => /\.(md|txt)$/.test(f));
  const named = files.find((f) => f.replace(/\.\w+$/, '') === slugOf(page));
  if (named) return join(dir, named);
  const path = new RegExp(`${page.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w/-])`);
  const hit = files.find((f) => path.test(read(join(dir, f))));
  return hit ? join(dir, hit) : null;
}

function csvRows(file) {
  const [head, ...rows] = lines(read(file)).map((l) => [...l.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1]));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

function main() {
  process.chdir(git('rev-parse', '--show-toplevel'));
  const today = opt('--date') || localDate();
  const day = join('seo-audit', today);
  const missing = [];
  const fail = (id, text) => missing.push({ id, text });
  const range = opt('--range') || `${DEPLOY_REF}..HEAD`;
  const [base, head] = range.split('..');

  const siteCommits = (rev) => lines(git('log', '--since', `${today} 00:00`, '--until', `${today} 23:59:59`, '--format=%h', ...rev))
    .filter((h) => !/\[skip netlify\]/.test(git('log', '-1', '--format=%B', h)))
    .filter((h) => lines(git('show', '--name-only', '--format=', h)).some(isSite));

  const pagesIn = (a, b) => {
    const old = sitemap(a), now = sitemap(b);
    return {
      old,
      moved: [...now].filter(([p, d]) => old.has(p) && old.get(p) !== d).map(([p]) => p),
      added: [...now.keys()].filter((p) => !old.has(p)),
      removed: [...old.keys()].filter((p) => !now.has(p)),
    };
  };

  // ---------------------------------------------------------------- after the deploy
  function after() {
    const shipped = siteCommits([opt('--range') ? head : DEPLOY_REF]);
    if (!shipped.length) return;
    const last = shipped[0];
    if (!/✅ check-head-survives/.test(read(join(day, 'head-live.txt'))))
      fail('live-head', `run BASE_URL=https://topedgeai.com node scripts/check-head-survives.mjs > ${day}/head-live.txt (11b A3)`);
    const drift = existsSync(join(day, 'drift')) ? readdirSync(join(day, 'drift')) : [];
    for (const f of drift.filter((x) => /baseline/.test(x)))
      if (!drift.includes(f.replace('baseline', 'compare'))) fail('drift-compare', `${day}/drift/${f} has no matching compare file: compare the live page with it (section 10)`);
    const state = JSON.parse(read('seo-audit/indexnow-state.json') || '{}');
    let sent = false;
    try { git('merge-base', '--is-ancestor', last, state.commit); sent = true; } catch { /* older or unknown commit */ }
    if (!sent) fail('indexnow', `IndexNow was last sent for ${state.commit || 'nothing'}, not for ${last}: npm run indexnow:changed -- --submit (section 10)`);
    const log = read('seo-audit/PLAN-AND-LOG.md');
    const [, m, d] = today.split('-').map(Number);
    const label = `${d} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]}`;
    const rowsOf = (from, to) => lines(log.slice(log.indexOf(from), log.indexOf(to)))
      .filter((l) => new RegExp(`^\\| [^|]+ \\| \\w{3} ${label}\\b`).test(l));
    if (!rowsOf('## 5. Daily log', '## 6. ').some((l) => l.includes(last))) fail('log-row', `PLAN-AND-LOG section 5 has no ${label} row with commit ${last} (step 13)`);
    const plan = rowsOf('### 9.4', '### 9.5');
    if (plan.length && !plan.some((l) => /\*\*Done/.test(l))) fail('plan-row', `the ${label} row in 9.4 is not marked Done, or says why it moved (step 13)`);
  }

  // ---------------------------------------------------------------- before the push
  function before() {
    const files = lines(git('diff', '--name-only', base, head));
    if (!files.length) return 'nothing to push';
    const site = files.filter(isSite);
    if (!site.length) {
      if (!/\[skip netlify\]/.test(git('log', '-1', '--format=%B', head))) fail('skip-netlify', 'only logs or rules changed: the last commit needs [skip netlify], or it uses up a deploy (section 10)');
      after(); // the closing log push of a deploy day must not go out with the live checks missing
      return 'log-only push';
    }
    const { old, moved, added, removed } = opt('--range') ? pagesIn(base, head) : pagesIn('live', 'dist');
    const dirty = opt('--range') ? '' : git('status', '--porcelain', '--untracked-files=no', '--', 'src', 'public', 'scripts', 'index.html', 'netlify.toml', 'package.json');
    if (dirty) fail('uncommitted', `site files changed but not committed, so the build is not what gets pushed: ${lines(dirty).slice(0, 4).map((l) => l.slice(3)).join(', ')}`);
    const pages = [...moved, ...added].filter((p) => !isListing(p));

    const sent = opt('--range') ? [] : siteCommits([DEPLOY_REF]);
    if (sent.length) fail('one-deploy', `a deploy already went out today (${sent.join(', ')}): one a day unless the owner asks (section 10)`);
    const watch = JSON.parse(read('seo-audit/google-watch/state.json') || '{}');
    if (!watch.checked || localDate(new Date(watch.checked)) < today) fail('google-watch', 'Google was not checked today: node seo-audit/tools/google-watch.mjs (step 2)');
    for (const f of ['losing-pages.md', 'questions.md']) if (!existsSync(join(day, f))) fail('day-files', `${day}/${f} is missing (step 3 and 4)`);

    const queue = read('seo-audit/SIGN-OFF-QUEUE.md');
    if (!existsSync(join(day, 'review'))) fail('review', `${day}/review/ is missing: every site change needs a review file (step 9)`);
    for (const p of pages) {
      const review = proofFor(join(day, 'review'), p);
      if (!review) { fail('review', `${p} has a new date but no file in ${day}/review/. Either review it, or its date moved by mistake (shared-date trap, section 10)`); continue; }
      const text = read(review);
      if ((text.match(/\bPass\b/g) || []).length < 3) fail('gates', `${review} does not show at least gates 5, 7 and 8 as Pass (section 4)`);
      if (/(:|\*\*)\s*Fail\b/.test(text)) fail('gates', `${review} still has a Fail (section 4)`);
      if (!lines(queue).some((l) => l.includes(`${p} `) && l.includes(today))) fail('sign-off-queue', `${p} has no row dated ${today} in SIGN-OFF-QUEUE.md (step 9)`);
      if (!proofFor(join(day, 'fact-check'), p)) fail('fact-check', `${p} has no fact check in ${day}/fact-check/ (7.8)`);
      if (old.has(p)) {
        if (![`baseline-${slugOf(p)}.json`, `${slugOf(p)}-baseline.json`].some((f) => existsSync(join(day, 'drift', f)))) fail('drift-baseline', `no ${day}/drift/baseline-${slugOf(p)}.json for ${p} (step 5)`);
        const age = (new Date(today) - new Date(old.get(p).slice(0, 10))) / 864e5;
        if (age < 14 && !/14-day|factual|facts/i.test(text)) fail('fourteen-days', `${p} changed ${age} days ago and its review does not say this is a factual fix (14-day rule)`);
      }
    }
    for (const p of removed) fail('page-removed', `${p} left the sitemap: only with the owner's yes (retire checklist, section 10)`);
    for (const p of added) if (!read('seo-audit/QUERY-OWNERS.md').includes(p)) fail('query-owner', `${p} is new and has no row in QUERY-OWNERS.md (11b D3)`);
    if (added.length) {
      const tier1 = lines(queue.slice(queue.indexOf('## Tier 1'), queue.indexOf('## Tier 2'))).filter((l) => /^\| \d+ \|/.test(l) && !l.split('|')[6].trim());
      const waiting = tier1.filter((l) => !l.includes(`| ${today} |`)).length;
      if (waiting > 3) fail('new-page', `${waiting} Tier 1 pages wait for sign-off: no New page ships (section 0)`);
      if (added.length > 1) fail('new-page', `${added.length} new pages in one day: ${added.join(', ')} (section 0, pace)`);
      if (Object.values(watch.incidents || {}).some((s) => /^RUNNING/.test(s))) fail('new-page', 'a Google update is running: no New page (section 11)');
    }

    const flags = (dir) => new Map((existsSync(join(day, dir, 'people-first-audit.csv')) ? csvRows(join(day, dir, 'people-first-audit.csv')) : []).map((r) => [r.route, r.flags]));
    if (site.some((f) => /^(src|scripts|public)\//.test(f) && !/^public\/(sitemap\.xml|llms)/.test(f))) {
      const b = flags('people-first-before'), a = flags('people-first-after');
      if (!b.size || !a.size) fail('people-first', `people-first audit missing before or after the change in ${day}/ (7.8)`);
      const kinds = (s) => new Set(s.split(/;\s*/).map((x) => x.replace(/[\d.%]+/g, '').trim()).filter(Boolean));
      for (const [route, f] of a) for (const k of kinds(f)) if (b.has(route) && !kinds(b.get(route)).has(k)) fail('people-first', `${route} gained a flag: ${k} (7.8)`);
    }

    const logs = existsSync(day) ? readdirSync(day).filter((f) => /^build-.*\.log$/.test(f)).map((f) => join(day, f)).sort((x, y) => statSync(y).mtimeMs - statSync(x).mtimeMs) : [];
    if (!logs.length) fail('build', `no build log in ${day}/: npm run build:netlify > ${day}/build-1.log 2>&1; echo "EXIT $?" (section 10)`);
    else {
      const text = read(logs[0]);
      const bad = lines(text).filter((l) => /✖|✘|FAILED|\[ERROR\]/.test(l));
      if (bad.length) fail('build', `${logs[0]} has ${bad.length} error lines, first: ${bad[0].trim().slice(0, 120)} (section 10)`);
      if (!/✅ check-head-survives/.test(text)) fail('build', `${logs[0]} does not end with a passed check-head-survives (11b A2)`);
      const built = statSync(logs[0]).mtimeMs;
      const newer = opt('--range') ? [] : site.filter((f) => /^(src|scripts)\//.test(f) && !/generated/.test(f) && existsSync(f) && statSync(f).mtimeMs > built);
      if (newer.length) fail('build', `changed after the last build, so the build proves nothing: ${newer.slice(0, 4).join(', ')} (section 10)`);
    }

    const diff = lines(git('diff', '-U0', base, head, '--', 'src', 'public', 'scripts', 'index.html'));
    if (diff.some((l) => /^\+ {2}\}, {2}\{/.test(l))) fail('joined-posts', 'two post objects are joined on one line, "},  {" (section 10, A5)');
    const dash = diff.filter((l) => /^\+(?!\+\+)/.test(l) && l.includes('—'));
    if (dash.length) fail('em-dash', `${dash.length} added lines carry an em dash, first: ${dash[0].slice(1, 120).trim()} (7.3)`);
    if (diff.some((l) => /^-(?!--).*te-track/.test(l)) && !diff.some((l) => /^\+(?!\+\+).*te-track/.test(l))) fail('te-track', 'the signup tracking loader was removed from a static page (local-build trap, section 10)');

    const posts = pages.filter((p) => p.startsWith('/blog/')).map(slugOf);
    if (posts.length && !argv.includes('--no-dist')) {
      const r = spawnSync('python3', ['-I', 'seo-audit/tools/writing-check.py', 'dist', ...posts], { encoding: 'utf8' });
      if (r.status !== 0) fail('writing-check', `writing-check.py did not pass for ${posts.join(', ')}: ${(r.stdout + r.stderr).trim().split('\n').pop().slice(0, 160)} (7a)`);
    }
    return `site push, ${pages.length} pages with a new date`;
  }

  const what = argv.includes('--after') ? (after(), 'after-deploy checks') : before();
  const lifted = new Set([...read(join(day, 'gate-exceptions.md')).matchAll(/^- ([\w-]+): .*["“][^"”]{3,}["”]/gm)].map((m) => m[1]).filter((id) => EXCEPTABLE.has(id)));
  const open = missing.filter((x) => !lifted.has(x.id));
  for (const x of missing.filter((y) => lifted.has(y.id))) console.log(`owner exception: ${x.id}: ${x.text}`);
  if (!open.length) { console.log(`Day gate ${today}: nothing missing (${what}).`); return 0; }
  console.log(`Day gate ${today}: ${open.length} missing (${what}). Do each one now, then try again:`);
  for (const x of open) console.log(`  ${x.id}: ${x.text}`);
  return 1;
}

try { process.exitCode = main(); } catch (e) { console.log(`Day gate could not run: ${e.message.split('\n')[0]}`); process.exitCode = 2; }
