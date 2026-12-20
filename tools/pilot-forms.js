#!/usr/bin/env node
'use strict';
/*
 * 高三試測卷：把 1020 道原創題分成 20 份固定卷，每題恰好出現在一份卷裡。
 *
 *   node tools/pilot-forms.js          # 重新產生 assets/pilot-forms.js
 *   node tools/pilot-forms.js --check  # 只檢查現有檔案是否與題庫一致
 *
 * 為什麼要固定卷：tools/pilot-stats.js 的鑑別度是「這題答對與否」和「同一份卷總分」的
 * 相關，必須每位學生作答同一組題目。一般練習每回隨機抽題，沒辦法拿來算。
 *
 * 分卷規則（可重現，不用亂數）：每一冊的同型題依序發給第 (n + 4 × (冊 − 1)) mod 20 份卷，
 * 所以每份卷都混有多冊的題目，每份 49–53 題，份量接近一回學測第壹部分。
 *
 * 選項指紋 fp 隨卷寫入。題庫改了某題的選項文字，build.js 的洗牌順序就會變，舊的作答字母
 * 對不上新的答案鍵；這時 --check 會失敗，重新產生時版本號 +1，舊版作答碼會被收集工具擋下。
 */
const fs = require('node:fs');
const path = require('node:path');
const pilotCode = require('../assets/pilot-code');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'pilot-forms.js');
const FORMS = 20;
// 卷內大題順序：照學測第壹部分，再把語法、篇章結構基礎插在相近的位置。
const ORDER = ['phrase', 'grammar', 'cloze', 'wordfill', 'structure', 'sentencebank', 'reading'];
// 語法題每冊 10 題、篇章結構基礎每冊 2 篇，照同一規則會疊在同幾份卷上（54 對 48 題）。
// 篇章結構基礎錯開 2 份卷，拿到它的卷就少一題語法，每份卷落在 49–53 題。
const SHIFT = { structure: 2 };

function loadBank() {
  const sandbox = {};
  Function('window', fs.readFileSync(path.join(ROOT, 'data', 'bank-senior.js'), 'utf8'))(sandbox);
  return sandbox.BANK_SENIOR;
}

// 題號 → [題號, 選項]，題組展開成「組-序號」，和 app.js 的 allQids() 一致。
function expand(entry) {
  return entry.b ? entry.b.map((item, n) => [`${entry.i}-${n}`, item.o]) : [[entry.i, entry.o]];
}

function build(bank = loadBank(), version = 1) {
  const forms = Array.from({ length: FORMS }, (_, f) => ({
    key: 'F' + String(f + 1).padStart(2, '0'),
    sections: Object.fromEntries(ORDER.map(kind => [kind, []]))
  }));
  const known = new Set();
  for (const volume of bank.vols) {
    for (const kind of Object.keys(volume)) {
      if (!Array.isArray(volume[kind])) continue;
      if (!ORDER.includes(kind)) throw Error('試測卷不認得的題型：' + kind);
      volume[kind].forEach((entry, n) => {
        forms[(n + 4 * (volume.vol - 1) + (SHIFT[kind] || 0)) % FORMS].sections[kind].push(entry);
        known.add(entry.i);
      });
    }
  }
  return {
    version,
    forms: forms.map(({ key, sections }) => {
      const entries = ORDER.flatMap(kind => sections[kind]);
      const items = entries.flatMap(expand);
      return {
        key,
        sections: ORDER.filter(kind => sections[kind].length).map(kind => [kind, sections[kind].map(e => e.i)]),
        ids: items.map(([id]) => id),
        options: items.map(([, o]) => o.length),
        fp: pilotCode.fingerprint(items)
      };
    })
  };
}

function render(data) {
  return [
    '// 由 tools/pilot-forms.js 產生，不要手動改。高三 20 份固定試測卷，1020 題每題只出現一次。',
    '// 網址：index.html?stage=senior&pilot=F01 … F20。作答碼格式見 assets/pilot-code.js。',
    'const pilotForms = ' + JSON.stringify(data) + ';',
    "if (typeof module === 'object' && module.exports) module.exports = pilotForms;",
    ''
  ].join('\n');
}

function current() {
  if (!fs.existsSync(OUT)) return null;
  delete require.cache[require.resolve(OUT)];
  return require(OUT);
}

// 和現有檔案比對：卷別、題號都一樣但指紋變了，代表題庫改過選項，版本號要往上加。
function next(existing, bank) {
  const fresh = build(bank, 1);
  if (!existing) return fresh;
  const same = JSON.stringify(existing.forms) === JSON.stringify(fresh.forms);
  return build(bank, same ? existing.version : existing.version + 1);
}

if (require.main === module) {
  const existing = current();
  const data = next(existing, loadBank());
  if (process.argv.includes('--check')) {
    if (!existing || JSON.stringify(existing) !== JSON.stringify(data)) {
      console.error('assets/pilot-forms.js 與題庫不一致，請跑 node tools/pilot-forms.js 重新產生（版本號會自動 +1）');
      process.exitCode = 1;
    } else console.log(`試測卷 v${data.version} 與題庫一致`);
  } else {
    fs.writeFileSync(OUT, render(data));
    const sizes = data.forms.map(f => f.ids.length);
    console.log(`已寫出試測卷 v${data.version}：${data.forms.length} 份，每份 ${Math.min(...sizes)}–${Math.max(...sizes)} 題，共 ${sizes.reduce((a, b) => a + b, 0)} 題`);
  }
}

module.exports = { build, next, render, ORDER, FORMS };
