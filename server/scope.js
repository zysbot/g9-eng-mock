'use strict';

const { scope } = require('../tools/tag-scope.json');

// Conservative shared progression. See docs/live-generation.md for sources.
const grammarByBook = [
  'be 動詞、基本人稱代名詞、名詞單複數、指示代名詞、祈使句、can、現在進行式、There is/are、時間與星期問答',
  '現在簡單式與第三人稱單數、頻率副詞、可數與不可數名詞的數量、日期、過去簡單式',
  '授與動詞、because/so、when/before/after 時間子句、過去進行式、不定詞與動名詞、未來式、花費句型',
  '形容詞及副詞的比較級與最高級、連綴動詞、感官動詞、使役動詞、反身代名詞、不定代名詞、if 條件句',
  '現在完成式、過去式與現在式的被動語態、間接問句、主格關係代名詞',
  '附加問句、正反附和句、too…to、so…that、其他前五冊句型總複習'
];

const books = grammarByBook.map((grammar, i) => {
  const vol = i + 1;
  const material = require('../content/v' + vol);
  // Use the site's existing progression as starting points, with the audit
  // also checking surrounding sentences, distractors and required vocabulary.
  const practiceTags = kind => [...new Set(material[kind].map(item => item.tag))]
    .filter(tag => scope['v' + vol].includes(tag));
  return {
    vol,
    grammar,
    vocabularyTags: practiceTags('phrase'),
    grammarTags: practiceTags('grammar')
  };
});

const plans = [
  { key: 'singles', kind: 'singles', count: 9, guide: '6 道字彙題（包含片語、搭配及語境辨義）和 3 道文法題。先字彙後文法。情境、線索位置和考點要多樣。' },
  { key: 'cloze', kind: 'cloze', count: 2, guide: '一篇有前後連貫性的文章，兩道空格按順序為 __1__ 和 __2__，各出現一次。兩題都要用語境，至少一題須用空格所在句之外的線索。各空的正解應可分別作答。' },
  { key: 'reading1', kind: 'reading', count: 3, guide: '以有事件變化的故事或日記為主，涵蓋細節及人物觀點、行動理由或指涉辨識。' },
  { key: 'reading2', kind: 'reading', count: 3, guide: '用公告、活動安排、表格或步驟等實用文本。保留必要欄位和換行，至少一題要比較、歸類或整合不同欄位。' },
  { key: 'reading3', kind: 'reading', count: 3, guide: '用短篇說明文或兩段對話，涵蓋主旨與段落關係、因果、用意或有根據的推論。' }
];

const benchmark = `115 年會考閱讀：字彙 12、語法 7、理解 7 篇 20 題、克漏字 1 篇 4 題。
參照官方試題說明的作答證據：第 20 題擷取明示細節，第 23、35 題從語境辨義，
第 27 題擷取大意，第 28 題看段落連貫，第 31 題推敲文意，第 38 題辨識立場，
第 39 題整合、比較資訊，第 40–43 題依前後文判斷連貫性。
例：第 20 題直接取用線索，實測通過率 81.89%；第 31 題跨句推敲，53.31%；
第 39 題要比對多項訊息，48.01%。這些數據來自正式真題，只用來理解命題層次。
105–115 年真題實測通過率 22%–86%，鑑別度 .19–.73。利用較明確到較分散的線索
安排不同作答難度，干擾項應是實際可想像的誤讀；禁止替新題預測或聲稱實測統計。
採十二年國教英語文第四學習階段，優先使用基本 1,200 字詞。超出選定冊次的詞不能
成為決定答案所必須的外部知識。題文中的非考點難字如必要應附中文註解。`;

function selectedBooks(range) {
  return range.single ? [books[range.single - 1]] : books.slice(0, range.max);
}

function describeScope(range) {
  const allowed = selectedBooks(range);
  const ceiling = allowed.at(-1).vol;
  return JSON.stringify({
    選定冊次: allowed,
    其他可在篇章中自然使用的既學文法: grammarByBook.slice(0, ceiling),
    提醒: '單冊時字彙、文法主考點須對應該冊。允許用前冊已學字句搭建上下文。考點標籤須依指定冊次及題型。第五冊不考附加問句。'
  });
}

module.exports = { plans, benchmark, selectedBooks, describeScope };
