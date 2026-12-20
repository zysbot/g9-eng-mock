#!/usr/bin/env node
'use strict';
/*
 * 試測作答碼 → 每份卷一個 CSV，直接交給 tools/pilot-stats.js。
 *
 *   node tools/pilot-collect.js 作答碼.txt [更多檔案…] [--out pilot-data]
 *   node tools/pilot-stats.js pilot-data/F07.csv --stage senior
 *
 * 輸入可以是任何文字：學生貼在表單、聊天室或文件裡的整段內容都行，工具只挑出作答碼。
 * 擋下的作答碼會逐筆列出原因，不會默默丟掉。
 *
 * 輸出的 CSV 首列是題號、之後每列一位學生，格式就是 pilot-stats.js 吃的那種。
 * 這份 CSV 只有選項字母，沒有任何可以辨識學生的資料；建議仍放在 repo 外（預設
 * pilot-data/ 已列入 .gitignore）。
 */
const fs = require('node:fs');
const path = require('node:path');
const pilotCode = require('../assets/pilot-code');
const pilotForms = require('../assets/pilot-forms');
const { build } = require('./pilot-forms');

// 回傳 { forms: Map(卷別 → { ids, rows[] }), rejected[], duplicates }。
function collect(text, forms = pilotForms, liveFp = currentFingerprints()) {
  const byKey = new Map(forms.forms.map(form => [form.key, form]));
  const { good, bad } = pilotCode.scan(text);
  const rejected = bad.slice();
  const seen = new Map();
  let duplicates = 0;
  const out = new Map();
  for (const entry of good) {
    const form = byKey.get(entry.form);
    const reject = reason => rejected.push({ code: entry.code, reason });
    if (entry.version !== forms.version) { reject(`試測卷版本 v${entry.version} 已停用，目前是 v${forms.version}`); continue; }
    if (!form) { reject(`沒有 ${entry.form} 這份卷`); continue; }
    if (entry.fp !== form.fp || liveFp.get(form.key) !== form.fp) {
      reject('選項指紋與目前題庫不符：作答後題庫改過這份卷的選項，字母已對不上答案鍵');
      continue;
    }
    if (entry.letters.length !== form.ids.length) { reject(`題數不符：應有 ${form.ids.length} 題，收到 ${entry.letters.length} 題`); continue; }
    const over = [...entry.letters].findIndex((letter, n) => pilotCode.LETTERS.indexOf(letter) >= form.options[n]);
    if (over >= 0) { reject(`第 ${over + 1} 題（${form.ids[over]}）只有 ${form.options[over]} 個選項，收到 ${entry.letters[over]}`); continue; }
    const key = entry.form + '|' + entry.nonce;
    if (seen.has(key)) {
      if (seen.get(key) === entry.letters) duplicates++;
      else reject('同一個作答序號出現兩組不同答案：先收到的那筆已保留，這筆需要人工確認');
      continue;
    }
    seen.set(key, entry.letters);
    if (!out.has(form.key)) out.set(form.key, { ids: form.ids, rows: [] });
    out.get(form.key).rows.push([...entry.letters]);
  }
  return { forms: out, rejected, duplicates };
}

// 依目前的建置產物重算每份卷的指紋，防止 assets/pilot-forms.js 沒跟著題庫更新。
function currentFingerprints() {
  return new Map(build(undefined, pilotForms.version).forms.map(form => [form.key, form.fp]));
}

function toCsv({ ids, rows }) {
  return [ids, ...rows].map(row => row.join(',')).join('\n') + '\n';
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  const oi = argv.indexOf('--out');
  const outDir = oi >= 0 ? argv[oi + 1] : 'pilot-data';
  const files = argv.filter((a, i) => !a.startsWith('--') && i !== oi + 1);
  if (!files.length) {
    console.error('用法：node tools/pilot-collect.js 作答碼.txt [更多檔案…] [--out pilot-data]');
    process.exitCode = 1;
  } else {
    const text = files.map(f => fs.readFileSync(f, 'utf8')).join('\n');
    const res = collect(text);
    fs.mkdirSync(outDir, { recursive: true });
    for (const [key, data] of [...res.forms].sort()) {
      const file = path.join(outDir, key + '.csv');
      fs.writeFileSync(file, toCsv(data));
      const note = data.rows.length < 2 ? '（少於 2 份，pilot-stats 還不能算）' : data.rows.length < 30 ? '（少於 30 份，數字僅供參考）' : '';
      console.log(`${key}：${data.rows.length} 份 → ${file}${note}`);
    }
    if (res.duplicates) console.log(`重複貼上的作答碼 ${res.duplicates} 筆，已合併`);
    for (const r of res.rejected) console.log(`[擋下] ${r.code.slice(0, 24)}…：${r.reason}`);
    if (!res.forms.size) console.log('沒有找到可用的作答碼');
    else console.log(`\n下一步：node tools/pilot-stats.js ${path.join(outDir, '<卷別>.csv')} --stage senior`);
  }
}

module.exports = { collect, toCsv, currentFingerprints };
