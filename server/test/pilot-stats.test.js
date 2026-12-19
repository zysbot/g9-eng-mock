/*
 * 原創題試測統計工具：
 * 驗證兩個學制的答案鍵都能由原稿重建（practiceKind 會讓題庫索引與原稿索引錯開，
 * 所以必須靠題號對應），以及高三的官方難度區間是依大題分段取的。
 */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..', '..');
const TOOL = path.join(ROOT, 'tools', 'pilot-stats.js');

function run(args) {
  return JSON.parse(execFileSync('node', [TOOL, ...args], { cwd: ROOT, encoding: 'utf8' }));
}

function bankIds(file, name, kinds) {
  const window = {};
  Function('window', fs.readFileSync(path.join(ROOT, file), 'utf8'))(window);
  const ids = [];
  for (const volume of window[name].vols) {
    for (const kind of kinds) {
      for (const entry of volume[kind] || []) {
        (entry.b || [entry]).forEach((_, n) => ids.push(entry.b ? `${entry.i}-${n}` : entry.i));
      }
    }
  }
  return ids;
}

function pilotCsv(ids, rows) {
  const file = path.join(require('node:os').tmpdir(), `pilot-${Date.now()}-${Math.random()}.csv`);
  const body = [ids.join(',')];
  for (let r = 0; r < rows; r++) body.push(ids.map((_, i) => 'ABCD'[(r * 3 + i) % 4]).join(','));
  fs.writeFileSync(file, body.join('\n'));
  return file;
}

test('試測工具：兩個學制都能由原稿重建答案鍵', () => {
  // practiceKind 讓國三題庫的 phrase/grammar 筆數與原稿不同，用索引回推會錯位或直接爆掉。
  for (const [file, name, kinds] of [
    ['data/bank.js', 'BANK', ['phrase', 'grammar', 'cloze', 'reading']],
    ['data/bank-senior.js', 'BANK_SENIOR', ['phrase', 'grammar', 'cloze', 'wordbank', 'structure', 'reading']]
  ]) {
    const ids = bankIds(file, name, kinds);
    // 不寫死題數：題庫會長大，但走訪到的題數必須等於建置時統計的 total。
    const window = {};
    Function('window', fs.readFileSync(path.join(ROOT, file), 'utf8'))(window);
    assert.strictEqual(ids.length, window[name].total, `${name} 走訪到的題數應等於 total`);
    const result = run([pilotCsv(ids.slice(0, 12), 6)]);
    assert.strictEqual(result.items.length, 12);
    for (const item of result.items) assert.ok(item.p >= 0 && item.p <= 1, `${item.id} 答對率應在 0~1`);
  }
});

test('試測工具：高三依大題取官方區間，國三取全卷區間', () => {
  const ref = run(['--reference']);
  assert.deepStrictEqual(Object.keys(ref.junior.bySection), ['全卷']);
  assert.deepStrictEqual(
    Object.keys(ref.senior.bySection).sort(),
    ['文意選填', '篇章結構', '綜合測驗', '詞彙', '閱讀測驗'].sort()
  );
  const total = Object.values(ref.senior.bySection).reduce((sum, s) => sum + s.referenceItems, 0);
  // 592 題官方統計扣掉學測 111–115 的 5 題混合題：它們是多選、不屬於任何大題，
  // 拿來當 4 選 1 原創題的難度基準並不合適，因此不納入區間。
  assert.strictEqual(total, 587, '官方參考題數應為 587（592 題扣除 5 題混合題）');
  for (const [section, band] of Object.entries(ref.senior.bySection)) {
    assert.ok(band.pTarget[0] < band.pTarget[1], `${section} 建議區間下界應小於上界`);
    assert.ok(band.p[0] <= band.pTarget[0] && band.pTarget[1] <= band.p[1],
      `${section} 建議區間應落在實測範圍內`);
  }
});

test('試測工具：混用兩個學制的題號會被擋下', () => {
  const file = path.join(require('node:os').tmpdir(), `pilot-mixed-${Date.now()}.csv`);
  fs.writeFileSync(file, 'v1-p0,s1-p0\nA,B\nC,D\n');
  assert.throws(() => execFileSync('node', [TOOL, file], { cwd: ROOT, encoding: 'utf8', stdio: 'pipe' }));
});
