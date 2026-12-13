// 輸出固定題組的作答本。加 --key 才另印正解與原解說。
'use strict';

const path = require('node:path');

const ids = process.argv.slice(2).filter(arg => arg !== '--key');
const withKey = process.argv.includes('--key');
if (!ids.length || ids.length !== new Set(ids).size) {
  console.error('用法：node tools/review-packet.js v5-c9 v5-r12 [--key]');
  process.exit(1);
}

global.window = {};
require('../data/bank.js');
const { vols } = window.BANK;
const letters = ['A', 'B', 'C', 'D'];

try {
  const blocks = ids.map(id => {
    const match = /^v([1-6])-([pgcr])(\d+)$/.exec(id);
    if (!match) throw new Error(`題號格式錯誤：${id}`);
    const [, vol, type, number] = match;
    const kind = { c: 'cloze', r: 'reading', p: 'phrase', g: 'grammar' }[type];
    const entry = vols[Number(vol) - 1][kind][Number(number)];
    if (!entry || id !== entry.i) throw new Error(`沒有這一題：${id}`);
    const items = entry.b || [entry];
    const raw = require(path.join(__dirname, '..', 'content', `v${vol}.js`))[kind][Number(number)];
    return [
      `## ${id}${entry.title ? `　${entry.title}` : ''}`,
      ...(!withKey && entry.p ? [entry.p.replace(/__(\d+)__/g, '（$1）')] : []),
      ...(!withKey && entry.gloss ? [entry.gloss] : []),
      ...items.map((item, index) => {
        const itemId = entry.b ? `${id}-${index}` : id;
        if (!withKey) {
          return [`### ${itemId}${item.q ? `　${item.q}` : `　（${index + 1}）`}`,
            ...item.o.map((option, i) => `- ${letters[i]}. ${option}`)].join('\n\n');
        }
        const source = entry.b ? raw.items[index] : raw;
        const answer = item.o.indexOf(source.opts[source.ans]);
        if (answer < 0) throw new Error(`請重新建置題庫：${itemId}`);
        return `- ${itemId}　${letters[answer]}. ${item.o[answer]}　${source.why}`;
      }),
    ].join('\n\n');
  });
  console.log([`# ${withKey ? '題組答案與說明' : '原創題試答本'}`, ...blocks].join('\n\n'));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
