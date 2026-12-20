/* 試測作答碼：瀏覽器交卷時產生，老師貼成文字檔交給 tools/pilot-collect.js。
 *
 *   P1-F07-3k9a2-x7q2-ABDCJ…-9fz1
 *   │  │   │     │    │      └ 檢查碼：前面全部的 FNV-1a，抓抄錯或截斷
 *   │  │   │     │    └ 作答：依 pilotForms 該卷 ids 的順序，每題一個 A–J
 *   │  │   │     └ 隨機作答序號：同一份貼兩次時去重，不含任何個人資料
 *   │  │   └ 選項指紋：這份卷每題 [題號, 選項文字] 的雜湊；題庫改過選項就對不上
 *   │  └ 卷別
 *   └ 試測卷版本
 *
 * 不記姓名、帳號、時間或裝置。瀏覽器與 Node 共用這一支。
 */
const pilotCode = (function () {
  'use strict';
  const LETTERS = 'ABCDEFGHIJ';
  const PATTERN = /P(\d+)-(F\d{2})-([0-9a-z]{5})-([0-9a-z]{4})-([A-J]+)-([0-9a-z]{4})/g;
  // 看起來像作答碼、卻不合格式的片段（少一截、卷別打錯），要回報而不是默默略過。
  const LOOSE = /P\d+-[0-9A-Za-z]+(?:-[0-9A-Za-z]+){2,}/g;

  function fnv1a(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }
  const b36 = (n, len) => n.toString(36).padStart(7, '0').slice(-len);

  // items：[[題號, 選項陣列], …]，順序即作答碼的順序。
  function fingerprint(items) {
    return b36(fnv1a(JSON.stringify(items)), 5);
  }

  function checksum(body) { return b36(fnv1a('pilot|' + body), 4); }

  function encode({ version, form, fp, nonce, choices }) {
    if (!/^F\d{2}$/.test(form)) throw Error('卷別格式不對：' + form);
    if (!/^[0-9a-z]{4}$/.test(nonce)) throw Error('作答序號格式不對');
    const letters = choices.map(i => {
      if (!Number.isInteger(i) || i < 0 || i >= LETTERS.length) throw Error('有題目沒有作答');
      return LETTERS[i];
    }).join('');
    const body = `P${version}-${form}-${fp}-${nonce}-${letters}`;
    return `${body}-${checksum(body)}`;
  }

  // 從任意文字（例如整段聊天紀錄）裡找出所有作答碼。檢查碼不對的回報為 bad。
  function scan(text) {
    const good = [];
    const bad = [];
    for (const m of String(text).matchAll(PATTERN)) {
      const [code, version, form, fp, nonce, letters, chk] = m;
      const body = code.slice(0, -5);
      if (checksum(body) !== chk) { bad.push({ code, reason: '檢查碼不符（抄錯或被截斷）' }); continue; }
      good.push({ code, version: Number(version), form, fp, nonce, letters });
    }
    const found = [...good, ...bad].map(entry => entry.code);
    for (const [piece] of String(text).matchAll(LOOSE)) {
      if (!found.some(code => piece.includes(code))) bad.push({ code: piece, reason: '格式不完整（可能少複製一段或打錯字）' });
    }
    return { good, bad };
  }

  function nonce() {
    const bytes = new Uint8Array(4);
    (globalThis.crypto || require('node:crypto').webcrypto).getRandomValues(bytes);
    return [...bytes].map(b => (b % 36).toString(36)).join('');
  }

  return { LETTERS, fingerprint, encode, scan, nonce, fnv1a };
})();
if (typeof module === 'object' && module.exports) module.exports = pilotCode;
