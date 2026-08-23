#!/usr/bin/env node
/**
 * ShipCalm hello-world — the first vanity-hostname app service
 * (app-services Phase 10, plan 10-03, D10-6).
 *
 * Zero-dependency node http server. Platform contract:
 *   - listens on PORT (injected by the platform; matches start.port)
 *   - answers GET /health with 200 (public readiness probe)
 *   - authenticated requests arrive with proxy-injected identity headers
 *     (x-marvin-user-id / x-marvin-org-id, plus the signed
 *     x-marvin-identity envelope) — spoof-proof: the edge strips any
 *     inbound x-marvin* headers before re-injecting.
 */

'use strict';

const http = require('http');

const PORT = Number(process.env.PORT || 8080);

const server = http.createServer((req, res) => {
  const path = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && path === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('ok');
    return;
  }

  if (req.method === 'GET' && path === '/') {
    const userId = req.headers['x-marvin-user-id'];
    const orgId = req.headers['x-marvin-org-id'];
    const lines = ['Hello from ShipCalm 👋'];
    if (userId) lines.push(`You are user ${userId}.`);
    if (orgId) lines.push(`Visiting from org ${orgId}.`);
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(lines.join('\n') + '\n');
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('not found\n');
});

server.listen(PORT, () => {
  console.log(`shipcalm web listening on :${PORT} (health: /health)`);
});
