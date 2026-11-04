#!/usr/bin/env node
/*
  Rankwright local server
  Serves rankwright-seo-writer.html at http://localhost:8787 and relays AI API calls,
  so providers that block browser requests (DeepSeek, Kimi, Qwen, xAI, Perplexity) work too.
  Runs only on your computer (127.0.0.1). No packages needed: just Node.js 18+.
  Start: node rankwright-server.js        Optional: PORT=9000 node rankwright-server.js
*/
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = +process.env.PORT || 8787;
const APP = path.join(__dirname, 'rankwright-seo-writer.html');
const ALLOWED = [
  'api.anthropic.com', 'api.openai.com', 'generativelanguage.googleapis.com', 'openrouter.ai',
  'api.groq.com', 'api.deepseek.com', 'api.moonshot.ai', 'api.moonshot.cn',
  'dashscope-intl.aliyuncs.com', 'dashscope.aliyuncs.com', 'api.mistral.ai', 'api.x.ai',
  'api.together.xyz', 'api.together.ai', 'api.cerebras.ai', 'api.perplexity.ai',
  'image.pollinations.ai', 'localhost', '127.0.0.1'
].concat((process.env.EXTRA_HOSTS || '').split(',').map(s => s.trim()).filter(Boolean));
const DROP = ['host', 'origin', 'referer', 'cookie', 'connection', 'accept-encoding', 'content-length', 'sec-fetch-mode', 'sec-fetch-site', 'sec-fetch-dest'];

function allowed(host) {
  return ALLOWED.some(h => host === h || host.endsWith('.' + h)) || process.env.ALLOW_ANY_HOST === '1';
}

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://localhost');
  if (u.pathname === '/' || u.pathname === '/index.html') {
    fs.readFile(APP, (err, data) => {
      if (err) { res.writeHead(500); return res.end('Put rankwright-seo-writer.html in the same folder as this server.'); }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(data);
    });
    return;
  }
  if (u.pathname === '/proxy/ping') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end('{"ok":true}');
  }
  if (u.pathname === '/proxy') {
    let target;
    try { target = new URL(u.searchParams.get('u')); } catch (e) { res.writeHead(400); return res.end('Bad target URL'); }
    // AI API calls (POST) only go to known AI hosts. Reading web pages and images (GET) is allowed for any site,
    // so the tool can import images from your website.
    const isRead = req.method === 'GET' && /^https?:$/.test(target.protocol);
    if (!allowed(target.hostname) && !isRead) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: { message: 'Host not allowed: ' + target.hostname + '. Add it with EXTRA_HOSTS=host.com when starting the server.' } }));
    }
    const headers = {};
    for (const [k, v] of Object.entries(req.headers)) if (!DROP.includes(k)) headers[k] = v;
    if (isRead && !allowed(target.hostname)) {
      headers['user-agent'] = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
      headers['accept'] = headers['accept'] || '*/*';
    }
    // Read the whole request body first, then send it upstream with a proper Content-Length.
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => {
      const body = Buffer.concat(chunks);
      if (body.length) headers['content-length'] = body.length;
      go(target, 0, body);
    });
    let current = null;
    // Stop the upstream call only if the browser really disconnects before the answer is complete.
    res.on('close', () => { if (!res.writableFinished && current) current.destroy(); });
    const go = (t, hops, body) => {
      const lib = t.protocol === 'http:' ? http : https;
      const up = lib.request(t, { method: req.method, headers }, upRes => {
        if (isRead && [301, 302, 303, 307, 308].includes(upRes.statusCode) && upRes.headers.location && hops < 5) {
          upRes.resume();
          let next; try { next = new URL(upRes.headers.location, t); } catch (e) { next = null; }
          if (next) return go(next, hops + 1, body);
        }
        const h = Object.assign({}, upRes.headers);
        delete h['access-control-allow-origin']; delete h['transfer-encoding']; delete h['connection'];
        delete h['content-security-policy']; delete h['set-cookie'];
        res.writeHead(upRes.statusCode, h);
        upRes.pipe(res);
      });
      current = up;
      up.on('error', e => {
        if (res.headersSent) return res.end();
        res.writeHead(502, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: { message: 'The local server could not reach ' + t.hostname + ' (' + e.message + '). Check your internet connection, VPN or firewall.' } }));
      });
      up.setTimeout(180000, () => up.destroy(new Error('timed out')));
      up.end(body && body.length ? body : undefined);
    };
    return;
  }
  res.writeHead(404); res.end('Not found');
});

server.listen(PORT, '127.0.0.1', () => {
  const url = 'http://localhost:' + PORT;
  console.log('\n  Rankwright is running at ' + url + '\n  Keep this window open while you work. Press Ctrl+C to stop.\n');
  const cmd = process.platform === 'win32' ? 'start "" "' + url + '"' : process.platform === 'darwin' ? 'open "' + url + '"' : 'xdg-open "' + url + '"';
  exec(cmd, () => {});
});
server.on('error', e => {
  console.error(e.code === 'EADDRINUSE' ? 'Port ' + PORT + ' is busy. Close the other window or run: PORT=9000 node rankwright-server.js' : e.message);
  process.exit(1);
});
