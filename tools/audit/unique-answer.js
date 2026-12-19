#!/usr/bin/env node
/*
 * 唯一正解檢驗：盡量替每個干擾項辯護，把可能有第二個合理答案的題挑出來。
 *
 *   node tools/audit/unique-answer.js [--json 輸出] [--kind 題型]
 *
 * 三種題型結構不同，檢驗方式也不同：
 *
 * 1. 四選一（詞彙／語法／綜合測驗／獨立篇章結構／閱讀）
 *    逐選項回填，列出可辯護的訊號：同字根同詞性的選項、兩個以上選項都能在
 *    原文找到字面依據、正解是最長選項（可被長度猜中）等。
 *
 * 2. 文意選填（10 格共用 10 字，每字只用一次）
 *    這一題型可以算得很硬：把「哪個字在文法上填得進哪一格」畫成二分圖，
 *    正解是一組完美匹配。只要同一詞性類別裡有兩個以上的字，文法就擋不住
 *    互換，唯一性全靠語意。工具輸出每一格的「同詞性競爭者數」，數字大的
 *    就是必須靠語意把關、也最需要人工覆核的格。
 *
 * 3. 篇章結構五選四（4 格 5 句，1 句不用）
 *    沒被用到的那一句是真正的陷阱。工具檢查解說有沒有處理它，並列出每一格
 *    與未用句的銜接線索重疊程度，重疊高的要人工判。
 */
const fs = require('fs');
const { extract } = require('./extract-bank');

// ---------- 詞性推定 ----------
const ADJ = /(ous|ful|ive|able|ible|ic|ical|less|ant|ent|ary|al|ish|like|proof|worthy)$/;
const ADV = /ly$/;
const NOUN = /(tion|sion|ment|ness|ity|ance|ence|ism|ship|hood|dom|ure|age|ist|ian|or|er|ee|cy|th)$/;
const VERB = /(ize|ise|ify|ate|en)$/;
// 字尾規則擋不住的常見字，直接列。
const LEX = {
  noun: ('risk function atmosphere point habit space light curtain mask length level benefit number condition problem '
    + 'symbol advantage shelf label route crossing pavement order chance rule note message community interest study '
    + 'result data source average chart table group member reason purpose effect cause evidence detail claim').split(' '),
  verb: ('retain delay depend boost lower find help keep make take give leave bring hold reach choose save build '
    + 'introduce promise show tell ask answer check compare measure record report explain suggest recommend avoid '
    + 'allow require cause lead point turn run set put move carry cover meet pass draw open close start stop').split(' '),
  adj: ('minimal dramatic unproductive ideal vital quiet dark shy ready able free safe clear plain simple whole '
    + 'likely unlikely common rare steady strict loose tight brief short long wide narrow deep high low').split(' '),
  adv: ('also often rarely instead however therefore nevertheless moreover thus hence still yet already soon later').split(' ')
};
function posOf(word) {
  const w = String(word).trim().toLowerCase();
  if (/\s/.test(w)) {
    // 片語：依首字判斷（depend on 是動詞片語，point to 也是）
    const head = w.split(/\s+/)[0];
    if (LEX.verb.includes(head) || VERB.test(head)) return 'verb';
    if (LEX.noun.includes(head)) return 'noun';
    return 'phrase';
  }
  for (const [p, list] of Object.entries(LEX)) if (list.includes(w)) return p;
  if (ADV.test(w) && !/^(early|only|likely|lonely|friendly|lively|daily|weekly|monthly|costly|ugly)$/.test(w)) return 'adv';
  if (NOUN.test(w)) return 'noun';
  if (ADJ.test(w)) return 'adj';
  if (VERB.test(w)) return 'verb';
  if (/(ed|ing)$/.test(w)) return 'verbform';
  if (/s$/.test(w)) return 'noun';
  return 'unknown';
}
// 解說裡若明寫詞性，以解說為準（作者的意圖最可靠）。
function posFromWhy(why) {
  if (!why) return null;
  // 「avoid 接名詞」是在講受詞，不是在講這一格的詞性，所以「接／後接」前面的詞性不算數。
  const own = why.replace(/[接後]\s*(名詞|動詞|形容詞|副詞)/g, '');
  if (/形容詞/.test(own)) return 'adj';
  if (/副詞/.test(own)) return 'adv';
  if (/名詞/.test(own)) return 'noun';
  if (/不定詞|原形|動詞/.test(own)) return 'verb';
  return null;
}

