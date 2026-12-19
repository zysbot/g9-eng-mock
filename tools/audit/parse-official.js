#!/usr/bin/env node
/*
 * 把大考中心官方試卷（.docx 抽出的純文字）解析成結構化題目，供命題校準使用。
 *
 *   node tools/audit/parse-official.js <放純文字的資料夾> <輸出 JSON>
 *
 * 輸入檔名需為 gsat-111.txt ／ ast-104.txt 這種格式。官方試題本身受著作權保護，
 * 不放進這個 repo；這支工具只負責解析，產出的統計才是可公開的部分。
 */
const fs = require('fs');
const path = require('path');

const SECTIONS = [
  { key: 'vocab', re: /^一、\s*詞彙/ },
  { key: 'cloze', re: /^二、\s*綜合測驗/ },
  { key: 'wordfill', re: /^三、\s*文意選填/ },
  { key: 'structure', re: /^四、\s*篇章結構/ },
  { key: 'reading', re: /^五、\s*閱讀測驗/ },
  { key: 'END', re: /^第貳部分/ }
];

const OPT = /\(([A-L])\)/g;

// 一行裡若同時出現兩個以上的 (X) 標記，就當成選項行。
function isOptionLine(l) {
  const m = l.match(/\([A-L]\)/g);
  return !!m && m.length >= 2;
}

// 把一段（可能跨行的）選項文字切成 [{letter,text}]。
function splitOptions(text) {
  const out = [];
  const marks = [...text.matchAll(OPT)];
  if (!marks.length) return out;
  // 第一個標記之前還有字，通常是被 Word 自動編號吃掉的 (A)
  if (marks[0].index > 0) {
    const lead = text.slice(0, marks[0].index).replace(/^\s*\d+\s*[.．]?\s*/, '').trim();
    if (lead && marks[0][1] === 'B') out.push({ letter: 'A', text: lead });
  }
  marks.forEach((m, i) => {
    const start = m.index + m[0].length;
    const end = i + 1 < marks.length ? marks[i + 1].index : text.length;
    out.push({ letter: m[1], text: text.slice(start, end).trim() });
  });
  return out.filter(o => o.text);
}

