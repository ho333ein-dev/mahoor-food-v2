import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const appDir = path.join(root, 'app');
const hold = path.join(root, '..', '.mahoor-static-hold');
const pages = [];
function collect(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (p === hold) continue;
      collect(p);
    } else if (e.name === 'page.tsx' && (p.includes(`${path.sep}(site)${path.sep}`) || p.includes(`${path.sep}(site-ar)${path.sep}`))) {
      pages.push(p);
    }
  }
}
collect(appDir);
const backup = new Map();
for (const p of pages) {
  const s = fs.readFileSync(p, 'utf8');
  if (s.includes("export const dynamic = 'force-dynamic';")) {
    backup.set(p, s);
    fs.writeFileSync(p, s.replace("export const dynamic = 'force-dynamic';", "export const dynamic = 'force-static';"));
  }
}
fs.mkdirSync(hold, { recursive: true });
const moved = [];
const items = [[path.join(appDir, 'admin'), path.join(hold, 'app-admin')], [path.join(appDir, 'api'), path.join(hold, 'app-api')], [path.join(root, 'components', 'admin'), path.join(hold, 'components-admin')]];
for (const [from, to] of items) {
  if (fs.existsSync(from)) { fs.renameSync(from, to); moved.push([from, to]); }
}
const env = { ...process.env, STATIC_EXPORT: '1', NEXT_PUBLIC_STATIC_DEMO: '1', NEXT_PUBLIC_SITE_URL: 'https://ho333ein-dev.github.io/mahoor-food-v2', NEXT_TELEMETRY_DISABLED: '1' };
let code = 1;
try {
  const r = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'build'], { cwd: root, env, encoding: 'utf8', shell: process.platform === 'win32' });
  const log = (r.stdout || '') + (r.stderr || '');
  fs.writeFileSync(path.join(root, 'static-build.log'), log);
  console.log(log.split('\n').slice(-30).join('\n'));
  code = r.status ?? 1;
} finally {
  for (const [from, to] of moved) {
    if (fs.existsSync(to)) fs.renameSync(to, from);
  }
  for (const [p, s] of backup) fs.writeFileSync(p, s);
  try { fs.rmdirSync(hold); } catch {}
}
process.exit(code);
