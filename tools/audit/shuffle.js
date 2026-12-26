'use strict';
/*
 * 送審前打亂選項。
 *
 * content/ 的原始檔習慣把正解寫在第一個，共用選項池則照空格順序排；網站建置時才洗牌。
 * 2026-12-20 的盲答審題直接送出原始順序，等於把答案位置告訴了審題者，所以那一輪不算盲答。
 * 凡是要送給模型的選項，都必須先經過這裡。
 */
function hash(text) {
  let h = 2166136261;
  for (const c of String(text)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function rng(seed) {
  let a = hash(seed);
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 回傳 order：畫面上第 i 個選項是原本的第 order[i] 個。同一個 seed 永遠得到同一個順序。
function permutation(n, seed) {
  const order = Array.from({ length: n }, (_, i) => i);
  const next = rng(seed);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

module.exports = { hash, permutation };
