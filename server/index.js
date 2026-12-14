'use strict';

const { createServer } = require('node:http');
const { createReadStream } = require('node:fs');
const { stat } = require('node:fs/promises');
const { resolve, extname } = require('node:path');
const { timingSafeEqual, createHash } = require('node:crypto');
const { generateRound, fingerprint } = require('./generate');
const { makeModel } = require('./model');

const root = resolve(__dirname, '..');
const MIME = { '.js': 'application/javascript', '.html': 'text/html', '.css': 'text/css', '.txt': 'text/plain; charset=utf-8', '.webp': 'image/webp' };
const ROUND_TTL = 6 * 60 * 60 * 1000;
const MAX_ROUNDS = 800;
const MAX_BODY = 420_000;

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

async function readJson(req) {
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] ?? '')) throw new RequestError(415, '請使用網站重新送出。');
  let length = 0;
  const chunks = [];
  // Pause while returning a 413 rather than destroying the socket mid-response.
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    length += chunk.length;
    if (length > MAX_BODY) {
      req.resume();
      throw new RequestError(413, '作答紀錄過大，請重新整理畫面。');
    }
    chunks.push(chunk);
  }
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString());
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Not an object');
    return data;
  } catch {
    throw new RequestError(400, '無法讀取請求。');
  }
}

function matchesCode(value, code) {
  if (typeof value !== 'string' || value.length > 128) return false;
  const digest = s => createHash('sha256').update(s).digest();
  return timingSafeEqual(digest(value), digest(code));
}

function generationSettings(input) {
  const { single, max, mode, hashes, recent } = input;
  if (!Number.isInteger(single) || single < 0 || single > 6 || !Number.isInteger(max) || max < 2 || max > 6 ||
      !['1', '0', 'auto'].includes(mode) || !Array.isArray(hashes) || hashes.length > 4000 ||
      !hashes.every(value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value)) ||
      !Array.isArray(recent) || recent.length > 65) {
    throw new RequestError(400, '練習範圍或出題紀錄有誤。請回到首頁重選。');
  }
  const cleanRecent = recent.map(record => {
    if (!record || typeof record.text !== 'string' || record.text.length > 1700 ||
        !['singles', 'cloze', 'reading'].includes(record.kind)) {
      throw new RequestError(400, '出題紀錄有誤。');
    }
    return { text: record.text, kind: record.kind };
  });
  return {
    range: { single, max },
    mode,
    history: { hashes: [...hashes, ...cleanRecent.map(record => fingerprint(record.text))], recent: cleanRecent }
  };
}

function selectChoice(answers, qid, picked) {
  return typeof qid === 'string' && Object.hasOwn(answers, qid) &&
    Number.isInteger(picked) && picked >= 0 && picked < 4;
}

function settleRound(round, input, submit) {
  if (!submit) {
    if (round.mode === '1') throw new RequestError(403, '請完成整份考卷並交卷後查看答案。');
    const { qid, picked } = input;
    if (!selectChoice(round.answers, qid, picked)) throw new RequestError(400, '請先選擇答案。');
    round.picks[qid] ??= picked;
    return { key: round.answers[qid], picked: round.picks[qid] };
  }
  const { picks } = input;
  const ids = Object.keys(round.answers);
  if (!picks || typeof picks !== 'object' || Array.isArray(picks) ||
      Object.keys(picks).length !== ids.length || ids.some(id => !selectChoice(round.answers, id, picks[id]))) {
    throw new RequestError(400, '請完成全部題目後交卷。');
  }
  if (Object.entries(round.picks).some(([id, picked]) => picks[id] !== picked)) {
    throw new RequestError(409, '已揭曉的答案無法更改。');
  }
  round.picks = picks;
  return { keys: round.answers };
}

async function servePage(res, path, method) {
  if (!['GET', 'HEAD'].includes(method)) throw new RequestError(405, '請使用網站操作。');
  if (path === '/assets/live-config.js') {
    res.writeHead(200, { 'Content-Type': MIME['.js'], 'Cache-Control': 'no-store' });
    return res.end(method === 'HEAD' ? undefined : 'window.G9_LIVE_API = location.origin;\n');
  }
  if (path === '/') path = '/index.html';
  if (!/^\/(?:index\.html|past\.html|review-paper\.txt|assets\/[a-z.-]+\.(?:js|css)|data\/bank\.js|papers\/\d{3}\/p\d{2}\.webp)$/.test(path)) {
    throw new RequestError(404, '找不到這個頁面。');
  }
  const file = resolve(root, '.' + path);
  const info = await stat(file).catch(() => null);
  if (!info?.isFile()) throw new RequestError(404, '找不到這個頁面。');
  res.writeHead(200, { 'Content-Type': MIME[extname(file)], 'Content-Length': info.size, 'Cache-Control': 'no-cache' });
  if (method === 'HEAD') return res.end();
  createReadStream(file).on('error', () => res.destroy()).pipe(res);
}

