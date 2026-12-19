#!/usr/bin/env node
/*
 * 考點追溯：把每個考點標籤對回「可查的依據」，並用真卷題例當佐證。
 *
 *   node tools/audit/tag-trace.js <official.json> [--json 輸出] [--unmapped]
 *
 * 依據分三層：
 *   1. 文法類 → 四版共同深化清單（tools/audit/curriculum-senior.json 的 grammar）
 *   2. 題型技能類 → 大考中心考試說明的各大題評量重點（同檔的 sections）
 *   3. 真卷佐證 → 用 BM25 從 12 份真卷檢索同大題題例，證明這個能力真的會考
 *
 * 高中課綱不列逐課文法，所以「某考點屬於第幾冊」無法追溯到任何一版的課次；
 * 能追溯的是「這個考點屬於高中要深化的項目」與「大考真的考」。工具不會假裝
 * 做到前者，分冊歸屬仍然是本站自訂的練習分層。
 */
const fs = require('fs');
const path = require('path');
const { extract } = require('./extract-bank');
const { load } = require('./retrieve');

const CUR = JSON.parse(fs.readFileSync(path.join(__dirname, 'curriculum-senior.json'), 'utf8'));
const SCOPE = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'tag-scope-senior.json'), 'utf8')).scope;

const SECTION_OF = {
  phrase: 'vocab', grammar: 'vocab', cloze: 'cloze',
  wordfill: 'wordfill', structure: 'structure', sentencebank: 'structure', reading: 'reading'
};

// 文法群的關鍵詞。命中就算追溯到該群。
const GRAMMAR_KEYS = [
  ['時態', /時態|完成式|完成進行|時序|過去式|現在式|未來式/],
  ['語氣', /假設語氣|與事實相反|虛擬|wish|as if|but for|without/i],
  ['分詞', /分詞/],
  ['關係子句', /關係(代名詞|副詞|子句)|關代|複合關係|子句減化|補述/],
  ['名詞子句', /名詞子句|同位語|虛主詞|that 子句/],
  ['倒裝與強調', /倒裝|強調|分裂句|so.*that|such.*that/i],
  ['連接與對比', /連接(詞|副詞)|對比|讓步|平行|轉折|銜接詞/],
  ['非限定動詞', /不定詞|動名詞|to V|Ving/],
  ['篇章銜接', /篇章|指涉|替代|同義|反義|上下位|部分—整體|訊息排序|因果/]
];

// 題型技能的關鍵詞。題型本身（kind）已經定義了屬於哪一大題，所以這一層只用來
// 判斷「標籤有沒有把評量的能力講清楚」，不是用來決定歸屬。
const SKILL_KEYS = [
  [/^閱讀[：:]|主旨|標題|細節|推論|證據|論據|資訊整合|作者|意圖|目的|態度|訴求|功能|因果|找原因|條件|比對|比較|圖表|數字|計算|用途|限制|缺點|結論|句意|附註|說法|建議/, '閱讀能力'],
  [/^文意選填[：:]|詞性|語境|搭配/, '文意選填能力'],
  [/^篇章結構[：:]|插句|銜接/, '篇章結構能力'],
  [/^篇章[：:]|選字|文意銜接|句法與時態/, '綜合測驗能力'],
  [/^字彙[：:]|片語|介系詞|慣用|搭配詞/, '字彙與搭配詞'],
  [/^[\x20-\x7e]+$/, '字彙與搭配詞（以英文片語直接命名）']
];

function traceTag(tag, section) {
  const bases = [];
  // 第一層：題型決定屬於哪一大題，這是定義，不需要猜。
  const s = CUR.sections.find(x => x.key === section);
  if (s) bases.push({ type: 'section', section, name: s.name, focus: s.focus, basis: s.basis });
  // 第二層：文法類考點對回四版共同深化清單。
  for (const [group, re] of GRAMMAR_KEYS) if (re.test(tag)) {
    const g = CUR.grammar.find(x => x.group === group);
    bases.push({ type: 'grammar', group, basis: g.basis, juniorBase: g.juniorBase });
  }
  // 第三層：標籤本身有沒有把評量的能力講清楚。
  for (const [re, label] of SKILL_KEYS) if (re.test(tag)) { bases.push({ type: 'skill', label }); break; }
  return bases;
}

