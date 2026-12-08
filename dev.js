// Serveur local : node dev.js puis http://localhost:3000 (GEMINI_API_KEY facultative).
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import parler from './api/parler.js';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/api/parler') {
    let b = ''; for await (const c of req) b += c;
    try { req.body = b ? JSON.parse(b) : {}; } catch { req.body = {}; }
    res.status = (s) => { res.statusCode = s; return res; };
    res.json = (o) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); };
    return parler(req, res);
  }
  try {
    const f = join('public', normalize(url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, ''));
    res.setHeader('Content-Type', types[extname(f)] || 'application/octet-stream');
    res.end(await readFile(f));
  } catch { res.statusCode = 404; res.end('404'); }
}).listen(process.env.PORT || 3000, () => console.log('http://localhost:' + (process.env.PORT || 3000)));
