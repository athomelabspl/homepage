// Local editor for the By Heart blog. Run with: npm run cms
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { CmsError, ROOT, list, read, save, move } from './store.mjs';

const PORT = Number(process.env.CMS_PORT ?? 4400);
const APP = path.resolve(import.meta.dirname, '../..');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript','.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2',
};

function sendFile(res, base, relative) {
  const file = path.resolve(base, `.${path.posix.normalize(`/${relative}`)}`);
  if (!file.startsWith(base + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404).end('Not found');
    return;
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}

function sendJson(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(value));
}

async function readBody(req) {
  let text = '';
  for await (const chunk of req) {
    text += chunk;
    if (text.length > 2_000_000) throw new CmsError(413, 'Too large.');
  }
  return JSON.parse(text || '{}');
}

const server = http.createServer(async (req, res) => {
  try {
    // Only this computer, only this address: stops other websites reaching the editor through your browser.
    if (![`localhost:${PORT}`, `127.0.0.1:${PORT}`].includes(req.headers.host)) throw new CmsError(403, 'Forbidden.');
    const url = new URL(req.url, 'http://localhost');
    const route = decodeURIComponent(url.pathname);
    const [, api, action, place, slug] = route.split('/');

    if (api === 'api') {
      if (req.method === 'GET' && action === 'articles') return sendJson(res, 200, list());
      if (req.method === 'GET' && action === 'article') return sendJson(res, 200, read(place, slug));
      if (req.method === 'POST') {
        if (req.headers['x-cms'] !== '1') throw new CmsError(403, 'Forbidden.');
        if (action === 'article') return sendJson(res, 200, save(place, slug, await readBody(req)));
        if (action === 'move') return sendJson(res, 200, move(place, slug));
      }
      throw new CmsError(404, 'Unknown request.');
    }

    if (route === '/') return sendFile(res, path.join(APP, 'tools/cms'), 'index.html');
    if (route === '/marked.js') return sendFile(res, path.join(APP, 'node_modules/marked/lib'), 'marked.esm.js');
    if (route === '/facets.js') return sendFile(res, path.join(APP, 'src/utils'), 'byHeartFacets.mjs');
    if (route.startsWith('/styles/')) return sendFile(res, path.join(APP, 'src/styles'), route.slice(8));
    return sendFile(res, path.join(ROOT, 'public'), route);
  } catch (error) {
    if (!(error instanceof CmsError)) console.error(error);
    sendJson(res, error.status ?? 500, { error: error.message });
  }
});

server.listen(PORT, '127.0.0.1', () => console.log(`By Heart editor: http://localhost:${PORT}`));
