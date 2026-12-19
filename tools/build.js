#!/usr/bin/env node
/*
 * 把明文題庫編譯成網頁讀取的題庫檔：
 *   content/v1.js ~ v6.js → data/bank.js        （國三，window.BANK）
 *   content/s1.js ~ s5.js → data/bank-senior.js （高三，window.BANK_SENIOR）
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

// ---------- 每個學制的設定 ----------
// single：單題（題幹要有 ___ 空格）。grouped：整篇題組（克漏字、篇章結構、閱讀）。
const STAGES = [
  {
    key: 'junior',
    name: '國三',
    prefix: 'v',
    vols: 6,
    single: ['phrase', 'grammar'],
    grouped: ['cloze', 'reading'],
    scopeFile: 'tag-scope.json',
    out: 'bank.js',
    global: 'BANK'
  },
  {
    key: 'senior',
    name: '高三',
    prefix: 's',
    vols: 5,
    single: ['phrase', 'grammar'],
    grouped: ['cloze', 'wordbank', 'structure', 'reading'],
    scopeFile: 'tag-scope-senior.json',
    out: 'bank-senior.js',
    global: 'BANK_SENIOR'
  }
];

const problems = [];

function compile(stage) {
  const TAG_SCOPE = JSON.parse(fs.readFileSync(path.join(__dirname, stage.scopeFile), 'utf8')).scope;

  function checkTagScope(vol, id, tag) {
    const allowed = TAG_SCOPE[stage.prefix + vol];
    if (!allowed) return;
    if (!allowed.includes(tag)) {
      problems.push(`${id}: 考點「${tag}」不在${stage.name}第${vol}冊的白名單上。確認這個考點真的屬於這一冊後，再把它加進 tools/${stage.scopeFile} 的 ${stage.prefix}${vol}。`);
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

  const vols = [];
  let total = 0;
  for (let v = 1; v <= stage.vols; v++) {
    const src = require(path.join(ROOT, 'content', `${stage.prefix}${v}.js`));
    const out = { vol: src.vol, label: src.label, focus: src.focus };
    [...stage.single, ...stage.grouped].forEach(kind => { out[kind] = []; });

    stage.single.forEach(kind => {
      (src[kind] || []).forEach((it, i) => {
        const id = `${stage.prefix}${v}-${kind[0]}${i}`;
        checkItem(id, it, true);
        checkTagScope(v, id, it.tag);
        // 改歸練習題型時保留原題號，讓既有錯題、進度與選項順序仍能對上。
        const practiceKind = it.practiceKind ?? kind;
        if (!stage.single.includes(practiceKind)) {
          problems.push(`${id}: 練習題型 ${practiceKind} 不是此學制的單題題型`);
          return;
        }
        const sh = shuffleOpts(it.opts, it.ans, id);
        // h 是考點的雜湊，只用來讓同一回合不要抽到兩題同考點，看不出考點本身。
        out[practiceKind].push({ i: id, q: it.q, o: sh.opts, h: fnv1a(it.tag) % 100000, s: seal({ a: sh.ans, w: it.why, t: it.tag }, id) });
        total++;
      });
    });

    // 文意選填：整篇共用一個選項池，每個字只用一次。
    // 選項順序整篇洗一次，不能逐題洗，否則同一個字母在不同空格會指到不同的字。
    (stage.grouped.includes('wordbank') ? (src.wordbank || []) : []).forEach((p, pi) => {
      const gid = `${stage.prefix}${v}-w${pi}`;
      const blanks = (p.passage.match(/__\d+__/g) || []);
      if (blanks.length !== p.items.length) {
        problems.push(`${gid}（${p.title}）: 文章有 ${blanks.length} 個空格，但題目有 ${p.items.length} 題`);
      }
      blanks.forEach((b, bi) => {
        if (b !== `__${bi + 1}__`) problems.push(`${gid}: 空格編號不連續（${b}）`);
      });
      if (!Array.isArray(p.pool) || p.pool.length !== p.items.length) {
        problems.push(`${gid}: 選項池要與空格數一樣多（每格一字、每字用一次），目前 ${p.pool ? p.pool.length : 0} 字對 ${p.items.length} 格`);
        return;
      }
      if (new Set(p.pool).size !== p.pool.length) problems.push(`${gid}: 選項池有重複的字`);
      if (new Set(p.items.map(it => it.ans)).size !== p.items.length) problems.push(`${gid}: 有兩格指到同一個字`);
      const order = shuffleOpts(p.pool, 0, gid).opts;
      const items = p.items.map((it, i) => {
        const id = `${gid}-${i}`;
        if (typeof it.ans !== 'number' || it.ans < 0 || it.ans >= p.pool.length) problems.push(`${id}: ans 超出選項池範圍`);
        if (!it.why || it.why.length < 10) problems.push(`${id}: 解說太短或缺漏`);
        if (!it.tag) problems.push(`${id}: 缺少考點標籤`);
        checkTagScope(v, id, it.tag);
        total++;
        return { o: order, s: seal({ a: order.indexOf(p.pool[it.ans]), w: it.why, t: it.tag }, id) };
      });
      out.wordbank.push({ i: gid, title: p.title, p: p.passage, ...(p.gloss ? { gloss: p.gloss } : {}), b: items });
    });

    // 克漏字與篇章結構：文章裡的 __n__ 空格數要與題數一致。
    ['cloze', 'structure'].filter(k => stage.grouped.includes(k)).forEach(kind => {
      (src[kind] || []).forEach((p, pi) => {
        const blanks = (p.passage.match(/__\d+__/g) || []);
        if (blanks.length !== p.items.length) {
          problems.push(`${stage.prefix}${v}-${kind}${pi}（${p.title}）: 文章有 ${blanks.length} 個空格，但題目有 ${p.items.length} 題`);
        }
        blanks.forEach((b, bi) => {
          if (b !== `__${bi + 1}__`) problems.push(`${stage.prefix}${v}-${kind}${pi}: 空格編號不連續（${b}）`);
        });
        const items = p.items.map((it, i) => {
          const id = `${stage.prefix}${v}-${kind[0]}${pi}-${i}`;
          checkItem(id, it, false);
          checkTagScope(v, id, it.tag);
          const sh = shuffleOpts(it.opts, it.ans, id);
          total++;
          return { ...(it.q ? { q: it.q } : {}), o: sh.opts, s: seal({ a: sh.ans, w: it.why, t: it.tag }, id) };
        });
        out[kind].push({ i: `${stage.prefix}${v}-${kind[0]}${pi}`, title: p.title, p: p.passage, ...(p.gloss ? { gloss: p.gloss } : {}), b: items });
      });
    });

    (src.reading || []).forEach((p, pi) => {
      if (!p.passage || p.passage.length < 80) problems.push(`${stage.prefix}${v}-reading${pi}: 文章過短`);
      const items = p.items.map((it, i) => {
        const id = `${stage.prefix}${v}-r${pi}-${i}`;
        checkItem(id, it, false);
        checkTagScope(v, id, it.tag);
        if (!it.q) problems.push(`${id}: 缺少問句`);
        const sh = shuffleOpts(it.opts, it.ans, id);
        total++;
        return { q: it.q, o: sh.opts, s: seal({ a: sh.ans, w: it.why, t: it.tag }, id) };
      });
      out.reading.push({ i: `${stage.prefix}${v}-r${pi}`, title: p.title, p: p.passage, ...(p.gloss ? { gloss: p.gloss } : {}), b: items });
    });

    vols.push(out);
  }
  return { total, vols };
}

const built = STAGES.map(stage => ({ stage, ...compile(stage) }));

if (problems.length) {
  console.error('題庫驗證沒過：');
  problems.forEach(p => console.error('  - ' + p));
  process.exit(1);
}

fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
built.forEach(({ stage, total, vols }) => {
  fs.writeFileSync(
    path.join(ROOT, 'data', stage.out),
    `/* 由 tools/build.js 產生，請不要直接改這個檔案。要改題目請改 content/${stage.prefix}*.js 後重新執行 npm run build。 */\n` +
    `window.${stage.global} = ` + JSON.stringify({ built: new Date().toISOString().slice(0, 10), total, vols }) + ';\n'
  );
});

// ---------- 固定審查卷（國三） ----------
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

built.forEach(({ stage, total, vols }) => {
  const sum = vols.map(v => {
    const parts = [...stage.single, ...stage.grouped].map(kind => {
      const entries = v[kind] || [];
      if (stage.single.includes(kind)) return `${kind} ${entries.length} 題`;
      return `${kind} ${entries.length} 篇 ${entries.reduce((a, c) => a + c.b.length, 0)} 題`;
    });
    return `  ${v.label}：${parts.join('／')}`;
  }).join('\n');
  console.log(`[${stage.name}] 驗證通過，共 ${total} 題\n${sum}\n已寫入 data/${stage.out}`);
});
