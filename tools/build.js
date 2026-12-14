#!/usr/bin/env node
/*
 * 把 content/v1.js ~ v6.js 的明文題庫，編譯成 data/bank.js。
 * 做三件事：
 *   1. 驗證題目格式（空格數量、選項、解答索引、解說是否齊全）
 *   2. 打散選項順序，避免正解都落在同一個位置
 *   3. 把「正解 + 解說 + 考點」編碼後才寫進檔案，網頁原始碼裡看不到答案
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('node:child_process');
const reviewPacket = require('../assets/review-packet');

const ROOT = path.join(__dirname, '..');
const SALT = 'g9em-v1';

// ---------- 編碼（與 app.js 的解碼必須完全一致） ----------
function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}
function keystream(seed, len) {
  let x = seed >>> 0 || 0x9e3779b9;
  const out = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    x ^= x << 13; x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5; x >>>= 0;
    out[i] = (x >>> ((i % 4) * 8)) & 0xff;
  }
  return out;
}
function seal(obj, id) {
  const bytes = Buffer.from(JSON.stringify(obj), 'utf8');
  const ks = keystream(fnv1a(id + '|' + SALT), bytes.length);
  const out = Buffer.alloc(bytes.length);
  for (let i = 0; i < bytes.length; i++) out[i] = bytes[i] ^ ks[i];
  return out.toString('base64');
}

// ---------- 可重現的亂數（同一份題庫每次編譯結果一致） ----------
function rng(seedStr) {
  let s = fnv1a(seedStr);
  return function () {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
function shuffleOpts(opts, ans, seedStr) {
  const r = rng(seedStr);
  const idx = opts.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return { opts: idx.map(i => opts[i]), ans: idx.indexOf(ans) };
}

// ---------- 考點白名單：擋下越冊的文法 ----------
const TAG_SCOPE = JSON.parse(fs.readFileSync(path.join(__dirname, 'tag-scope.json'), 'utf8')).scope;

// ---------- 驗證 ----------
const problems = [];
function checkTagScope(vol, id, tag) {
  const allowed = TAG_SCOPE['v' + vol];
  if (!allowed) return;
  if (!allowed.includes(tag)) {
    problems.push(`${id}: 考點「${tag}」不在第${vol}冊的白名單上。確認這個考點真的屬於第${vol}冊（對照三版本進度表）後，再把它加進 tools/tag-scope.json 的 v${vol}。`);
  }
}
function checkItem(id, it, needQ) {
  if (needQ && (!it.q || !/_{3,}/.test(it.q))) problems.push(`${id}: 題幹缺少 ___ 空格`);
  if (!Array.isArray(it.opts) || it.opts.length !== 4) problems.push(`${id}: 選項必須 4 個`);
  else if (new Set(it.opts).size !== 4) problems.push(`${id}: 選項有重複`);
  if (typeof it.ans !== 'number' || it.ans < 0 || it.ans > 3) problems.push(`${id}: ans 超出範圍`);
  if (!it.why || it.why.length < 10) problems.push(`${id}: 解說太短或缺漏`);
  if (!it.tag) problems.push(`${id}: 缺少考點標籤`);
}

// ---------- 編譯 ----------
const vols = [];
let total = 0;
for (let v = 1; v <= 6; v++) {
  const src = require(path.join(ROOT, 'content', `v${v}.js`));
  const out = { vol: src.vol, label: src.label, focus: src.focus, phrase: [], grammar: [], cloze: [], reading: [] };

  ['phrase', 'grammar'].forEach(kind => {
    src[kind].forEach((it, i) => {
      const id = `v${v}-${kind[0]}${i}`;
      checkItem(id, it, true);
      checkTagScope(v, id, it.tag);
      const sh = shuffleOpts(it.opts, it.ans, id);
      // h 是考點的雜湊，只用來讓同一回合不要抽到兩題同考點，看不出考點本身。
      out[kind].push({ i: id, q: it.q, o: sh.opts, h: fnv1a(it.tag) % 100000, s: seal({ a: sh.ans, w: it.why, t: it.tag }, id) });
      total++;
    });
  });

  src.cloze.forEach((p, pi) => {
    const blanks = (p.passage.match(/__\d+__/g) || []);
    if (blanks.length !== p.items.length) {
      problems.push(`v${v}-cloze${pi}（${p.title}）: 文章有 ${blanks.length} 個空格，但題目有 ${p.items.length} 題`);
    }
    blanks.forEach((b, bi) => {
      if (b !== `__${bi + 1}__`) problems.push(`v${v}-cloze${pi}: 空格編號不連續（${b}）`);
    });
    const items = p.items.map((it, i) => {
      const id = `v${v}-c${pi}-${i}`;
      checkItem(id, it, false);
      checkTagScope(v, id, it.tag);
      const sh = shuffleOpts(it.opts, it.ans, id);
      total++;
      return { o: sh.opts, s: seal({ a: sh.ans, w: it.why, t: it.tag }, id) };
    });
    out.cloze.push({ i: `v${v}-c${pi}`, title: p.title, p: p.passage, ...(p.gloss ? { gloss: p.gloss } : {}), b: items });
  });

  src.reading.forEach((p, pi) => {
    if (!p.passage || p.passage.length < 80) problems.push(`v${v}-reading${pi}: 文章過短`);
    const items = p.items.map((it, i) => {
      const id = `v${v}-r${pi}-${i}`;
      checkItem(id, it, false);
      checkTagScope(v, id, it.tag);
      if (!it.q) problems.push(`${id}: 缺少問句`);
      const sh = shuffleOpts(it.opts, it.ans, id);
      total++;
      return { q: it.q, o: sh.opts, s: seal({ a: sh.ans, w: it.why, t: it.tag }, id) };
    });
    out.reading.push({ i: `v${v}-r${pi}`, title: p.title, p: p.passage, ...(p.gloss ? { gloss: p.gloss } : {}), b: items });
  });

  vols.push(out);
}

if (problems.length) {
  console.error('題庫驗證沒過：');
  problems.forEach(p => console.error('  - ' + p));
  process.exit(1);
}

const payload = {
  built: new Date().toISOString().slice(0, 10),
  total,
  vols
};
fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, 'data', 'bank.js'),
  '/* 由 tools/build.js 產生，請不要直接改這個檔案。要改題目請改 content/v*.js 後重新執行 npm run build。 */\n' +
  'window.BANK = ' + JSON.stringify(payload) + ';\n'
);

const reviewText = execFileSync(process.execPath, [
  path.join(__dirname, 'review-packet.js'), '--numbered', ...reviewPacket.entries
], { encoding: 'utf8' });
if (reviewText.match(/^### /gm)?.length !== 12) throw new Error('固定審查卷須維持 12 題。');
fs.writeFileSync(path.join(ROOT, 'review-paper.txt'), [
  '國三英文練習站｜固定審查卷 R' + reviewPacket.version,
  '第五冊，共 12 題。每題選一個答案。題組的空格與題號一一對應。',
  '網站作答與批改：https://zysbot.github.io/g9-eng-mock/?review=' + reviewPacket.version,
  '題號用於回報問題。請先獨立作答，再於網站交卷查看解說。',
  '', reviewText
].join('\n'));

const sum = vols.map(v => `  第${v.vol}冊：片語 ${v.phrase.length}／文法 ${v.grammar.length}／克漏字 ${v.cloze.length} 篇 ${v.cloze.reduce((a, c) => a + c.b.length, 0)} 題／閱讀 ${v.reading.length} 篇 ${v.reading.reduce((a, c) => a + c.b.length, 0)} 題`).join('\n');
console.log(`驗證通過，共 ${total} 題\n${sum}\n已寫入 data/bank.js`);
