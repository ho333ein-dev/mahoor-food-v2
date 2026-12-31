import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('out');
const prefix = '/mahoor-food-v2';
const types = { '.html':'text/html; charset=utf-8', '.js':'application/javascript', '.css':'text/css', '.json':'application/json', '.webp':'image/webp', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.xml':'application/xml', '.txt':'text/plain', '.ico':'image/x-icon', '.pdf':'application/pdf' };
http.createServer((req,res)=>{
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (!urlPath.startsWith(prefix)) { res.writeHead(302,{Location:prefix+'/'}); return res.end(); }
  let rel = urlPath.slice(prefix.length) || '/';
  let file = path.join(root, rel);
  if (rel.endsWith('/')) file = path.join(file, 'index.html');
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    const alt = path.join(root, rel, 'index.html');
    if (fs.existsSync(alt)) file = alt; else { const nf = path.join(root,'404.html'); res.writeHead(404,{'Content-Type':'text/html'}); return res.end(fs.existsSync(nf)?fs.readFileSync(nf):'404'); }
  }
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(4173, ()=>console.log('static on 4173'));
