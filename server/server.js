'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { WebSocketServer } = require('ws');

// ===== Config =====
const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT) || 8787;
const WIDTH = Number(process.env.CANVAS_WIDTH) || 1000;
const HEIGHT = Number(process.env.CANVAS_HEIGHT) || 1000;
const COOLDOWN_SEC = Number(process.env.COOLDOWN_SEC) || 1;
const IP_LIMIT_PER_MIN = Number(process.env.IP_LIMIT_PER_MIN) || 480;
const PALETTE = [
  '#FFFFFF','#F5F5F5','#E0E0E0','#BDBDBD','#9E9E9E','#757575','#424242','#000000',
  '#FFCDD2','#FF99AA','#FF6B9D','#E91E63','#E50000','#B71C1C','#7F0000','#FF4500',
  '#FF8A65','#FFA800','#FFD635','#FFF59D','#E5D900','#C0CA33','#94E044','#02BE01',
  '#00A368','#26A69A','#00D3DD','#51E9F4','#B2EBF2','#3690EA','#0083C7','#2450A4',
  '#0000EA','#3F51B5','#7E57C2','#811E9F','#B44AC0','#CF6EE4','#F8BBD0','#FFA7D1',
  '#FFECB3','#FFE0B2','#FFCCBC','#D7CCC8','#BCAAA4','#A1887F','#8D6E63','#6D482F',
  '#FFDAB9','#F5CBA7','#E8B48C','#D19A66','#B07A45','#8A5A2B','#5D4037','#3E2723',
  '#E8F5E9','#C8E6C9','#A5D6A7','#81C784','#FFF9C4','#F0F4C3','#D1C4E9','#BBDEFB',
  '#FAFAFA','#ECEFF1','#CFD8DC','#B0BEC5','#90A4AE','#78909C','#607D8B','#455A64',
  '#37474F','#263238','#1A202C','#111318','#FAF6F0','#EFEBE4','#DCD6CC','#B8B0A4',
  '#8C8275','#635B51','#3B332B','#211A1D','#FFF5EE','#FFEEE2','#FFE5D4','#FFD7BE',
  '#FFC8A8','#F7B794','#EBA07A','#DE8B68','#C97556','#AD5D45','#8C4633','#693224',
  '#F9E4C8','#F2CE99','#E0AE68','#C48B45','#9C632E','#73421B','#F7D4D8','#F2A7B3',
  '#E07A8C','#C25268','#EAD7C5','#C7A78B','#FFE4EC','#FFB3C6','#FF85A1','#FF4D6D',
  '#FF1E56','#D90429','#A4133C','#800F2F','#590D22','#3B0412','#FFD6D6','#FFA5A5',
  '#FA7070','#EF3B36','#C92A2A','#991B1B','#611111','#E5989B','#B56576','#6D2E46',
  '#FFF0E5','#FFD1B3','#FFB085','#FF9248','#FF6D00','#E65100','#BF360C','#872308',
  '#4E1405','#FF7F50','#F46036','#D94E28','#B33F1E','#E07A5F','#C85A32','#9A3B1E',
  '#FFFDF0','#FFF3B0','#FFE66D','#FFC300','#FFAA00','#E08E00','#B86E00','#8A4F00',
  '#5C3300','#F4E285','#E9C46A','#D4A338','#A87C28','#7D5A18','#FFEE32','#C9B800',
  '#F1F8E9','#DCEDC8','#C5E1A5','#AED581','#9CCC65','#7CB342','#558B2F','#33691E',
  '#1B4314','#0D260A','#B9FBC0','#52B788','#40916C','#2D6A4F','#1B4332','#081C15',
  '#D9ED92','#B5E48C','#76C893','#A3B18A','#6B705C','#588157','#3A5A40','#4A5D23',
  '#E0F7FA','#80DEEA','#26C6DA','#00ACC1','#00838F','#006064','#00363A','#99E2B4',
  '#64DFDF','#48BFE3','#00F5D4','#00BBF9','#0A9396','#005F73','#5F9EA0','#2F4F4F',
  '#E3F2FD','#90CAF9','#64B5F6','#42A5F5','#1E88E5','#1565C0','#0D47A1','#072A60',
  '#031536','#A2D2FF','#4361EE','#3A0CA3','#1D3557','#457B9D','#A8DADC','#5C6BC0',
  '#3949AB','#283593','#1A237E','#748CAB','#3E5C76','#0D1B2A','#F3E5F5','#E1BEE7',
  '#CE93D8','#BA68C8','#AB47BC','#8E24AA','#6A1B9A','#4A148C','#28064F','#B388FF',
  '#7C4DFF','#651FFF','#311B92','#FF70A6','#FF007F','#F72585','#B5179E','#7209B7',
  '#480CA8','#3C096C','#F5EBE0','#E3D5CA','#D5BDAF','#C6AC8F','#9C6644','#7F5539',
  '#582F0E','#3D1E05','#24140E','#E5E7EB','#9CA3AF','#6B7280','#D4AF37','#CD7F32'
];
if (PALETTE.length !== 256 || PALETTE[0] !== '#FFFFFF') throw new Error('palette must be 256 with white first');