const STOP = new Set(('a an the of to in on at for from by with as and or but not is are was were be been being do does did '
  + 'it its this that these those he she they we you i his her their our your my s t will would can could may might must '
  + 'have has had there then than so if when while which who whom whose what where why how all any some no more most').split(' '));
function content(s) {
  return [...new Set((String(s).toLowerCase().match(/\b[a-z]+(?:['’-][a-z]+)*\b/g) || [])
    .filter(w => w.length > 2 && !STOP.has(w)))];
}
function stem(w) { return w.replace(/(ies)$/, 'y').replace(/(ed|ing|es|s)$/, '').replace(/([bdfglmnprt])\1$/, '$1'); }
function root(w) { return stem(w).replace(/(tion|sion|ment|ness|ity|ance|ence|ive|ous|ful|able|ible|al|ly)$/, ''); }

// ---------- 1. 四選一 ----------
function checkFourOption(r) {
  const flags = [];
  const opts = r.options.map(o => String(o));
  const key = opts[r.ansIndex];
  const others = opts.filter((_, i) => i !== r.ansIndex);

  // 同字根：兩個選項削掉字尾後相同，常見於刻意考詞形，但也可能兩個都講得通。
  const roots = opts.map(o => content(o).map(root).join('|'));
  for (let i = 0; i < opts.length; i++) {
    for (let j = i + 1; j < opts.length; j++) {
      if (roots[i] && roots[i] === roots[j]) flags.push(`同字根選項：${opts[i]} / ${opts[j]}`);
    }
  }
  // 同詞性且都是單字：純靠語意分勝負，是雙解的主要來源。
  if (opts.every(o => !/\s/.test(o.trim()))) {
    const ps = opts.map(posOf);
    const same = ps.filter(p => p === ps[r.ansIndex]).length;
    if (same === opts.length) flags.push(`四個選項同詞性（${ps[r.ansIndex]}）`);
  }
  // 原文字面依據：題組題若有兩個以上選項的實詞都出現在原文，干擾項就有得辯。
  if (r.passage) {
    const p = String(r.passage).toLowerCase();
    const support = opts.map(o => {
      const ts = content(o);
      if (!ts.length) return 0;
      return ts.filter(t => p.includes(t) || p.includes(stem(t))).length / ts.length;
    });
    const keyS = support[r.ansIndex];
    const rivals = support.map((s, i) => ({ s, i })).filter(x => x.i !== r.ansIndex && x.s >= 0.8);
    if (rivals.length && keyS <= Math.max(...rivals.map(x => x.s))) {
      flags.push(`干擾項的字面依據不低於正解（${rivals.map(x => opts[x.i]).join('；')}）`);
    }
    if (keyS >= 0.8 && support.every((s, i) => i === r.ansIndex || s < 0.4)) {
      flags.push('正解是唯一能在原文抄到字面的選項（可被字面比對猜中）');
    }
  }
  // 長度線索
  const lens = opts.map(o => o.length);
  if (lens[r.ansIndex] === Math.max(...lens) && Math.max(...lens) > 1.35 * (lens.reduce((a, b) => a + b, 0) - Math.max(...lens)) / (lens.length - 1)) {
    flags.push('正解明顯最長（可被長度猜中）');
  }
  return flags;
}

// ---------- 2. 文意選填 ----------
function checkWordfill(groupRows) {
  const pool = groupRows[0].options;
  const posPool = pool.map(w => posOf(w));
  const perBlank = groupRows.map(r => {
    const declared = posFromWhy(r.why);
    const mine = declared || posOf(r.answer);
    // 同詞性（含 unknown／phrase 這類判不出來的，一律算競爭者，寧可多報）
    const rivals = pool.filter((w, j) => j !== r.ansIndex
      && (posPool[j] === mine || posPool[j] === 'unknown' || mine === 'unknown'));
    return { id: r.id, blank: r.blankNo, answer: r.answer, pos: mine, rivals: rivals.length, rivalWords: rivals };
  });
  return { pool, posPool, perBlank };
}

// ---------- 3. 篇章結構五選四 ----------
function checkSentenceBank(groupRows) {
  const pool = groupRows[0].options;
  const used = new Set(groupRows.map(r => r.answer));
  const unused = pool.filter(s => !used.has(s));
  const whys = groupRows.map(r => r.why || '').join(' ');
  // 未用句有沒有被任何一條解說處理到
  const addressed = unused.some(u => content(u).some(t => whys.toLowerCase().includes(t)))
    || /未用|沒用到|多出|未選|剩下|不用的/.test(whys);
  // 未用句與各正解句的實詞重疊：重疊高代表它跟那一格講的是同一件事，容易兩可
  const overlap = groupRows.map(r => {
    const a = new Set(content(r.answer).map(stem));
    const best = unused.map(u => {
      const b = content(u).map(stem);
      return b.length ? b.filter(t => a.has(t)).length / b.length : 0;
    });
    return { id: r.id, blank: r.blankNo, overlap: Math.max(0, ...best) };
  });
  return { unused, addressed, overlap };
}

// ---------- 主程式 ----------
if (require.main === module) {
  const rows = extract();
  const report = { fourOption: [], wordfill: [], sentencebank: [] };

  // 四選一
  for (const r of rows.filter(r => !r.shared)) {
    const flags = checkFourOption(r);
    if (flags.length) report.fourOption.push({ id: r.id, kind: r.kind, vol: r.vol, tag: r.tag, flags });
  }

  // 題組型
  const groups = new Map();
  for (const r of rows.filter(r => r.shared)) {
    if (!groups.has(r.group)) groups.set(r.group, []);
    groups.get(r.group).push(r);
  }
  for (const [gid, g] of groups) {
    g.sort((a, b) => a.blankNo - b.blankNo);
    if (g[0].kind === 'wordfill') report.wordfill.push({ group: gid, title: g[0].title, ...checkWordfill(g) });
    else report.sentencebank.push({ group: gid, title: g[0].title, ...checkSentenceBank(g) });
  }

  // 輸出摘要
  const byFlag = {};
  for (const f of report.fourOption) for (const x of f.flags) {
    const key = x.replace(/：.*$/, '').replace(/（.*$/, '');
    byFlag[key] = (byFlag[key] || 0) + 1;
  }
  const n4 = rows.filter(r => !r.shared).length;
  console.log(`四選一 ${n4} 題，${report.fourOption.length} 題帶風險訊號：`);
  for (const [k, v] of Object.entries(byFlag).sort((a, b) => b[1] - a[1])) console.log('  ', v, k);

  const rivalDist = {};
  let worst = [];
  for (const w of report.wordfill) for (const b of w.perBlank) {
    rivalDist[b.rivals] = (rivalDist[b.rivals] || 0) + 1;
    if (b.rivals >= 4) worst.push(`${b.id} ${b.answer}(${b.pos}) 同詞性競爭者 ${b.rivals}`);
  }
  console.log(`\n文意選填 ${report.wordfill.length} 篇 ${report.wordfill.length * 10} 格，每格的同詞性競爭者數分布：`);
  console.log('  ', JSON.stringify(rivalDist));
  console.log('   需靠語意把關（競爭者 ≥4）的格數：', worst.length);

  const notAddressed = report.sentencebank.filter(s => !s.addressed);
  const highOverlap = report.sentencebank.flatMap(s => s.overlap.filter(o => o.overlap >= 0.34).map(o => `${o.id} 與未用句重疊 ${(o.overlap * 100).toFixed(0)}%`));
  console.log(`\n篇章結構五選四 ${report.sentencebank.length} 篇：`);
  console.log('   解說完全沒處理未用句的篇數：', notAddressed.length, notAddressed.map(s => s.group).join(' '));
  console.log('   與未用句實詞重疊 ≥34% 的格數：', highOverlap.length);

  const ji = process.argv.indexOf('--json');
  if (ji >= 0) fs.writeFileSync(process.argv[ji + 1], JSON.stringify(report, null, 1));
}

module.exports = { checkFourOption, checkWordfill, checkSentenceBank, posOf };
