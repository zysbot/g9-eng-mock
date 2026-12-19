/* Local practice selection and progress calculations. */
const focusPractice = (() => {
  'use strict';

  const DAY = 86400000;
  const kinds = ['phrase', 'grammar', 'cloze', 'reading'];
  const passageSkills = [
    ['找明示細節', 20, ['找細節', '直接細節與相近數字']],
    ['讀懂表格與清單', 26, ['比對清單', '讀課表', '交叉查表', '比對時間與星期', '比對時間與條件', '比對時間與例外']],
    ['抓住篇章主旨', 29, ['全文主旨', '篇章主旨', '抓大意', '文章主旨', '主旨', '找出符合證據的摘要']],
    ['找出指涉對象', 28, ['代名詞指涉', '前文指涉', '辨識指涉', '連結前文']],
    ['依語境理解詞義', 35, ['語境辨義', '就近辨義', '猜詞義', '依語境猜字']],
    ['整合多處線索', 31, ['整合兩項線索', '整合線索', '合併變動訊息', '跨來源整合', '跨段整合']],
    ['推論事件原因', 34, ['理解原因', '事件因果', '判斷因果']],
    ['推論行動用意', 36, ['對話目的', '對話意圖', '找目的', '解釋用意', '理解規則的目的', '理解新增資料的目的', '從事件推論行為目的']],
    ['從證據判斷可知範圍', 34, ['評估證據', '證據界線', '區分觀察與推論', '分離觀察與解釋', '用資訊支持推論']],
    ['比較條件或觀點', 39, ['跨段比較', '比較觀點', '指出比較中的差異', '統一比較指標', '套用兩個條件', '套用公告規則']],
    ['用前後文補出句意', 41, ['段落連貫', '用後文排除', '數量與語境', '前後線索', '用下文解釋質疑', '前後句對照', '用下文判斷反應', '解決段落中的疑問']],
    ['用全文線索補出結尾', 43, ['跨段結果', '文章結尾', '文本中的公平比較', '把修訂理由用於未來']]
  ];

  // These entries were read in full with their options and Chinese explanations.
  // Each value lists the official 115 reference for each question in the group.
  const reviewed = {
    'v1-c5': [40, null, 41, null], 'v1-r14': [20, 23, 31],
    'v2-c4': [null, 17, 41, null], 'v2-r15': [20, 35, 34],
    'v3-c6': [null, 16, 41, 42], 'v3-r15': [20, 34, 34],
    'v4-c5': [null, 41, 42, 43], 'v4-r15': [20, 34, 36],
    'v5-c9': [null, null, 41, 43], 'v5-r17': [34, 20, 36],
    'v6-c10': [41, null, 42, 43], 'v6-r16': [39, 36, 34]
  };
  const reassigned = {
    'v1-r14-1': '依語境理解詞義',
    'v2-r15-1': '依語境理解詞義',
    'v3-r15-2': '從證據判斷可知範圍',
    'v4-r15-0': '找明示細節',
    'v4-r15-2': '從證據判斷可知範圍',
    'v6-c10-2': '從證據判斷可知範圍'
  };
  const byTag = new Map(passageSkills.flatMap(([name, num, tags]) => tags.map(tag => [tag, { name, num }])));

  // kindList 讓高三題庫的「篇章結構」也能納入索引；預設維持國三的四種題型。
  function catalogFor(volumes, decode, kindList = kinds) {
    const catalog = new Map();
    for (const book of volumes) {
      for (const kind of kindList) {
        for (const entry of (book[kind] || [])) {
          (entry.b ?? [entry]).forEach((item, i) => {
            const id = entry.b ? entry.i + '-' + i : entry.i;
            const raw = decode(item, id).t?.trim() || '';
            const match = entry.b ? byTag.get(raw) : undefined;
            const name = reassigned[id] ?? match?.name ?? raw;
            const broad = /^(語意近辨|語境推論|情境辨義|時態判斷|句法角色|句型與語意|比較與推論|是非判讀|閱讀理解|篇章理解|克漏字)$/.test(name);
            catalog.set(id, {
              id, entryId: entry.i, kind, vol: book.vol, name,
              skill: name && !broad ? (kind === 'cloze' && match ? 'cloze' : kind) + ':' + name : '',
              reference: reviewed[entry.i]?.[i],
              reviewed: Object.hasOwn(reviewed, entry.i)
            });
          });
        }
      }
    }
    return catalog;
  }

  function analyze(attempts, catalog, flagged, inRange = () => true) {
    const latest = new Map();
    const first = new Map();
    const lastConcern = new Map();
    for (const round of attempts) {
      for (const [id, result] of round.items) {
        const meta = catalog.get(id);
        if (!meta || !inRange(meta) || (flagged[id] && flagged[id].reason !== 'interface')) continue;
        const attempt = { meta, result, at: round.at };
        if (!first.has(id)) first.set(id, attempt);
        latest.set(id, attempt);
        if (meta.skill && result !== 1) lastConcern.set(meta.skill, attempt);
      }
    }
    const skills = new Map();
    for (const { meta, result } of latest.values()) {
      if (!meta.skill) continue;
      const row = skills.get(meta.skill) ?? { skill: meta.skill, name: meta.name, total: 0, misses: 0, unsure: 0, pending: false };
      row.total++;
      if (result === 0) row.misses++;
      if (result === 2) row.unsure++;
      skills.set(meta.skill, row);
    }
    const independentlyConfirmed = new Set();
    for (const { meta, result, at } of first.values()) {
      const concern = lastConcern.get(meta.skill);
      if (concern && result === 1 && at - concern.at >= DAY && meta.entryId !== concern.meta.entryId) {
        independentlyConfirmed.add(meta.skill);
      }
    }
    for (const skill of lastConcern.keys()) {
      const row = skills.get(skill);
      row.pending = !row.misses && !row.unsure && !independentlyConfirmed.has(skill);
    }
    const priority = row => row.misses * 2 + row.unsure + Number(row.pending) * 0.5;
    const priorities = [...skills.values()].filter(row => priority(row))
      .sort((a, b) => priority(b) - priority(a) || a.name.localeCompare(b.name, 'zh-Hant'));
    return { latest, first, priorities };
  }

  function select(plans, total, store, catalog, stats, now = Date.now()) {
    const slotTarget = total === 12 ? { wrong: 3, related: 5, general: 4 } : { wrong: 9, related: 17, general: total - 26 };
    const mix = { wrong: 0, related: 0, general: 0 };
    const eligible = new Set(plans.flatMap(plan => plan.entries.map(item => item.i)));
    const inRange = meta => eligible.has(meta.entryId);
    const { latest, priorities } = analyze(store.attempts, catalog, store.flagged, inRange);
    const needs = new Set(priorities.map(row => row.skill));
    const referenceBandUses = [0, 0, 0];
    const sections = plans.map(plan => {
      const candidates = plan.entries.map(entry => {
        const ids = entry.b ? entry.b.map((_, i) => entry.i + '-' + i) : [entry.i];
        if (ids.some(id => store.flagged[id] && store.flagged[id].reason !== 'interface')) return null;
        const counts = { wrong: 0, related: 0, general: 0 };
        const names = new Set();
        let verified = 0;
        let old = 0;
        const bands = new Set();
        for (const id of ids) {
          const item = catalog.get(id);
          const previous = latest.get(id);
          const wrong = previous ? previous.result === 0 : !!store.wrong[id];
          const related = !previous && !store.seen[entry.i] && needs.has(item.skill);
          if (wrong) {
            counts.wrong++;
            if (previous && now - previous.at >= DAY) old++;
          } else if (related) {
            counts.related++;
            names.add(item.name);
          } else counts.general++;
          if (item.reviewed) verified++;
          const ref = stats?.[115]?.p[item.reference - 1];
          if (Number.isFinite(ref)) bands.add(ref >= 0.7 ? 0 : ref >= 0.5 ? 1 : 2);
        }
        // Earlier versions retained the passage without recording the exact wrong subquestion.
        const legacyGroup = !!store.wrongGroups[entry.i] && ids.every(id => !latest.has(id));
        return { entry, counts, old, names, bands, verified, legacyGroup };
      }).filter(Boolean);
      return { plan, candidates, picks: [] };
    });

    const names = new Set();
    let remaining = total;
    while (remaining > 0) {
      let best;
      const allowExtras = sections.every(section => section.picks.length >= section.plan.limit || !section.candidates.length);
      for (const section of sections) {
        if (!allowExtras && section.picks.length >= section.plan.limit) continue;
        for (const candidate of section.candidates) {
          const { counts, entry, bands } = candidate;
          if ((entry.b?.length ?? 1) > remaining) continue;
          const gain = kind => Math.min(counts[kind], Math.max(0, slotTarget[kind] - mix[kind]));
          const novelty = store.seen[entry.i] ? 0 : 1.2;
          const diversity = [...bands].filter(band => !referenceBandUses[band]).length * 0.25;
          const score = gain('wrong') * 6 + gain('related') * 5 + gain('general') * 0.5 +
            candidate.old * 0.4 + candidate.verified * 0.35 + novelty + diversity +
            (candidate.legacyGroup && mix.wrong < slotTarget.wrong ? 1.5 : 0);
          if (!best || score > best.score) best = { section, candidate, score };
        }
      }
      if (!best) break;
      const { section, candidate } = best;
      section.picks.push(candidate.entry);
      remaining -= candidate.entry.b?.length ?? 1;
      section.candidates.splice(section.candidates.indexOf(candidate), 1);
      for (const kind of Object.keys(mix)) mix[kind] += candidate.counts[kind];
      for (const band of candidate.bands) referenceBandUses[band]++;
      for (const name of candidate.names) names.add(name);
    }

    return {
      sections: sections.map(({ plan, picks }) => ({
        key: plan.kind, title: plan.title, [plan.grouped ? 'groups' : 'items']: picks
      })),
      focus: { total, mix, names: [...names].slice(0, 3) }
    };
  }

  function summary(attempts, catalog, flagged, now = Date.now()) {
    const recent = now - 7 * DAY;
    const previous = recent - 7 * DAY;
    const { first } = analyze(attempts, catalog, flagged);
    const current = analyze(attempts.filter(round => round.at >= recent), catalog, flagged);
    const skills = new Map();
    for (const { meta, result, at } of first.values()) {
      if (!meta.skill || at < previous) continue;
      const row = skills.get(meta.skill) ?? { name: meta.name, week: [0, 0], prior: [0, 0] };
      const bucket = at >= recent ? row.week : row.prior;
      bucket[1]++;
      if (result !== 0) bucket[0]++;
      skills.set(meta.skill, row);
    }
    const count = attempts.filter(round => round.at >= recent).length;
    const priorities = current.priorities.slice(0, 3);
    const trends = [...skills.values()].filter(row => row.week[1] >= 3 && row.prior[1] >= 3)
      .sort((a, b) => (b.week[1] + b.prior[1]) - (a.week[1] + a.prior[1])).slice(0, 3);
    const lines = [
      '近 7 天練習摘要',
      count ? `完成 ${count} 回原創練習。` : '近 7 天尚無已交卷的原創練習。'
    ];
    if (trends.length) {
      lines.push('以下只比較首次作答的不同題目。');
      for (const row of trends) lines.push(`${row.name}：前 7 天答對 ${row.prior.join('/')}，近 7 天答對 ${row.week.join('/')}。`);
    } else if (count) lines.push('目前同考點的首次作答題數還不足以比較兩週表現。');
    if (priorities.length) {
      lines.push('接下來可以練：');
      for (const row of priorities) lines.push(row.pending
        ? `・${row.name}（重做已答對，可隔天換一道題確認）`
        : `・${row.name}（近期 ${row.total} 道不同題中，答錯 ${row.misses} 題、答對但標為不確定 ${row.unsure} 題）`);
    }
    return lines.join('\n');
  }

  return { catalogFor, select, summary };
})();
if (typeof module === 'object' && module.exports) module.exports = focusPractice;
