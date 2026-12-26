#!/usr/bin/env node
/*
 * 解說品質檢驗：每題的中文解說要同時做到兩件事——
 *   1. 證成正解（指出題幹／原文裡支持正解的依據，而不只是把正解翻成中文）
 *   2. 說明其他選項為何不成立（點名干擾項，或明確寫出排除的理由）
 *
 *   node tools/audit/explain-quality.js [--json 輸出路徑] [--list 題型]
 *
 * 判斷方式是可重現的字串比對，不是語意判讀：所以它找得出「完全沒提到任何
 * 干擾項」這種硬缺陷，但不能保證有提到的解說就正確。被標記的題仍需人工覆核。
 */
const fs = require('fs');
const { extract } = require('./extract-bank');

// 中文的排除語氣。出現其中之一，代表解說有在處理「為什麼不是別的」。
// 「有沒有處理其他選項」的判準刻意放寬：只要解說出現否定／對比語氣，
// 或明白轉向其他選項，就算有處理。寬鬆是為了讓剩下被標記的確實是缺漏，
// 而不是中文寫法沒被規則涵蓋。點名干擾項的比率另外單獨統計。
const EXCLUDE = new RegExp([
  '其他(?!初期|早期|因素(?!$))', '其餘', '各選項', '三者', '另外兩', '另二', '前三', '後三',
  '不(?!代表|信任)[^，。；]', '非', '無', '未', '缺', '僅', '只', '沒', '矛盾', '排除', '錯', '違'
].join('|'));
// 一次排除全部干擾項的總括說法。
const GROUP = /其他|其餘|另外(兩|三)|三者|三個|三項|三樣|均不|都不|皆不|均非|都非|均已|都已/;
// 指向原文證據的語氣。
const EVIDENCE = new RegExp([
  '前(句|文|段)', '後(句|文|段)', '上下文', '文中', '原文', '同一句', '句首', '句尾',
  '語境', '全文', '題幹', '依據', '線索', '呼應', '銜接',
  '第\\s*[一二三四五六七八九十\\d]+\\s*[條點項段行句]',   // 第 3 條、第二段
  '規定', '寫(著|道|出)?', '提到', '指出', '說明', '根據', '依照', '公告', '表格', '圖表', '數據', '舉例'
].join('|'));

const STOP = new Set(('a an the of to in on at for from by with as and or but not is are was were be been being '
  + 'it its this that these those he she they we you i his her their our your my s t').split(' '));

function tokens(s) {
  const text = String(s).toLowerCase();
  const letters = (text.match(/\b[a-z]+(?:['’-][a-z]+)*\b/g) || []).filter(w => w.length > 2 && !STOP.has(w));
  // 數字也要算。像「The 10:20 city bus.」「$580.」這種選項，實詞全是 city/bus/的共用字，
  // 真正能辨認它的是數字；漏掉數字會把「10:20 更早、11:05 公車 11:30 到」這種
  // 逐一否定干擾項的解說誤判成沒處理。
  const numbers = (text.match(/\d+(?::\d+)?(?:[.,]\d+)?/g) || []).filter(w => w.length >= 2);
  return [...letters, ...numbers];
}

// 解說裡是否點名了這個選項：用選項的實詞去比對。
// 解說常把選項寫成原形（turn off），選項本身卻是變化形（turned），所以比對前先削字尾。
function stem(w) {
  return w.replace(/(ies)$/, 'y').replace(/(ed|ing|es|s)$/, '')
    .replace(/([bdfglmnprt])\1$/, '$1');
}
function mentions(why, option) {
  const lower = why.toLowerCase();
  const ts = tokens(option);
  if (!ts.length) return lower.includes(String(option).toLowerCase().trim());
  return ts.some(t => lower.includes(t) || (t.length > 3 && lower.includes(stem(t))));
}

function grade(r) {
  const why = r.why || '';
  const distractors = r.options.filter((_, i) => i !== r.ansIndex);
  const named = distractors.filter(o => mentions(why, o)).length;
  // 解說是中文，干擾項多半是英文句子，中文意譯不會留下可比對的英文字串，
  // 所以「有沒有引據」要連引文、條號、段落指稱一起算，否則會把好解說誤判成缺漏。
  const quotesSource = r.passage
    ? tokens(why).some(t => String(r.passage).toLowerCase().includes(t))
    : false;
  const justifies = mentions(why, r.answer) || EVIDENCE.test(why) || quotesSource;
  // 單字或短片語選項（文法、片語、轉折詞）的解說常寫「後面一定接原形」「of 不能省略」，
  // 句裡的否定詞講的是正解本身，不是在排除別的選項。這類題干擾項就是幾個英文字，
  // 真有處理一定會寫出來，所以改成要點名至少兩個，或用「其他三個」這類總括說法。
  // 2026-12-20 國中標註 45 題：舊規則對國中 15 個沒排除的解說全判成有排除。
  const shortOptions = r.options.every(o => String(o).trim().split(/\s+/).length <= 3);
  const excludes = shortOptions
    ? named >= Math.min(2, distractors.length) || GROUP.test(why)
    : named > 0 || EXCLUDE.test(why);
  return {
    id: r.id, vol: r.vol, kind: r.kind, tag: r.tag,
    chars: why.length, named, distractors: distractors.length,
    justifies, excludes,
    // 兩件事都做到才算合格；只做到一件是「半套」。
    level: justifies && excludes ? (named > 0 ? 'full' : 'soft') : (justifies || excludes ? 'half' : 'fail')
  };
}

if (require.main === module) {
  const rows = extract();
  const graded = rows.map(grade);
  const counts = {};
  const byKind = {};
  for (const g of graded) {
    counts[g.level] = (counts[g.level] || 0) + 1;
    byKind[g.kind] = byKind[g.kind] || { full: 0, soft: 0, half: 0, fail: 0, n: 0, named: 0, slots: 0 };
    byKind[g.kind][g.level]++; byKind[g.kind].n++;
    byKind[g.kind].named += g.named; byKind[g.kind].slots += g.distractors;
  }
  console.log('解說品質（full＝證成正解且點名干擾項；soft＝有排除語氣但未點名；half＝只做到一半；fail＝兩者皆無）');
  console.log(JSON.stringify(counts), '／共', graded.length, '題\n');
  console.log('題型'.padEnd(14), 'full  soft  half  fail   點名干擾項比率');
  for (const [k, v] of Object.entries(byKind)) {
    console.log(k.padEnd(16), String(v.full).padStart(4), String(v.soft).padStart(5), String(v.half).padStart(5),
      String(v.fail).padStart(5), '   ' + (100 * v.named / v.slots).toFixed(1) + '%');
  }
  const bad = graded.filter(g => g.level === 'fail' || g.level === 'half');
  console.log('\n需補寫（half／fail）共', bad.length, '題');
  const listKind = process.argv.includes('--list') ? process.argv[process.argv.indexOf('--list') + 1] : null;
  if (listKind) bad.filter(b => b.kind === listKind).forEach(b => console.log(' ', b.id, b.level, 'named=' + b.named, b.tag));
  const ji = process.argv.indexOf('--json');
  if (ji >= 0) fs.writeFileSync(process.argv[ji + 1], JSON.stringify(graded, null, 1));
}

module.exports = { grade };
