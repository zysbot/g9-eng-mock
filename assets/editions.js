// E1 版次內容須保留。修改既有題文或分配規則時，另開版次系列。
const EDITIONS = (() => {
  'use strict';

  const count = 48;
  const roomNames = ['Room A', 'Room B', 'Room C', 'Room D'];
  const days = ['Tuesday', 'Thursday'];
  const colors = ['blue', 'green', 'red', 'yellow'];
  const profiles = [
    { subject: 'Art Club', needs: ['paper', 'pencils', 'paint', 'glue'], jobs: ['Put up the sign', 'Set out the chairs', 'Check the lights', 'Count the pencils'], unit: 'books', heading: 'BOOKS ON FOUR TABLES', tags: ['定位規則', '時間問答', '整合兩項線索', '依對話選整句'] },
    { subject: 'School Fair', needs: ['cups', 'plates', 'spoons', 'bowls'], jobs: ['Count the cups', 'Fill the water bowl', 'Put out the plates', 'Write the menu'], unit: 'cups', heading: 'CUPS AT THE FOUR STANDS', tags: ['套用公告規則', '時間計算', '整合結果', '跨句核對內容'] },
    { subject: 'School Trip', needs: ['maps', 'bags', 'water', 'tickets'], jobs: ['Read the map', 'Count the bags', 'Check the tickets', 'Put on a name card'], unit: 'tickets', heading: 'TICKETS AT THE FOUR DESKS', tags: ['時間限制', '時間順序', '是非判讀', '解決段落中的疑問'] },
    { subject: 'Class Show', needs: ['chairs', 'tables', 'cards', 'boxes'], jobs: ['Check the door', 'Set out the chairs', 'Put up the signs', 'Count the programs'], unit: 'cards', heading: 'CARDS AT THE FOUR DESKS', tags: ['條件篩選', '連結前文', '比較觀察數字', '理解提議'] },
    { subject: 'Photo Show', needs: ['photos', 'lights', 'labels', 'clips'], jobs: ['Read the labels', 'Check the light', 'Put up the photos', 'Write the date'], unit: 'photos', heading: 'PHOTOS ON FOUR WALLS', tags: ['條件判讀', '使用時限規則', '評估證據', '補足遺漏'] },
    { subject: 'School Radio', needs: ['notes', 'files', 'timers', 'phones'], jobs: ['Read the notes', 'Check the timer', 'Play the song', 'Read the names'], unit: 'files', heading: 'FILES IN FOUR FOLDERS', tags: ['條件推論', '時間子句', '統一比較指標', '前後線索'] },
  ];
  const language = [
    [
      ['Our club room is open today. __1__ two windows by the door. __2__ your school card here, please.', ['There are', 'There is', 'It is', 'They is'], 'There are', '後面是兩扇窗，介紹地方有這些物件用 There are。There is、It is 是單數；They is 主詞與動詞不一致。', ['Show', 'Shows', 'Showing', 'Showed'], '祈使句', '請人出示證件，please 所搭配的祈使句用動詞原形 Show。另三項是三單、分詞及過去式。'],
      ['Ben and I __1__ at the club table now. You can __2__ us here.', ['are', 'is', 'am', 'be'], 'be 動詞人稱變化', 'Ben and I 等於 we，be 動詞用 are。is 用於第三人稱單數，am 配 I，be 原形在這裡不能直接作謂語。', ['find', 'finds', 'found', 'to find'], '助動詞 can', 'can 後接原形 find。finds、found 和 to find 都不是這裡所需的原形。'],
    ],
    [
      ['Last Friday the club __1__ a short note. There were not __2__ cards on the desk.', ['wrote', 'writes', 'writing', 'will write'], '過去式不規則', 'Last Friday 是過去時間，write 的過去式是 wrote。writes 表現在，writing 缺助動詞，will write 表未來。', ['any', 'much', 'a little', 'one'], 'some / any', '否定句搭配可數複數 cards，用 any。much、a little 接不可數名詞，one 不能直接接複數。'],
      ['At noon yesterday, the club doors __1__ open. The teacher __2__ the new cards to our table.', ['were', 'was', 'are', 'be'], '過去式 be 動詞', 'yesterday 指過去，doors 是複數，用 were。was 為單數，are 表現在，be 原形不能直接作謂語。', ['brought', 'brings', 'bringing', 'will bring'], '過去式不規則', '搬到桌邊是昨天的事，bring 的過去式為 brought。brings、bringing、will bring 分別是現在三單、分詞與未來式。'],
    ],
    [
      ['We decided __1__ a plan on the board. We __2__ it together when the teacher came in.', ['to put', 'putting', 'put', 'puts'], 'decide to V', 'decide 後接 to 加原形。putting 是動名詞，put 少了 to，puts 是三單。', ['were reading', 'are reading', 'will read', 'reads'], '過去進行式', '老師進來時我們已在讀，用 were reading。are reading 指現在，will read 指未來，reads 也和主詞 we 不合。'],
      ['We wanted __1__ which desk to use. While we __2__ over the plan, the teacher opened the door.', ['to know', 'knowing', 'knew', 'knows'], 'want to V', 'wanted 在這接 to know，表示想弄清楚。knowing、knew、knows 都不能直接接在 wanted 後表這個意思。', ['were looking', 'are looking', 'will look', 'looks'], '過去進行式', 'while 引出老師開門時正在進行的動作，we 配 were looking。其餘是現在、未來或與 we 不合的三單。'],
    ],
    [
      ['The teacher let us __1__ our own desk. We chose one that was __2__ to the door than the old one.', ['choose', 'to choose', 'chooses', 'chose'], '使役動詞 let', 'let 加人再接原形 choose。to choose 多 to，chooses 是三單，chose 是過去式。', ['closer', 'close', 'closest', 'closely'], '比較級', 'than 明示兩者比較，需要 closer。close 是原級，closest 是最高級，closely 並不是此處表示距離的比較級。'],
      ['We had two cards. I took one, and Ana took __1__. Our teacher had us __2__ them on the table.', ['the other', 'others', 'all of them', 'those'], 'one … the other', '只有兩張，拿一張後剩下另一張，用 the other。others 和特指複數的 those 都不符單數，all of them 表全拿。', ['put', 'to put', 'putting', 'puts'], '使役動詞 have', 'had us 表要我們做事，後接原形 put。其他分別多了 to、改用 V-ing 或現在三單。'],
    ],
    [
      ['Our group __1__ three notes since Monday. Lina is the student __2__ checks the board each morning.', ['has written', 'is writing', 'will write', 'writes'], '現在完成式', 'since Monday 描述從週一起累積至今的成果，用 has written。現在進行、未來及一般現在式不表這段累積。', ['who', 'whom', 'when', 'whose'], '關係代名詞主格', '空格指 Lina，又是 checks 的主詞，用 who。whom 是受格，when 指時間，whose 需接名詞。'],
      ['The class __1__ the desk every day since the show began. The person __2__ made the cards is waiting by the door.', ['has used', 'is using', 'will use', 'uses'], '現在完成式', 'since the show began 表從開始延續到現在，用 has used。其他時態不能在此表這段延續。', ['who', 'where', 'whom', 'whose'], '關係代名詞主格', '先行詞 the person 是人，空格作 made 的主詞，用 who。where 指地點，whom 是受格，whose 需接名詞。'],
    ],
    [
      ['The hall was __1__ busy that our club moved to a different room. “I know how to get there,” said Bo. “__2__. I can show the new members,” said Eva.', ['so', 'such', 'too', 'very'], 'so...that', 'busy 是形容詞，加後方結果子句用 so…that。such 配名詞，too 通常配不定詞，very 不能組成此結果結構。', ['So do I', 'Neither do I', 'So was I', 'So did I'], '肯定附和', 'Eva 說也知道，用 so 表肯定附和。know 為現在式，用 do；neither 是否定，was、did 不配此時態和動詞。'],
      ['The old door was __1__ narrow that the big box could not go through it. “I’ve checked the other door,” Kim said. “__2__,” said Ray. “I checked it this morning.”', ['so', 'too', 'such', 'very'], 'so...that', 'narrow 是形容詞，that 後交代結果，用 so…that。too、such、very 均不能直接構成此處的結構。', ['So have I', 'Neither have I', 'So can I', 'So did I'], '肯定附和', 'Ray 也檢查過。I’ve checked 是現在完成式，附和用 So have I。neither 表否定，can 和 did 與前句助動詞不合。'],
    ],
  ];

  const question = (q, key, other, tag, why) => ({ q, key, other, tag, why });
  const group = (kind, title, passage, gloss, items) => ({kind, title, passage, gloss, items});
  const except = (values, key) => values.filter(value => value !== key);
  const clock = minutes => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
  const cycle = (values, shift) => values.map((_, i) => values[(i + shift) % values.length]);

  function route(profile, variant) {
    const { order, flip, reverse, scene } = variant;
    const { subject, needs, tags } = profile;
    const day = days[flip];
    const otherDay = days[1 - flip];
    const gear = needs[scene];
    const alternate = needs[(scene + (reverse ? 2 : 1)) % 4];
    const people = reverse ? ['Kim', 'Lee'] : ['Lee', 'Kim'];
    const both = order;
    const dayOnly = (order + 1) % 4;
    const gearOnly = (order + 2) % 4;
    const neither = (order + 3) % 4;
    const rows = [];
    rows[both] = [day, gear];
    rows[dayOnly] = [day, alternate];
    rows[gearOnly] = [otherDay, gear];
    rows[neither] = [otherDay, alternate];
    const names = roomNames.map(name => name + '.');
    const key = names[both];
    const switched = names[reverse ? gearOnly : dayOnly];
    const nextNeed = reverse ? `Next time the club can meet only on ${otherDay}. The club is still looking for ${gear}.` : `Next time the club is there on ${day}, but with ${alternate}.`;
    return group('reading', '四間教室只能選一間', `${subject.toUpperCase()} · ROOM / DAY / THINGS IN THE ROOM\n${rows.map(([d, g], i) => `${roomNames[i]} / ${d} / ${g}`).join('\n')}\n\n${people[0]} is free only on ${day}. The club can use only one room. ${people[1]}: “${gear[0].toUpperCase() + gear.slice(1)}, please. For our club work.” Please do not take things from one room to another.`, 'free 有空的', [
      question(`Which room is open on ${otherDay}, with ${alternate} in it?`, names[neither], except(names, names[neither]), tags[0], `${roomNames[neither]} 同時在 ${otherDay} 開放且有 ${alternate}。另外三間至少有一項與題目要求不同，須核對表中日期與物品兩欄。`),
      question(`Which room is right for ${people[0]} and ${people[1]}?`, key, except(names, key), tags[0], `${roomNames[both]} 同時符合 ${day} 和 ${gear}。${roomNames[dayOnly]} 只有日期對，${roomNames[gearOnly]} 只有物品對，${roomNames[neither]} 兩項都不合。`),
      question(`${nextNeed} Which room is right for that meeting?`, switched, except(names, switched), tags[0], reverse ? `這一題改用 ${otherDay}，仍要 ${gear}。${roomNames[gearOnly]} 是唯一符合的房間，原先的 ${roomNames[both]} 日期已不合。` : `這一題仍用 ${day}，但改需 ${alternate}。只有 ${roomNames[dayOnly]} 符合，原先房間的物品已不合。`),
    ]);
  }

  function timeline(profile, variant) {
    const { order, flip, reverse, scene } = variant;
    const { subject, jobs, tags } = profile;
    const actions = cycle(reverse ? jobs.slice().reverse() : jobs, order + scene);
    const times = [0, 5 + scene, 14 + flip * 2 + scene, 22 + (reverse ? 4 : 0) + scene].map(delta => clock(8 * 60 + scene * 8 + delta));
    const named = actions.map(action => action + '.');
    const pair = (a, b) => `${actions[a]} and ${actions[b].toLowerCase()}.`;
    const later = Boolean(reverse);
    const boundary = times[later ? 1 : 2];
    const correctPair = later ? pair(2, 3) : pair(0, 1);
    return group('reading', '照工作表抓對時序', `${subject.toUpperCase()} · JOB CARD\n\nTIME / JOB\n${actions.map((a, i) => `${times[i]} / ${a}`).join('\n')}\n\nStart each job at the time on the card. Do only one job at a time.`, 'job 工作；at a time 一次', [
      question(`Which job is at ${times[flip ? 3 : 0]}?`, named[flip ? 3 : 0], except(named, named[flip ? 3 : 0]), tags[1], `核對時間欄。${times[flip ? 3 : 0]} 對應 ${actions[flip ? 3 : 0]}，另三個工作各有自己的開始時間。`),
      question(`Which job is just ${flip ? 'before' : 'after'} “${actions[flip ? 2 : 1]}”?`, named[flip ? 1 : 2], except(named, named[flip ? 1 : 2]), tags[1], `先找到題目引用的工作，再看緊鄰的${flip ? '前' : '下'}一列。答案是 ${times[flip ? 1 : 2]} 的工作，只有它是緊接著的那一項。`),
      question(`Which two jobs are ${later ? 'after' : 'before'} ${boundary}?`, correctPair, [pair(0, 3), later ? pair(0, 1) : pair(2, 3), later ? pair(1, 2) : pair(1, 3)], tags[1], `${later ? '晚於' : '早於'} ${boundary} 的兩個開始時間是 ${times[later ? 2 : 0]} 和 ${times[later ? 3 : 1]}。剛好等於分界時間的工作不能算進去。`),
    ]);
  }

  function comparison(profile, variant, vol) {
    const { order, flip, reverse, scene } = variant;
    const { unit, heading, tags } = profile;
    const names = ['A', 'B', 'C', 'D'];
    const main = [8 + scene, 5 + scene, 2 + scene, 4 + scene];
    const alternate = [3 + scene, 9 + scene, 4 + scene, 6 + scene];
    const rows = cycle(main.map((n, i) => reverse ? [alternate[i], n] : [n, alternate[i]]), order);
    const column = flip;
    const highest = rows.reduce((best, row, i) => row[column] > rows[best][column] ? i : best, 0);
    const switchCol = flip ? 'in the morning' : 'in the afternoon';
    const valueIndex = (order + scene + 1) % 4;
    const value = rows[valueIndex][1 - column];
    const unused = [...new Set(rows.flat())].filter(n => n !== value).slice(0, 3);
    const difference = rows[highest][column] - rows[highest][1-column];
    const pair = (a, b) => `Morning: ${a}. Afternoon: ${b}.`;
    const [morning, afternoon] = rows[highest];
    const readRow = question(`Which is the right pair of counts for ${names[highest]}?`, pair(morning, afternoon),
      [pair(afternoon, morning), pair(morning + 1, afternoon), pair(morning, afternoon + 1)], tags[2],
      `把 ${names[highest]} 這一列的兩欄照順序讀出：上午 ${morning}，下午 ${afternoon}。對調時段或加一都和表格不符。`);
    const applyColumn = question(`Which place is at ${rows[highest][column]} ${unit} ${flip ? 'in the afternoon' : 'in the morning'}?`, names[highest] + '.',
      except(names, names[highest]).map(name => name + '.'), tags[2],
      `先找出題目指定的時段，再找 ${rows[highest][column]} 件出現在哪一列。只有 ${names[highest]} 在該欄有這個數字。`);
    const compareByPlace = question(`Which statement is true about ${names[highest]}?`,
      `It has ${Math.abs(difference)} ${difference > 0 ? 'more' : 'fewer'} ${unit} ${flip ? 'in the afternoon' : 'in the morning'}.`, [
        `It has ${Math.abs(difference)} ${difference > 0 ? 'fewer' : 'more'} ${unit} ${flip ? 'in the afternoon' : 'in the morning'}.`,
        `It has ${Math.abs(difference) + 1} ${difference > 0 ? 'more' : 'fewer'} ${unit} ${flip ? 'in the afternoon' : 'in the morning'}.`,
        `It has the same number of ${unit} in the morning and afternoon.`,
      ], tags[2], `同一地點 ${names[highest]} 上午是 ${morning}，下午是 ${afternoon}。比較同一列的兩個數字才得到正確的增減與差距。反向、差一和「一樣多」都與該列數字不合。`);
    return group('reading', '同一張表的兩種比較', `${heading}\n\nPLACE / MORNING / AFTERNOON\n${rows.map((cells, i) => `${names[i]} / ${cells.join(' / ')}`).join('\n')}\n\nThe club counts the ${unit} at each place two times on the same day.`, 'count 清點', [
      question(`How many ${unit} are at ${names[valueIndex]} ${switchCol}?`, String(value), unused.map(String), tags[2], `找到 ${names[valueIndex]} 這一列，題目問的是${flip ? '上午' : '下午'}欄，表上為 ${value}。其他數字雖也在表裡，列或欄不同。`),
      vol < 4 ? applyColumn : question(`Which place has the most ${unit} ${flip ? 'in the afternoon' : 'in the morning'}?`, names[highest] + '.', except(names, names[highest]).map(name => name + '.'), tags[2], `只比較${flip ? '下午' : '上午'}一欄，${names[highest]} 的 ${rows[highest][column]} 最大。另一時段的名次不能代替這一欄。`),
      vol < 4 ? readRow : compareByPlace,
    ]);
  }

  function cloze(profile, variant, vol) {
    const { order, flip, reverse, scene } = variant;
    const [start, options1, tag1, why1, options2, tag2, why2] = language[vol - 1][flip];
    const first = colors[order];
    const second = colors[(order + 1 + scene % 3) % 4];
    const person = reverse ? 'Kim' : 'Lee';
    const arrival = clock(15 * 60 + scene * 6);
    const session = clock(15 * 60 + scene * 6 + 15 + (reverse ? 5 : 0));
    const instruction = reverse ? `Bring a ${first} card, not a ${second} card.` : `Bring a ${second} card, not a ${first} card.`;
    const firstWrong = reverse ? second : first;
    const correct = reverse ? first : second;
    const sentence = `Go back for the ${correct} card`;
    const action = `We can get to the room before ${session}`;
    return group('cloze', '換了顏色的入場卡', `${start}\n\n${profile.subject.toUpperCase()} · TODAY'S NOTE\n“${instruction} Come to the club room at ${session}.”\n\nAt ${arrival}, ${person} is in the hall with a ${firstWrong} card. The right card is on the desk in the next room. A friend reads the note and says, “__3__. I can go with you. The club room is right here, Two minutes for the card. We can be back in time.” ${person} looks at the time and says, “__4__.”`, 'hall 大廳；card 卡片', [
      question('', options1[0], options1.slice(1), tag1, why1),
      question('', options2[0], options2.slice(1), tag2, why2),
      question('', sentence, [`Keep the ${firstWrong} card`, `Give the ${correct} card back after the meeting`, `Take both cards to a different hall`], profile.tags[3], `公告要用 ${correct} 卡，手上卻是 ${firstWrong} 卡。正確的卡在隔壁，所以先回去取。帶原卡、散會後才處理或換到別處都不符合公告。`),
      question('', action, [`The meeting at ${session} is already over`, `The next meeting is tomorrow`, `We can leave without a card now`], profile.tags[3], `現時 ${arrival}，取卡只需兩分鐘，距 ${session} 開始還有時間。會議未結束，無須等明天，而且公告仍要求攜帶正確的卡。`),
    ]);
  }

  function code(vol, index) {
    return `E1-${vol}-${String(index + 1).padStart(2, '0')}`;
  }

  function parse(value) {
    const match = /^E1-([1-6])-(\d{2})$/i.exec(String(value));
    if (!match) return null;
    const vol = Number(match[1]);
    const index = Number(match[2]) - 1;
    return index >= 0 && index < count ? {vol, index} : null;
  }

  function make(vol, index) {
    if (!Number.isInteger(vol) || vol < 1 || vol > profiles.length || !Number.isInteger(index) || index < 0 || index >= count) {
      throw new RangeError('無法辨識這一版');
    }
    const variant = { order: index % 3, flip: Math.floor(index / 3) % 2, reverse: Math.floor(index / 6) % 2, scene: Math.floor(index / 12) };
    const profile = profiles[vol - 1];
    return { code: code(vol, index), vol, groups: [cloze(profile, variant, vol), route(profile, variant), timeline(profile, variant), comparison(profile, variant, vol)] };
  }

  return { count, code, parse, make };
})();

if (typeof module === 'object' && module.exports) module.exports = EDITIONS;