if (require.main === module) {
  const officialPath = process.argv[2];
  const { index } = load(officialPath);
  const rows = extract();

  const tagInfo = new Map();
  for (const r of rows) {
    if (!tagInfo.has(r.tag)) tagInfo.set(r.tag, { tag: r.tag, count: 0, vols: new Set(), kinds: new Set(), samples: [] });
    const t = tagInfo.get(r.tag);
    t.count++; t.vols.add(r.vol); t.kinds.add(r.kind);
    if (t.samples.length < 2) t.samples.push(r);
  }

  const out = [];
  for (const t of tagInfo.values()) {
    // 真卷佐證：拿這個考點底下的題目去檢索同大題真題
    const section = SECTION_OF[[...t.kinds][0]];
    const bases = traceTag(t.tag, section);
    const q = t.samples.map(s => [s.stem || '', ...s.options].join(' ')).join(' ').slice(0, 1200);
    const hits = index.search(q, { k: 2, filter: d => d.section === section });
    out.push({
      tag: t.tag, count: t.count, vols: [...t.vols].sort(), kinds: [...t.kinds],
      bases, officialEvidence: hits.map(h => h.doc.id), traced: bases.length > 0
    });
  }

  const grammarTagged = out.filter(x => x.bases.some(b => b.type === 'grammar'));
  const vague = out.filter(x => !x.bases.some(b => b.type === 'skill' || b.type === 'grammar'));
  const noEvidence = out.filter(x => x.officialEvidence.length === 0);
  const once = out.filter(x => x.count === 1);
  console.log(`考點 ${out.length} 個，共 ${out.reduce((a, c) => a + c.count, 0)} 題（白名單 ${Object.values(SCOPE).flat().length} 筆，含各冊重複）`);
  console.log(`  可對回大考各大題評量重點：    ${out.filter(x => x.bases.some(b => b.type === 'section')).length} 個（由題型定義，必然成立）`);
  console.log(`  可對回四版共同深化文法清單：  ${grammarTagged.length} 個`);
  console.log(`  標籤本身說清楚評量能力的：    ${out.length - vague.length} 個`);
  console.log(`  標籤含糊、看不出評量什麼的：  ${vague.length} 個`);
  console.log(`  檢索不到同大題真卷佐證：      ${noEvidence.length} 個`);
  console.log(`  只用過一次的標籤：            ${once.length} 個（命名碎片化，難以依考點統計與補題）`);
  if (vague.length) {
    console.log('\n標籤含糊的考點（建議改名為「大題：能力」格式）：');
    for (const x of vague.sort((a, b) => b.count - a.count).slice(0, 20)) {
      console.log(`  ${String(x.count).padStart(3)} 題  ${x.tag}  〔${x.kinds.join('/')}　英文${x.vols.join('、')}〕`);
    }
  }
  const grammarGroups = {};
  for (const x of grammarTagged) for (const b of x.bases.filter(b => b.type === 'grammar')) {
    grammarGroups[b.group] = (grammarGroups[b.group] || 0) + x.count;
  }
  console.log('\n四版共同深化文法清單的覆蓋情形（題數）：');
  for (const g of CUR.grammar) {
    const n = grammarGroups[g.group] || 0;
    console.log(`  ${g.group.padEnd(7)} ${String(n).padStart(4)} 題` + (n === 0 ? '   ← 清單上有、題庫沒有對應考點' : ''));
  }
  const ji = process.argv.indexOf('--json');
  if (ji >= 0) fs.writeFileSync(process.argv[ji + 1], JSON.stringify(out, null, 1));
}

module.exports = { traceTag, CUR };