function words(s) {
  return (s.match(/\b[A-Za-z]+(?:['’-][A-Za-z]+)*\b/g) || []);
}

function parsePaper(raw, exam, year) {
  const lines = raw.split('\n').map(l => l.replace(/\u00a0/g, ' ').replace(/\s+$/, ''));
  // 先找出各大題的行號
  const bounds = [];
  for (const s of SECTIONS) {
    const i = lines.findIndex(l => s.re.test(l.trim()));
    bounds.push({ key: s.key, line: i });
  }
  const found = bounds.filter(b => b.line >= 0).sort((a, b) => a.line - b.line);
  const paper = { exam, year, sections: {} };

  for (let i = 0; i < found.length; i++) {
    if (found[i].key === 'END') break;
    const from = found[i].line + 1;
    const to = i + 1 < found.length ? found[i + 1].line : lines.length;
    paper.sections[found[i].key] = parseSection(found[i].key, lines.slice(from, to));
  }
  return paper;
}

function parseSection(kind, lines) {
  // 每個題組以「第N至M題為題組」起頭，題號範圍是解析的錨點；詞彙題沒有題組。
  const groups = [];
  let cur = { range: null, lines: [] };
  for (const l of lines) {
    const h = l.trim().match(/^第\s*(\d+)\s*(?:至|－|-|～)\s*(\d+)\s*題為題組/);
    if (h) {
      if (cur.lines.length) groups.push(cur);
      cur = { range: [+h[1], +h[2]], lines: [] };
    } else if (/^\s*說明/.test(l)) {
      continue;
    } else {
      cur.lines.push(l);
    }
  }
  if (cur.lines.length) groups.push(cur);

  if (kind === 'vocab') return parseVocab(groups.flatMap(g => g.lines));
  // 題組標頭之前的殘留（大題說明等）會形成沒有題號範圍的空組，丟掉。
  return groups.filter(g => g.range).map(g => parseGroup(kind, g)).filter(Boolean);
}

// 詞彙題：題幹一行、選項一行，交錯出現（Word 自動編號的題號在抽文字時會掉）。
function parseVocab(lines) {
  const items = [];
  let stem = [];
  for (const l of lines) {
    const t = l.trim();
    if (!t) continue;
    if (isOptionLine(t)) {
      const opts = splitOptions(t).map(o => o.text.replace(/\s+/g, ' ').trim()).filter(Boolean);
      if (opts.length >= 4 && stem.length) {
        items.push({ stem: stem.join(' ').replace(/\s+/g, ' ').trim(), options: opts });
        stem = [];
      } else if (opts.length && items.length) {
        items[items.length - 1].options.push(...opts);
      }
    } else {
      stem.push(t);
    }
  }
  return items;
}

// 題組：文章在前，之後是逐題選項（克漏字／閱讀）或一整排共用選項（文意選填／篇章結構）。
// 用題號範圍切，不靠行的長相猜，才不會把文章裡的括號或跨行選項算錯。
function parseGroup(kind, group) {
  const lines = group.lines;
  const range = group.range;
  const nums = range ? Array.from({ length: range[1] - range[0] + 1 }, (_, i) => range[0] + i) : [];

  if (kind === 'wordfill' || kind === 'structure') {
    // 共用選項：選項排在文章之後，可能跨行。先找第一個 (A) 開頭的行當分界。
    let split = -1;
    for (let i = 0; i < lines.length; i++) {
      if (/^\s*\(A\)/.test(lines[i])) { split = i; break; }
      if (nums.some(n => blankPresent(lines[i], n))) split = i + 1;
    }
    if (split < 0) split = lines.length;
    const passage = lines.slice(0, split).filter(l => l.trim()).join('\n');
    const tail = lines.slice(split).filter(l => l.trim() && !/[\u4e00-\u9fff]/.test(l));
    const pool = /\([A-L]\)/.test(tail.join(' '))
      ? splitOptions(tail.join(' ')).map(o => o.text.replace(/\s+/g, ' ').trim()).filter(Boolean)
      : tail.map(l => l.replace(/\s+/g, ' ').trim());
    const blanks = nums.filter(n => blankPresent(passage, n)).length;
    return { kind, range, passage, blanks, pool, wordCount: words(passage).length };
  }

  // 克漏字與閱讀：逐題。題號行形如「11.」或「35.」。
  const starts = new Map();
  lines.forEach((l, i) => {
    const m = l.match(/^\s*(\d+)[.．]\s*(.*)$/);
    if (m && nums.includes(+m[1]) && !starts.has(+m[1])) starts.set(+m[1], i);
  });
  const firstItem = starts.size ? Math.min(...starts.values()) : lines.length;
  const passage = lines.slice(0, firstItem).filter(l => l.trim()).join('\n');

  const ordered = [...starts.entries()].sort((a, b) => a[1] - b[1]);
  const items = ordered.map(([n, at], idx) => {
    const until = idx + 1 < ordered.length ? ordered[idx + 1][1] : lines.length;
    const chunk = lines.slice(at, until).join(' ').replace(/^\s*\d+[.．]\s*/, '');
    const marks = [...chunk.matchAll(/\([A-L]\)/g)];
    const stem = marks.length ? chunk.slice(0, marks[0].index).trim() : chunk.trim();
    const options = splitOptions(marks.length ? chunk.slice(marks[0].index) : '')
      .map(o => o.text.replace(/\s+/g, ' ').trim()).filter(Boolean);
    return { n, stem, options };
  });

  const blanks = kind === 'cloze' ? nums.filter(n => blankPresent(passage, n)).length : items.length;
  return { kind, range, passage, blanks, items, wordCount: words(passage).length };
}

// 文章裡的空格是「兩個以上空白 + 題號 + 兩個以上空白」，與內文的年份、數字區分得開。
function blankPresent(passage, n) {
  const re = new RegExp('(?:^|\\s{2})\\s*' + n + '\\s*(?:\\s{2}|$)', 'm');
  return re.test(passage);
}

if (require.main === module) {
  const [dir, outPath] = process.argv.slice(2);
  if (!dir || !outPath) {
    console.error('用法：node tools/audit/parse-official.js <純文字資料夾> <輸出 JSON>');
    process.exit(1);
  }
  const papers = [];
  for (const f of fs.readdirSync(dir).sort()) {
    const m = f.match(/^(gsat|ast)-(\d+)\.txt$/);
    if (!m) continue;
    papers.push(parsePaper(fs.readFileSync(path.join(dir, f), 'utf8'), m[1], +m[2]));
  }
  fs.writeFileSync(outPath, JSON.stringify({ papers }, null, 1));
  for (const p of papers) {
    const s = p.sections;
    const n = {
      vocab: (s.vocab || []).length,
      cloze: (s.cloze || []).reduce((a, g) => a + g.items.length, 0),
      wordfill: (s.wordfill || []).reduce((a, g) => a + g.blanks, 0),
      structure: (s.structure || []).reduce((a, g) => a + g.blanks, 0),
      reading: (s.reading || []).reduce((a, g) => a + g.items.length, 0)
    };
    console.log(`${p.exam}-${p.year}  詞彙${n.vocab} 綜合${n.cloze} 文意${n.wordfill} 篇章${n.structure} 閱讀${n.reading}  合計${Object.values(n).reduce((a, b) => a + b, 0)}`);
  }
}

module.exports = { parsePaper, splitOptions, words };
