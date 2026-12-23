import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

const readme = await fs.readFile('README.md', 'utf8');
const page = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>README profile preview</title><style>
*{box-sizing:border-box}body{margin:0;background:#f6f8fa;color:#1f2328;font:14px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.toolbar{position:sticky;top:0;z-index:2;display:flex;justify-content:center;gap:8px;padding:12px;background:#fff;border-bottom:1px solid #d1d9e0}.toolbar button{border:1px solid #d1d9e0;border-radius:6px;background:#fff;padding:7px 14px;font:inherit;cursor:pointer}.toolbar button[aria-pressed=true]{background:#1f2328;color:#fff}.canvas{max-width:1344px;margin:24px auto;padding:32px;background:#fff;border:1px solid #d1d9e0;border-radius:6px}.canvas table{width:100%;border-collapse:collapse;table-layout:fixed}.canvas td{padding:6px;vertical-align:top}.canvas img{display:block;width:100%;height:auto}.canvas a{display:block}.canvas td[colspan="2"] img{width:100%}body.dark{background:#0d1117;color:#e6edf3}body.dark .toolbar,body.dark .canvas{background:#161b22;border-color:#30363d}body.dark .toolbar{border-bottom-color:#30363d}body.dark .toolbar button{background:#161b22;border-color:#30363d;color:#e6edf3}body.dark .toolbar button[aria-pressed=true]{background:#e6edf3;color:#0d1117}@media(max-width:700px){.canvas{margin:0;padding:8px;border:0;border-radius:0}.canvas td{padding:3px}}
</style></head><body><nav class="toolbar"><button data-theme="light" aria-pressed="true">Light</button><button data-theme="dark" aria-pressed="false">Dark</button><span style="padding:7px 10px;color:#7a5e5a">GitHub-like preview · 1280px max content width</span></nav><main class="canvas">${readme}</main><script>
function setTheme(theme){document.body.classList.toggle('dark',theme==='dark');document.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===theme)));document.querySelectorAll('picture').forEach(p=>{const source=p.querySelector('source');const img=p.querySelector('img');if(source&&img){const dark=source.getAttribute('srcset');const light=img.getAttribute('src');img.src=theme==='dark'?dark:light}})}document.querySelectorAll('[data-theme]').forEach(b=>b.onclick=()=>setTheme(b.dataset.theme));
</script></body></html>`;

const types = { '.svg': 'image/svg+xml; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.css': 'text/css' };
http.createServer(async (request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  if (pathname === '/' || pathname === '/preview') {
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end(page);
    return;
  }
  const target = path.resolve(`.${pathname}`);
  if (!target.startsWith(path.resolve('.') + path.sep)) { response.writeHead(403).end('Forbidden'); return; }
  try {
    const body = await fs.readFile(target);
    response.writeHead(200, { 'content-type': types[path.extname(target)] ?? 'application/octet-stream' });
    response.end(body);
  } catch { response.writeHead(404).end('Not found'); }
}).listen(4173, '127.0.0.1', () => console.log('README preview: http://localhost:4173'));
