// Abre o site pronto em http://localhost:4173, com compressão e os mesmos cabeçalhos do servidor real.
import { createServer } from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync } from 'node:zlib';

const raiz = fileURLToPath(new URL('../dist', import.meta.url));
const porta = process.env.PORT || 4173;
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.m4a': 'audio/mp4' };

const regras = readFileSync(join(raiz, '_headers'), 'utf8').trim().split(/\n(?=\/)/).map(b => {
  const [rota, ...linhas] = b.split('\n');
  return [rota.replace('*', ''), linhas.map(l => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; })];
});

createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let arquivo = normalize(join(raiz, url));
  if (!arquivo.startsWith(raiz)) return res.writeHead(403).end();
  if (existsSync(arquivo) && statSync(arquivo).isDirectory()) {
    if (!url.endsWith('/')) return res.writeHead(308, { Location: `${url}/` }).end();
    arquivo = join(arquivo, 'index.html');
  }
  const achou = existsSync(arquivo);
  if (!achou) arquivo = join(raiz, '404.html');
  const ext = extname(arquivo);
  for (const [rota, cabecalhos] of regras) if (url.startsWith(rota)) for (const [k, v] of cabecalhos) if (k !== 'Strict-Transport-Security') res.setHeader(k, v);
  res.setHeader('Content-Type', tipos[ext] || 'application/octet-stream');
  if (['.html', '.css', '.js', '.svg', '.xml', '.txt'].includes(ext)) {
    res.setHeader('Content-Encoding', 'br');
    return res.writeHead(achou ? 200 : 404).end(brotliCompressSync(readFileSync(arquivo)));
  }
  const total = statSync(arquivo).size;
  const faixa = /bytes=(\d+)-(\d*)/.exec(req.headers.range || '');
  const ini = faixa ? +faixa[1] : 0, fim = faixa && faixa[2] ? +faixa[2] : total - 1;
  res.setHeader('Accept-Ranges', 'bytes');
  if (faixa) res.setHeader('Content-Range', `bytes ${ini}-${fim}/${total}`);
  res.setHeader('Content-Length', fim - ini + 1);
  res.writeHead(faixa ? 206 : 200);
  createReadStream(arquivo, { start: ini, end: fim }).pipe(res);
}).listen(porta, '127.0.0.1', () => console.log(`Site em http://localhost:${porta}`));
