// Lucide outlines (ISC licence) as plain data: node scripts/icons.cjs > src/lucide.json
const fs = require('fs'), path = require('path');
const dir = path.resolve(__dirname, '../../../node_modules/lucide-react/dist/esm/icons');
const out = {};
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith('.js')) continue;
  const m = fs.readFileSync(path.join(dir, f), 'utf8').match(/createLucideIcon\("[^"]+", (\[[\s\S]*?\n?\])\);/);
  if (m) out[f.slice(0, -3)] = eval(m[1]).map(([tag, { key, ...a }]) => [tag, a]);
}
process.stdout.write(JSON.stringify(out));
