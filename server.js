const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const host = '127.0.0.1';
const port = Number(process.env.PORT || 4173);
const root = __dirname;
const clients = new Set();
const events = [];

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8', '.svg': 'image/svg+xml'
};

function sendJson(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(value));
}

function broadcast(event) {
  const payload = `data: ${JSON.stringify(event)}\n\n`;
  for (const client of clients) client.write(payload);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; if (body.length > 65536) req.destroy(new Error('Payload demasiado grande')); });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || host}`);

  if (req.method === 'POST' && url.pathname === '/api/events') {
    try {
      const body = await readBody(req);
      const event = JSON.parse(body);
      if (!event.name || !event.status) return sendJson(res, 400, { error: 'Se requieren name y status' });
      const enriched = { id: `${Date.now()}-${events.length + 1}`, timestamp: new Date().toISOString(), ...event };
      events.push(enriched);
      if (events.length > 200) events.shift();
      broadcast(enriched);
      sendJson(res, 201, enriched);
    } catch (error) {
      sendJson(res, 400, { error: error.message || 'Evento inválido' });
    }
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/events') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.write(`data: ${JSON.stringify({ id: 'snapshot', type: 'system', name: 'Conexión', status: 'connected', detail: 'Monitoreo en línea activo' })}\n\n`);
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/events/snapshot') {
    sendJson(res, 200, events);
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/events/reset') {
    events.length = 0;
    broadcast({ id: 'reset', type: 'system', name: 'Panel', status: 'reset', detail: 'Historial limpiado' });
    sendJson(res, 200, { ok: true });
    return;
  }

  let pathname = decodeURIComponent(url.pathname);
  if (pathname === '/') pathname = '/index.html';
  const filePath = path.resolve(root, `.${pathname}`);
  if (!filePath.startsWith(root)) return sendJson(res, 403, { error: 'Ruta no permitida' });

  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(error.code === 'ENOENT' ? 404 : 500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(error.code === 'ENOENT' ? 'No encontrado' : 'Error interno');
      return;
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(filePath)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
});

server.listen(port, host, () => console.log(`DevTask live panel: http://${host}:${port}`));
