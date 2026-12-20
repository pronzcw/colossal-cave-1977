// Zero-dependency local HTTP server for Colossal Cave Adventure (1977, 350-pt)
// Serves project root (index.html, public/*, src/*) safely with strict path boundary checks.
// Supports optional --prefix=/subpath (for testing GitHub Pages subpath deployment locally).

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { exec } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 1977);
const HOST = '127.0.0.1';
const NO_OPEN = process.argv.includes('--no-open');
const PREFIX_ARG = process.argv.find((a) => a.startsWith('--prefix='));
const PREFIX = PREFIX_ARG ? PREFIX_ARG.slice('--prefix='.length).replace(/\/+$/, '') : '';

const ALLOWED_ROOTS = [
  path.join(__dirname, 'public'),
  path.join(__dirname, 'src'),
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

function isInsideDir(baseDir, targetPath) {
  const rel = path.relative(baseDir, targetPath);
  return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel);
}

function resolveFile(urlPath) {
  let cleanPath;
  try {
    cleanPath = decodeURIComponent((urlPath || '/').split('?')[0]);
  } catch {
    return null;
  }

  if (PREFIX) {
    if (cleanPath === PREFIX) {
      cleanPath = '/';
    } else if (cleanPath.startsWith(PREFIX + '/')) {
      cleanPath = cleanPath.slice(PREFIX.length);
    } else {
      return null;
    }
  }

  if (cleanPath === '/' || cleanPath === '/index.html') {
    return path.join(__dirname, 'index.html');
  }

  const normalized = path.normalize(cleanPath).replace(/^[/\\]+/, '');
  const candidate = path.resolve(__dirname, normalized);

  for (const allowedDir of ALLOWED_ROOTS) {
    if (isInsideDir(allowedDir, candidate)) {
      return candidate;
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const filePath = resolveFile(req.url);
  if (!filePath || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': 'no-cache',
  });
  fs.createReadStream(filePath).pipe(res);
});

function openBrowser(url) {
  if (NO_OPEN) return;
  const plat = process.platform;
  if (plat === 'win32') {
    exec(`start "" "${url}"`);
  } else if (plat === 'darwin') {
    exec(`open "${url}"`);
  } else {
    exec(`xdg-open "${url}"`);
  }
}

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    const url = `http://${HOST}:${PORT}${PREFIX}/`;
    console.log(`\n  [ADVENT 1977] 端口 ${PORT} 已在运行中，正在直接打开浏览器: ${url}\n`);
    openBrowser(url);
    process.exit(0);
  }
  console.error(err);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  const url = `http://${HOST}:${PORT}${PREFIX}/`;
  console.log('\n============================================================');
  console.log('  COLOSSAL CAVE ADVENTURE (1977 · 350-POINT CLASSIC EDITION)');
  console.log('  《巨洞冒险》1977 经典 350 分双语复古终端版');
  console.log('============================================================');
  console.log(`  本地访问地址: ${url}`);
  console.log('  按 Ctrl+C 停止本地服务\n');
  openBrowser(url);
});
