#!/usr/bin/env python3
"""Writing check for built blog posts (owner, 24 Dec 2026). NOT an AI detector.

For each post in dist/blog it reports:
  hidden   invisible Unicode characters (from the clean-user-facing-text skill)
  tier     that skill's density of stock AI phrasing: low, medium or high
  habits   sentences to re-read: staged openers, closing verdicts, "not X. It is Y"
Every hit is a lead for an editor. A habit that is a real correction stays.
Never quote these numbers as proof of who wrote a page or as a ranking score.

Usage: python3 -I seo-audit/tools/writing-check.py dist [slug ...] [--show]
"""
import glob, json, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser

SKILL = os.path.expanduser('~/.claude/skills/clean-user-facing-text/scripts/inspect_text.py')
SKIP = {'script', 'style', 'svg', 'noscript', 'nav', 'footer', 'button', 'template'}
BLOCK = {'p', 'li', 'h1', 'h2', 'h3', 'h4', 'td', 'th', 'tr', 'div', 'section', 'br'}
HABITS = {
    'not X. It is Y': r"\b(?:is|are|was)(?: not|n[’']t) (?:just |only |simply )?[^.\n]{2,60}\. (?:It|They|This|That)(?: is|[’']s| are)\b|\bnot (?:just|only) [^.,\n]{2,50},? but\b",
    'closing verdict': r"(?:^|\. )(?:That is|That[’']s) (?:the|what|why|where|how) [^.\n]{2,50}\.(?=\s*\n)",
    'staged opener': r"\b(?:here[’']s the thing|let[’']s (?:dive|break|look)|here is what|here[’']s what|the honest answer|the short version|the part (?:nobody|most))\b",
    'deep saying': r"\b(?:at its core|what really matters|the real (?:question|cost|win|issue|problem))\b",
    'clipped denial': r"\bNo [^.\n]{2,25}\. No [^.\n]{2,25}\.",
}


class Main(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.on = self.skip = 0
        self.out = []

    def handle_starttag(self, tag, attrs):
        self.on += tag == 'main'
        self.skip += tag in SKIP
        if tag in BLOCK:
            self.out.append('\n')

    def handle_endtag(self, tag):
        self.on -= tag == 'main'
        if tag in SKIP and self.skip:
            self.skip -= 1
        if tag in BLOCK:
            self.out.append('\n')

    def handle_data(self, data):
        if self.on and not self.skip:
            self.out.append(data)


def text_of(path):
    p = Main()
    p.feed(open(path, encoding='utf-8').read())
    return re.sub(r'\n\s*\n+', '\n\n', re.sub(r'[ \t]+', ' ', ''.join(p.out))).strip()


def check(path):
    slug = os.path.basename(path)[:-5]
    text = text_of(path)
    if len(text) < 500:
        return slug, None, 'NOT CHECKED: no article text found'
    with tempfile.NamedTemporaryFile('w', suffix='.txt', encoding='utf-8') as f:
        f.write(text)
        f.flush()
        r = subprocess.run([sys.executable, SKILL, '--stylometry', '--json', f.name], capture_output=True, text=True)
    try:
        j = json.loads(r.stdout)
    except ValueError:
        return slug, None, 'NOT CHECKED: ' + (r.stderr.strip()[-200:] or 'no output from the skill')
    hits = [(k, text[max(0, m.start() - 40):m.end() + 40].replace('\n', ' '))
            for k, pat in HABITS.items() for m in re.finditer(pat, text, re.I | re.M)]
    return slug, (j['suspicious_total'], j['stylometry']['density_tier'], hits), ''


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args or not os.path.exists(SKILL):
        sys.exit('Usage: writing-check.py dist [slug ...] [--show]; needs the clean-user-facing-text skill')
    files = sorted(glob.glob(os.path.join(args[0], 'blog', '*.html')))
    if args[1:]:
        files = [f for f in files if os.path.basename(f)[:-5] in args[1:]]
    if not files:
        sys.exit('No built posts matched: run a build first')
    bad = 0
    with ThreadPoolExecutor(6) as pool:
        for slug, res, err in pool.map(check, files):
            if err:
                bad += 1
                print(f'{slug}: {err}')
                continue
            hidden, tier, hits = res
            flag = hidden or tier != 'low' or hits
            bad += bool(hidden or tier == 'high')
            if flag or len(files) < 5:
                print(f'{slug}: hidden {hidden}, tier {tier}, habits {len(hits)}')
            if '--show' in sys.argv:
                for k, s in hits:
                    print(f'    {k}: ...{s}...')
    print(f'{len(files)} posts read, {bad} must be fixed (hidden characters, high tier or not checked).')
    sys.exit(1 if bad else 0)


main()
