import fs from 'node:fs';
import path from 'node:path';

const out = path.resolve('out');
const replacements = [
  ['/assets/', '/mahoor-food-v2/assets/'],
  ['/fonts/', '/mahoor-food-v2/fonts/'],
  ['/screenshots/', '/mahoor-food-v2/screenshots/'],
];
const textExt = new Set(['.html', '.js', '.css', '.json', '.xml', '.txt', '.map']);
let changed = 0;
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (textExt.has(path.extname(e.name).toLowerCase())) {
      let s = fs.readFileSync(p, 'utf8');
      const original = s;
      for (const [a, b] of replacements) s = s.split(a).join(b);
      if (s !== original) { fs.writeFileSync(p, s); changed += 1; }
    }
  }
}
walk(out);
if (!fs.existsSync(path.join(out, '.nojekyll'))) fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log('rewrote files:', changed);