function createApp({ ask, classCode, pagesOrigin, dailyLimit = 120, simultaneous = 4, timeout = 110_000, servePages = true, log = console.error }) {
  if (typeof ask !== 'function' || !classCode) throw new Error('A model and a class access code are required.');
  let roundsToday = 0;
  let day = new Date().toISOString().slice(0, 10);
  let generating = 0;
  const rounds = new Map();
  const expiry = setInterval(() => {
    const now = Date.now();
    for (const [id, round] of rounds) if (round.expires < now) rounds.delete(id);
  }, 60_000);
  expiry.unref();

  const server = createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    try {
      const path = new URL(req.url, 'http://localhost').pathname;
      if (!path.startsWith('/api/live/')) {
        if (!servePages) throw new RequestError(404, '找不到這個頁面。');
        return await servePage(res, path, req.method);
      }

      const origin = req.headers.origin;
      const sameOrigin = ['http://', 'https://'].some(scheme => origin === scheme + req.headers.host);
      const allowed = origin === pagesOrigin || (servePages && sameOrigin);
      if (origin && !allowed) throw new RequestError(403, '請由國三英文練習網站開啟。');
      if (origin) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Vary', 'Origin');
        res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      }
      if (req.method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
      }
      if (req.method !== 'POST') throw new RequestError(405, '請使用網站操作。');

      const input = await readJson(req);
      if (path === '/api/live/round') {
        if (!matchesCode(input.code, classCode)) throw new RequestError(401, '班級練習代碼不正確，請回首頁確認。');
        const settings = generationSettings(input);
        const today = new Date().toISOString().slice(0, 10);
        if (day !== today) { day = today; roundsToday = 0; }
        if (roundsToday >= dailyLimit) throw new RequestError(429, '今天的即時命題額度已用完。');
        if (generating >= simultaneous || rounds.size + generating >= MAX_ROUNDS) {
          throw new RequestError(429, '目前有多份考卷正在處理，請稍後再試。');
        }
        roundsToday++;
        generating++;
        const cancelled = new AbortController();
        res.on('close', () => cancelled.abort());
        const signal = AbortSignal.any([AbortSignal.timeout(timeout), cancelled.signal]);
        try {
          const result = await generateRound({ ...settings, ask, signal });
          signal.throwIfAborted();
          rounds.set(result.id, { mode: settings.mode, answers: result.answers, picks: {}, expires: Date.now() + ROUND_TTL });
          return send(res, 200, { id: result.id, paper: result.paper, history: result.history });
        } catch (err) {
          if (res.destroyed) return;
          if (!signal.aborted) log('Live generation failed:', err.message);
          throw new RequestError(503, signal.aborted
            ? '這回合的命題與校對超時。可以按原來的按鈕重試。'
            : '這回合未能通過命題與校對。可以按原來的按鈕重試。');
        } finally {
          generating--;
        }
      }

      if (path !== '/api/live/reveal' && path !== '/api/live/submit') throw new RequestError(404, '找不到這個功能。');
      const round = rounds.get(input.id);
      if (!round || round.expires < Date.now()) throw new RequestError(410, '這份考卷已逾時，請從首頁開始新的一回合。');
      return send(res, 200, settleRound(round, input, path === '/api/live/submit'));
    } catch (err) {
      if (res.destroyed) return;
      if (res.headersSent) return res.destroy();
      if (err instanceof RequestError) return send(res, err.status, { error: err.message });
      log('Live practice request failed:', err.message);
      return send(res, 500, { error: '暫時無法處理，請稍後再試。' });
    }
  });
  server.on('close', () => clearInterval(expiry));
  return server;
}

if (require.main === module) {
  const { OPENAI_API_KEY, OPENAI_MODEL = 'gpt-5.4-mini', LIVE_CLASS_CODE, LIVE_PAGES_ORIGIN,
    LIVE_DAILY_LIMIT = '120', LIVE_SIMULTANEOUS = '4', PORT = '8787' } = process.env;
  if (!OPENAI_API_KEY || !LIVE_CLASS_CODE || LIVE_CLASS_CODE.length < 12 || LIVE_CLASS_CODE.length > 128) {
    throw new Error('Set OPENAI_API_KEY and a random LIVE_CLASS_CODE between 12 and 128 characters on the server.');
  }
  if (![LIVE_DAILY_LIMIT, LIVE_SIMULTANEOUS, PORT].every(value => /^[1-9]\d{0,4}$/.test(value))) {
    throw new Error('Generation limits and port must be positive integers.');
  }
  const app = createApp({
    ask: makeModel({ key: OPENAI_API_KEY, name: OPENAI_MODEL }),
    classCode: LIVE_CLASS_CODE,
    pagesOrigin: LIVE_PAGES_ORIGIN ? new URL(LIVE_PAGES_ORIGIN).origin : undefined,
    dailyLimit: Number(LIVE_DAILY_LIMIT),
    simultaneous: Number(LIVE_SIMULTANEOUS)
  });
  app.listen(Number(PORT), () => console.log('Live practice listening on port ' + PORT));
}

module.exports = { createApp };