const SIZE = WIDTH * HEIGHT;
const COOLDOWN_MS = COOLDOWN_SEC * 1000;
const DIR = __dirname;
const CANVAS_FILE = path.join(DIR, 'canvas.bin');
const META_FILE = path.join(DIR, 'meta.json');
const HISTORY_FILE = path.join(DIR, 'history.jsonl');

const board = new Uint8Array(SIZE);
const meta = new Map(); // idx -> {author, time}
const tokenLast = new Map();
const ipHits = new Map();
let dirty = false;
let version = 0;
let cachedGzip = null, cachedBrotli = null, cacheVersion = -1;

function cleanNick(n) {
  if (typeof n !== 'string') return '匿名';
  const s = n.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 20);
  return s || '匿名';
}

function loadState() {
  try {
    const buf = fs.readFileSync(CANVAS_FILE);
    if (buf.length === SIZE) { board.set(buf); console.log('loaded canvas.bin'); }
    else console.log('canvas.bin size mismatch, starting blank');
  } catch (_) { console.log('no canvas.bin, starting blank'); }
  let metaLoaded = false;
  try {
    const obj = JSON.parse(fs.readFileSync(META_FILE, 'utf8'));
    for (const [k, v] of Object.entries(obj)) {
      const idx = Number(k);
      if (Number.isInteger(idx) && idx >= 0 && idx < SIZE && v) meta.set(idx, { author: cleanNick(v.author), time: Number(v.time) || 0 });
    }
    metaLoaded = true;
    console.log('loaded meta.json:', meta.size);
  } catch (_) {}
  if (!metaLoaded) {
    try {
      for (const line of fs.readFileSync(HISTORY_FILE, 'utf8').split('\n')) {
        if (!line.trim()) continue;
        try {
          const r = JSON.parse(line);
          const x = r.x, y = r.y;
          if (Number.isInteger(x) && Number.isInteger(y) && x >= 0 && x < WIDTH && y >= 0 && y < HEIGHT) {
            meta.set(y * WIDTH + x, { author: cleanNick(r.nick || r.nickname), time: Number(r.t || r.timestamp) || 0 });
          }
        } catch (_) {}
      }
      console.log('rebuilt meta from history:', meta.size);
    } catch (_) {}
  }
}

let saving = false;
function saveState() {
  if (!dirty || saving) return;
  saving = true; dirty = false;
  const tmpC = CANVAS_FILE + '.tmp', tmpM = META_FILE + '.tmp';
  fs.writeFile(tmpC, Buffer.from(board), (e1) => {
    if (e1) { console.error('save canvas failed', e1.message); saving = false; return; }
    fs.rename(tmpC, CANVAS_FILE, () => {
      const obj = {};
      for (const [idx, v] of meta) obj[idx] = v;
      fs.writeFile(tmpM, JSON.stringify(obj), (e2) => {
        if (!e2) fs.rename(tmpM, META_FILE, () => { saving = false; });
        else { console.error('save meta failed', e2.message); saving = false; }
      });
    });
  });
}
loadState();
setInterval(saveState, 15000).unref();

function clientIp(req) {
  const cf = req.headers['cf-connecting-ip'];
  if (cf) return String(cf).split(',')[0].trim();
  const xff = req.headers['x-forwarded-for'];
  if (xff) return String(xff).split(',')[0].trim();
  return req.socket.remoteAddress || 'unknown';
}
function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, If-None-Match');
  res.setHeader('Access-Control-Expose-Headers', 'ETag');
}

function getCompressed(kind, cb) {
  if (cacheVersion === version && ((kind === 'br' && cachedBrotli) || (kind === 'gzip' && cachedGzip))) {
    cb(kind === 'br' ? cachedBrotli : cachedGzip); return;
  }
  const raw = Buffer.from(board);
  const done = (err, out) => {
    if (err) { cb(raw); return; }
    if (cacheVersion !== version) { cachedGzip = null; cachedBrotli = null; cacheVersion = version; }
    if (kind === 'br') cachedBrotli = out; else cachedGzip = out;
    cb(out);
  };
  if (kind === 'br') zlib.brotliCompress(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }, done);
  else zlib.gzip(raw, { level: 6 }, done);
}

