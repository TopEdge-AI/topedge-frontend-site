#!/usr/bin/env node
/**
 * Makes two DAILY-PROMPT rules automatic (owner, 24 Dec 2026: "each time ... it miss out"):
 *  1. Section 1: the three rule files are read in full in this conversation, and again after every
 *     summary, before anything in this repo is edited, built or committed. Blog post data also needs
 *     the blog SOP skill, read to its last line.
 *  2. A push of update-pricing must pass seo-audit/tools/day-gate.mjs, and a session that deployed
 *     cannot finish while the after-deploy checks are missing.
 * Hook input arrives as JSON on stdin. Exit 2 blocks a tool call and shows Claude the reason.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = realpathSync(resolve(dirname(fileURLToPath(import.meta.url)), '../..'));
const RULES = ['DAILY-PROMPT.md', 'MISTAKES-REGISTER.md', 'QUERY-OWNERS.md'].map((f) => join(REPO, 'seo-audit', f));
const SOP = join(homedir(), '.claude/skills/topedge-ai-blog-engineering-ui-ux-and-editorial-publishing-sop/SKILL.md');
const input = JSON.parse(readFileSync(0, 'utf8') || '{}');
const mark = join(tmpdir(), 'topedge-seo-guard', `${input.session_id || 'none'}.txt`);
const block = (why) => { process.stderr.write(`${why}\n`); process.exit(2); };

const git = (cwd, ...a) => { try { return execFileSync('git', ['-C', cwd, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
/** This repo, or a worktree of it. */
function inRepo(path) {
  let dir = path;
  while (!existsSync(dir)) dir = dirname(dir);
  if (realpathSync(dir).startsWith(REPO)) return true;
  const common = git(realpathSync(dir), 'rev-parse', '--path-format=absolute', '--git-common-dir')
    || git(dirname(realpathSync(dir)), 'rev-parse', '--path-format=absolute', '--git-common-dir');
  return common !== '' && resolve(common) === join(REPO, '.git');
}

/** Files not yet read from first to last line. Reads count only after the last summary (the blog SOP too since 29 Dec 2026, E23). */
function unread(wanted) {
  const seen = new Map();
  for (const line of readFileSync(input.transcript_path, 'utf8').split('\n')) {
    if (line.includes('"subtype":"compact_boundary"')) { seen.clear(); continue; }
    if (!line.includes('"toolUseResult":{"type":"text","file"')) continue;
    const d = JSON.parse(line);
    const f = d.toolUseResult.file;
    if (d.isSidechain || !f?.filePath || !existsSync(f.filePath)) continue;
    const path = realpathSync(f.filePath);
    if (![...RULES, SOP].includes(path)) continue;
    const got = seen.get(path) || { lines: new Set(), total: 0 };
    for (let i = 0; i < f.numLines; i++) got.lines.add(f.startLine + i);
    got.total = f.totalLines;
    seen.set(path, got);
  }
  return wanted.filter((w) => { const g = seen.get(w); return !g || g.lines.size < g.total; });
}
function requireRead(wanted) {
  let left;
  try { left = unread(wanted); } catch (e) {
    process.stdout.write(JSON.stringify({ systemMessage: `SEO guard could not read this conversation (${e.message.slice(0, 80)}), so it did not check that the rule files were read.` }));
    return;
  }
  if (left.length) block(`Blocked by the SEO guard (DAILY-PROMPT section 1): read these in full with the Read tool (allow_large: true) first. A summary or memory does not count.\n${left.map((f) => `- ${f}`).join('\n')}\nThen repeat this step.`);
}

