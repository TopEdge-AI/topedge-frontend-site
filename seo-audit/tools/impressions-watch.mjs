#!/usr/bin/env node
/**
 * Impressions watch: reads Search Console page x date exports and says whether
 * impressions really fell, and where. Built 14 Dec 2026 after the owner read the
 * last two (still incomplete) days in Search Console as a crash.
 *
 * Rules it applies, so a person does not have to remember them:
 *  - The last 3 days before --today are incomplete in Search Console. They are
 *    shown, marked "partial", and never used in a comparison.
 *  - Weeks are compared as 7 complete days against the 7 before, so weekdays
 *    and weekends match (a B2B site is quieter at weekends).
 *  - A page alert needs at least 100 impressions in the earlier week and a
 *    fall of 40% or more. A site alert needs a fall of 20% or more.
 *
 * Input: one or more JSON files from OpenSEO get_search_console_performance
 * with dimensions ["page","date"] (each file has a "rows" array).
 *
 * Usage:
 *   node seo-audit/tools/impressions-watch.mjs --today 2026-12-14 out.md file1.json [file2.json ...]
 */
import fs from 'node:fs';

const args = process.argv.slice(2);
const ti = args.indexOf('--today');
const today = ti >= 0 ? args[ti + 1] : new Date().toISOString().slice(0, 10);
const rest = args.filter((_, i) => i !== ti && i !== ti + 1);
const [outFile, ...inputs] = rest;
if (!outFile || inputs.length === 0) {
  console.error('usage: impressions-watch.mjs --today YYYY-MM-DD out.md export1.json [...]');
  process.exit(1);
}

const addDays = (d, n) => {
  const t = new Date(d + 'T00:00:00Z');
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
};
const lastComplete = addDays(today, -4); // today-1..today-3 are partial
const seen = new Set();
const byDate = new Map();
const byPageDate = new Map();
const posSum = new Map(); // page -> {imp, posImp} for the recent week

for (const f of inputs) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const r of j.rows || []) {
    const [rawPage, date] = r.keys;
    const page = rawPage.replace(/^https?:\/\/topedgeai\.com/, '') || '/';
    const k = rawPage + '|' + date;
    if (seen.has(k)) continue;
    seen.add(k);
    byDate.set(date, (byDate.get(date) || 0) + r.impressions);
    if (!byPageDate.has(page)) byPageDate.set(page, new Map());
    const m = byPageDate.get(page);
    m.set(date, (m.get(date) || 0) + r.impressions);
    if (date > addDays(lastComplete, -7) && date <= lastComplete && r.position) {
      const p = posSum.get(page) || { imp: 0, posImp: 0 };
      p.imp += r.impressions;
      p.posImp += r.impressions * r.position;
      posSum.set(page, p);
    }
  }
}

const weekA = [addDays(lastComplete, -13), addDays(lastComplete, -7)];
const weekB = [addDays(lastComplete, -6), lastComplete];
const sumRange = (m, [a, b]) => {
  let s = 0;
  for (const [d, v] of m) if (d >= a && d <= b) s += v;
  return s;
};
const pct = (a, b) => (a === 0 ? (b > 0 ? 'new' : '0%') : `${Math.round(((b - a) / a) * 100)}%`);
const dow = (d) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(d + 'T00:00:00Z').getUTCDay()];

const siteA = sumRange(byDate, weekA);
const siteB = sumRange(byDate, weekB);
const sitePct = siteA ? (siteB - siteA) / siteA : 0;

const pages = [...byPageDate.entries()].map(([p, m]) => {
  const a = sumRange(m, weekA);
  const b = sumRange(m, weekB);
  const ps = posSum.get(p);
  return { p, a, b, d: b - a, pos: ps && ps.imp ? ps.posImp / ps.imp : null };
});
pages.sort((x, y) => y.b - x.b);
const top5 = pages.slice(0, 5).reduce((s, x) => s + x.b, 0);
const live = pages.filter((x) => x.b >= 7).length;
const bucket = { '1 to 10': 0, '11 to 20': 0, '21 and lower': 0 };
for (const x of pages) {
  if (x.pos == null) continue;
  const k = x.pos <= 10 ? '1 to 10' : x.pos <= 20 ? '11 to 20' : '21 and lower';
  bucket[k] += x.b;
}
const alerts = [];
if (sitePct <= -0.2) alerts.push(`Site impressions fell ${Math.round(-sitePct * 100)}% week on week (complete days only).`);
for (const x of pages) {
  if (x.a >= 100 && x.b <= x.a * 0.6) alerts.push(`${x.p}: ${x.a} to ${x.b} (${pct(x.a, x.b)}), average position now ${x.pos ? x.pos.toFixed(1) : 'n/a'}.`);
}

const dates = [...byDate.keys()].sort().slice(-21);
const L = [];
L.push(`# Impressions watch, ${today}`);
L.push('');
L.push(`Complete data runs to **${lastComplete}**. The 3 days after it are partial in Search Console and are never compared.`);
L.push('');
L.push(`**Week on week (complete days):** ${weekA[0]} to ${weekA[1]}: ${siteA} impressions; ${weekB[0]} to ${weekB[1]}: ${siteB} (${pct(siteA, siteB)}).`);
L.push('');
L.push('## Alerts');
L.push(alerts.length ? alerts.map((a) => `- ${a}`).join('\n') : '- None. No real drop on complete days.');
L.push('');
L.push('## Daily totals (last 21 days)');
L.push('| Date | Day | Impressions | Data |');
L.push('|---|---|---|---|');
for (const d of dates) L.push(`| ${d} | ${dow(d)} | ${byDate.get(d)} | ${d > lastComplete ? 'partial' : 'complete'} |`);
L.push('');
L.push('## Where the impressions sit (recent complete week)');
L.push(`- Top 5 pages carry ${siteB ? Math.round((top5 / siteB) * 100) : 0}% of impressions. Pages with 7 or more impressions in the week: ${live} of ${pages.length}.`);
for (const [k, v] of Object.entries(bucket)) L.push(`- Average position ${k}: ${v} impressions (${siteB ? Math.round((v / siteB) * 100) : 0}%).`);
L.push('');
L.push('## Biggest page changes (complete weeks)');
L.push('| Page | Earlier week | Recent week | Change | Avg position |');
L.push('|---|---|---|---|---|');
const movers = [...pages].sort((x, y) => Math.abs(y.d) - Math.abs(x.d)).slice(0, 15);
for (const x of movers) L.push(`| ${x.p} | ${x.a} | ${x.b} | ${pct(x.a, x.b)} | ${x.pos ? x.pos.toFixed(1) : ''} |`);
L.push('');
fs.writeFileSync(outFile, L.join('\n'));
console.log(`Wrote ${outFile}: ${alerts.length} alert(s); week ${siteA} -> ${siteB} (${pct(siteA, siteB)}).`);