const server = http.createServer((req, res) => {
  cors(res);
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }
  const u = new URL(req.url, 'http://127.0.0.1');
  if (req.method === 'GET' && u.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, online: wss ? wss.clients.size : 0, width: WIDTH, height: HEIGHT }));
    return;
  }
  if (req.method === 'GET' && u.pathname === '/api/config') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' });
    res.end(JSON.stringify({ width: WIDTH, height: HEIGHT, cooldown: COOLDOWN_SEC, palette: PALETTE }));
    return;
  }
  if (req.method === 'GET' && u.pathname === '/api/canvas') {
    const etag = `"v${version}"`;
    res.setHeader('ETag', etag);
    res.setHeader('Cache-Control', 'public, max-age=5');
    if (req.headers['if-none-match'] === etag) { res.writeHead(304); res.end(); return; }
    const ae = String(req.headers['accept-encoding'] || '');
    res.setHeader('Content-Type', 'application/octet-stream');
    if (ae.includes('br')) getCompressed('br', (out) => { res.setHeader('Content-Encoding', 'br'); res.writeHead(200); res.end(out); });
    else if (ae.includes('gzip')) getCompressed('gzip', (out) => { res.setHeader('Content-Encoding', 'gzip'); res.writeHead(200); res.end(out); });
    else { res.writeHead(200); res.end(Buffer.from(board)); }
    return;
  }
  if (req.method === 'GET' && u.pathname === '/api/pixel') {
    const x = Number(u.searchParams.get('x')), y = Number(u.searchParams.get('y'));
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || x >= WIDTH || y < 0 || y >= HEIGHT) {
      res.writeHead(400, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ error: 'bad coords' })); return;
    }
    const idx = y * WIDTH + x;
    const m = meta.get(idx);
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ x, y, color: board[idx], author: m ? m.author : null, time: m ? m.time : null }));
    return;
  }
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'not found' }));
});

const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 4096 });
function broadcastOnline() {
  const msg = JSON.stringify({ type: 'online', count: wss.clients.size });
  for (const c of wss.clients) if (c.readyState === 1) c.send(msg);
}
function broadcastPixel(x, y, color) {
  const buf = Buffer.alloc(5);
  buf.writeUInt16BE(x, 0); buf.writeUInt16BE(y, 2); buf.writeUInt8(color, 4);
  for (const c of wss.clients) if (c.readyState === 1) c.send(buf, { binary: true });
}

wss.on('connection', (ws, req) => {
  const u = new URL(req.url, 'http://127.0.0.1');
  const token = (u.searchParams.get('token') || '').slice(0, 64) || ('anon-' + Math.random().toString(36).slice(2));
  const nickQ = cleanNick(u.searchParams.get('nick') || '');
  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });
  broadcastOnline();
  const last = tokenLast.get(token) || 0;
  const remain = Math.ceil((COOLDOWN_MS - (Date.now() - last)) / 1000);
  if (last && remain > 0) ws.send(JSON.stringify({ type: 'cooldown', remaining: remain }));
  ws.on('message', (data, isBinary) => {
    if (isBinary) return;
    let msg;
    try { msg = JSON.parse(data.toString()); } catch (_) { return; }
    if (!msg) return;
    if (msg.type === 'ping') return;
    if (msg.type !== 'place') return;
    const x = msg.x, y = msg.y, color = msg.color;
    const nick = cleanNick(typeof msg.nick === 'string' && msg.nick.trim() ? msg.nick : nickQ);
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || x >= WIDTH || y < 0 || y >= HEIGHT ||
        !Number.isInteger(color) || color < 0 || color >= PALETTE.length) {
      ws.send(JSON.stringify({ type: 'error', message: '坐标或颜色不合法' })); return;
    }
    const now = Date.now();
    const ip = clientIp(req);
    const hits = (ipHits.get(ip) || []).filter(t => now - t < 60000);
    hits.push(now); ipHits.set(ip, hits);
    if (hits.length > IP_LIMIT_PER_MIN) {
      ws.send(JSON.stringify({ type: 'error', message: '操作太频繁，请稍候' })); return;
    }
    const lastT = tokenLast.get(token) || 0;
    if (now - lastT < COOLDOWN_MS) {
      ws.send(JSON.stringify({ type: 'cooldown', remaining: Math.ceil((COOLDOWN_MS - (now - lastT)) / 1000), toast: '还在冷却中，请稍候' })); return;
    }
    tokenLast.set(token, now);
    const idx = y * WIDTH + x;
    board[idx] = color;
    meta.set(idx, { author: nick, time: now });
    dirty = true; version++;
    fs.appendFile(HISTORY_FILE, JSON.stringify({ t: now, x, y, c: color, nick }) + '\n', () => {});
    broadcastPixel(x, y, color);
    ws.send(JSON.stringify({ type: 'cooldown', remaining: COOLDOWN_SEC }));
  });
  ws.on('close', broadcastOnline);
  ws.on('error', () => {});
});

setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.isAlive) { ws.terminate(); continue; }
    ws.isAlive = false; ws.ping();
  }
  const cutoff = Date.now() - 60000;
  for (const [ip, arr] of ipHits) {
    const f = arr.filter(t => t > cutoff);
    if (f.length) ipHits.set(ip, f); else ipHits.delete(ip);
  }
}, 30000).unref();

function shutdown() {
  try { fs.writeFileSync(CANVAS_FILE, Buffer.from(board)); } catch (_) {}
  try { const obj = {}; for (const [idx, v] of meta) obj[idx] = v; fs.writeFileSync(META_FILE, JSON.stringify(obj)); } catch (_) {}
  process.exit(0);
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

server.listen(PORT, HOST, () => console.log(`mini-place listening on http://${HOST}:${PORT} ${WIDTH}x${HEIGHT} ${PALETTE.length} colors`));