const event = input.hook_event_name;
if (event === 'SessionStart') {
  process.stdout.write(`The conversation was summarised. If this task touches the TopEdge AI site or its SEO files, the first call is the Read tool on these three files in full, before any edit or script that writes. Edits and commits are blocked until then.\n${RULES.map((f) => `- ${f}`).join('\n')}\n`);
} else if (event === 'Stop') {
  if (input.stop_hook_active || !existsSync(mark)) process.exit(0);
  const r = spawnSync('node', ['seo-audit/tools/day-gate.mjs', '--after'], { cwd: REPO, encoding: 'utf8' });
  if (r.status === 0) { rmSync(mark); process.exit(0); }
  process.stdout.write(JSON.stringify({ decision: 'block', reason: `This session deployed the site today and the closing steps are not finished. Finish them, or say plainly in the report which one is not done and why.\n${r.stdout}` }));
} else if (input.tool_name === 'Bash') {
  const raw = input.tool_input?.command || '';
  const quoted = [];
  const bare = raw.replace(/<<-?\s*(['"]?)(\w+)\1[^\n]*\n[\s\S]*?\n\s*\2(?=\n|$)/g, ' ').replace(/"(?:[^"\\]|\\.)*"|'[^']*'/g, (q) => `\u0001${quoted.push(q.slice(1, -1)) - 1}\u0001`);
  const G = '\\bgit(?:\\s+-[cC]\\s+\\S+)*\\s+';
  const push = bare.search(new RegExp(`${G}push\\b(?![^;&|\\n]*--dry-run)`));
  const commit = bare.search(new RegExp(`${G}commit\\b`));
  // Python open(..., 'w'), perl -i, tee, git mv and cat > into the repo were missed until 27 Dec 2026 (E21).
  const writes = raw.search(/\bsed\s+-i|\bperl\s+-\w*i|write_text\(|write_bytes\(|writeFileSync\(|\bopen\([^\n]*,\s*(?:mode=)?['"][wax]b?\+?['"]|\bgit\s+(?:mv|rm|apply)\b|\btee\s|\bcat\s*>+|npm run build/);
  if (push < 0 && commit < 0 && writes < 0) process.exit(0);
  // Folder the command works in: the last cd or git -C before it, else the current folder.
  const plain = (s) => { const v = s.replace(/\u0001(\d+)\u0001/g, (_, i) => quoted[i]).replace(/\\ /g, ' ').replace(/^~/, homedir()); return isAbsolute(v) ? v : resolve(input.cwd || REPO, v); };
  const at = push >= 0 ? push : commit;
  const gitC = at >= 0 && bare.slice(at).match(/^git\s+-C\s+(\S+)/);
  const cds = [...bare.slice(0, at >= 0 ? at : undefined).matchAll(/(?:^|[;&|\n(]\s*)cd\s+([^\s;&|)]+)/g)];
  const where = gitC ? plain(gitC[1]) : cds.length ? plain(cds[cds.length - 1][1]) : input.cwd || REPO;
  // Until 27 Dec 2026 `cd "folder";` kept the semicolon, so the folder was not found and nothing was checked (E22).
  // A folder given as a shell variable cannot be resolved here, so it counts as this repo.
  const unknown = where.includes('$');
  if (!unknown && !inRepo(where)) process.exit(0);
  // A script that writes and names the blog post data needs the SOP, as an Edit there does (E23).
  requireRead(writes >= 0 && /src\/data\/blog/.test(raw) ? [...RULES, realpathSync(SOP)] : RULES);
  if (push < 0) process.exit(0);
  if (!/update-pricing/.test(raw) && git(unknown ? REPO : where, 'branch', '--show-current') !== 'update-pricing') process.exit(0);
  if (commit >= 0) block('Blocked by the SEO guard: commit first, then push in its own call, so the day gate can check exactly what is pushed.');
  const r = spawnSync('node', ['seo-audit/tools/day-gate.mjs'], { cwd: unknown ? REPO : where, encoding: 'utf8' });
  if (r.status !== 0) block(`Push blocked by the SEO guard.\n${r.stdout}${r.stderr}`);
  if (/\(site push/.test(r.stdout)) { mkdirSync(dirname(mark), { recursive: true }); writeFileSync(mark, new Date().toISOString()); }
} else {
  const file = input.tool_input?.file_path || input.tool_input?.notebook_path;
  if (!file || !inRepo(file)) process.exit(0);
  requireRead(/\/src\/data\/blog[^/]*$/.test(file) ? [...RULES, realpathSync(SOP)] : RULES);
}
