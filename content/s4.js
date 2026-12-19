// 英文4（高二下）假設語氣（過去與未來）、倒裝、強調句型、連接副詞與篇章銜接
module.exports = {
  vol: 4,
  label: "英文4（高二下）",
  focus: "假設語氣（過去與未來）、倒裝、強調句型、連接副詞與篇章銜接",
  phrase: [
    { q: "The proposal was turned down ___ the ground that the data were out of date.", opts: ["on", "by", "for", "under"], ans: 0, tag: "on the ground that", why: "on the ground(s) that 是「以…為理由」。這是論說文中說明否決原因的常見說法。" },
    { q: "The two sides eventually came to ___ over the working hours.", opts: ["terms", "words", "ends", "sides"], ans: 0, tag: "come to terms", why: "come to terms 是「達成協議」，也可用 come to terms with 表示「接受（難以接受的事）」。" },
    { q: "She had to weigh the risk ___ the possible reward.", opts: ["against", "with", "to", "over"], ans: 0, tag: "weigh A against B", why: "weigh A against B 是「權衡兩者」。介系詞 against 帶出被比較的另一方。" },
    { q: "The scandal called the mayor's judgment ___ question.", opts: ["into", "in", "to", "under"], ans: 0, tag: "call into question", why: "call something into question 是「使…受到質疑」。注意 in question 是形容詞片語（有疑問的、所討論的），和這個動詞片語不同。" },
    { q: "The policy was carried ___ despite strong opposition from the council.", opts: ["out", "on", "off", "over"], ans: 0, tag: "carry out", why: "carry out 是「執行」。carry on 是繼續，carry off 是成功完成或帶走。" },
    { q: "Her findings run ___ to everything the textbook says.", opts: ["counter", "against", "opposite", "contrary"], ans: 0, tag: "run counter to", why: "run counter to 是「與…背道而馳」。contrary 要用 be contrary to，不與 run 連用。" },
    { q: "The committee set ___ a fund for students who cannot afford the trip.", opts: ["up", "out", "off", "in"], ans: 0, tag: "set up", why: "set up 是「設立」。set out 是出發或闡述，set off 是出發或引發。" },
    { q: "In ___ of the heavy rain, the ceremony went ahead as planned.", opts: ["spite", "spiting", "despite", "contrast"], ans: 0, tag: "in spite of", why: "in spite of 等於 despite，後面接名詞。despite 本身已是介系詞，不能再加 in 和 of。" }
  ],
  grammar: [
    { q: "Had the warning been issued earlier, the factory ___ in time.", opts: ["could have been evacuated", "could be evacuated", "can be evacuated", "could have evacuated"], ans: 0, tag: "假設語氣倒裝（過去）", why: "Had + 主詞 + 過去分詞是 If it had been issued 的倒裝，屬於與過去事實相反，主句用 could have been evacuated。工廠是被疏散的，要用被動。" },
    { q: "___ did the audience realize that the pianist had been playing from memory.", opts: ["Little", "Few", "Seldom it", "Hardly ever the"], ans: 0, tag: "否定副詞倒裝 Little", why: "Little 放句首表示「完全沒想到」，主句倒裝為 did the audience realize。Few 修飾可數名詞，不能單獨放句首當副詞。" },
    { q: "It was the missing receipt ___ finally proved her account was true.", opts: ["that", "which it", "what", "whom"], ans: 0, tag: "It is...that 強調句型", why: "It was…that… 是強調句型，被強調的是主詞 the missing receipt。強調句型一律用 that，不論被強調的是人或物。" },
    { q: "Should the typhoon change course, the ceremony ___ to the gym.", opts: ["will be moved", "would have moved", "was moved", "had been moved"], ans: 0, tag: "假設語氣倒裝（未來）", why: "Should + 主詞 + 原形是 If the typhoon should change 的倒裝，指未來不太可能但仍可能發生的事，主句用 will 或 would + 原形的被動 be moved。" }
  ],
  cloze: [
    {
      title: "誰該為一張照片負責",
      passage: "In 2011, a wildlife photographer left his camera on a tripod in an Indonesian forest. A crested macaque pressed the shutter and took a photograph of itself. The image spread around the world, and with it a question nobody had needed to answer before: who owns a photograph __1__ by an animal?\n\nThe photographer argued that he had set up the equipment, chosen the location, and spent three days earning the monkeys' trust. An online encyclopedia replied that copyright protects the work of a human author, and that __2__ the monkey nor the camera qualified. A court in the United States later agreed that an animal cannot hold copyright.\n\nThe case is often told as a joke. __3__ , it raised a serious point. Copyright law assumes a human who makes a choice. As machines begin to make more of those choices, courts are being asked the same question in new forms. __4__ a program selects the moment to press the shutter, the law must decide whether the person who wrote the program, the person who aimed the camera, or nobody at all is the author. Those arguments are only beginning, and the monkey, __5__ , is still the most famous photographer never to have owned a photograph.",
      gloss: "tripod 三腳架；crested macaque 黑冠獼猴；shutter 快門；copyright 著作權",
      items: [
        { opts: ["taken", "taking", "to take", "took"], ans: 0, tag: "過去分詞片語當形容詞", why: "照片是「被拍的」，用過去分詞 taken 修飾 a photograph。taking 會變成照片去拍別人。" },
        { opts: ["neither", "either", "none", "not"], ans: 0, tag: "neither A nor B", why: "後面有 nor，所以前面要用 neither，表示猴子與相機兩者都不符合。either 要搭配 or。" },
        { opts: ["Even so", "Even though", "As such", "Thereby"], ans: 0, tag: "篇章銜接：讓步轉折", why: "前句說這件事常被當笑話，後句說它其實提出了嚴肅問題，用 Even so（即使如此）連接。Even though 是連接詞，不能獨立成句。" },
        { opts: ["When", "Unless", "Whether", "Despite"], ans: 0, tag: "時間連接詞", why: "指「當程式選擇按下快門的時機時」，法律就得決定作者是誰，用 When 引導時間子句。" },
        { opts: ["for its part", "for his part", "for their part", "for one part"], ans: 0, tag: "for its part", why: "for its part 是「就它而言」，用來把話題轉回前面提到的對象。這裡指猴子，是單數的動物，用 its。" }
      ]
    }
  ],
  structure: [
    {
      title: "城市為什麼開始拆掉停車場",
      passage: "For most of the twentieth century, city planners measured progress in parking spaces. __1__\n\nThat assumption is now being reversed. Several cities have removed the rule requiring a minimum number of parking spaces per building. __2__ Developers in those cities have since built apartments with half the parking and more ground-floor shops.\n\nThe change was not driven by a sudden love of cycling. __3__ Land in central districts had become too valuable to store cars on, and the arithmetic no longer worked.\n\nCritics warn that the policy punishes people who have no choice but to drive. __4__ Supporters answer that minimum parking rules had quietly forced everyone, including people without cars, to pay for parking through higher rents.\n\nThe early results are mixed but not dramatic. __5__ The fear of streets jammed with circling drivers has, so far, not been borne out.",
      gloss: "parking space 停車位；developer 建商；arithmetic 算術、帳；borne out 證實",
      items: [
        { q: "空格 1", opts: ["A building without enough spaces was seen as a planning failure.", "Most families at that time did not own a car.", "Parking garages were built underground to save space.", "Cyclists were given their own lanes in every district."], ans: 0, tag: "篇章結構：說明舊觀念", why: "首句說規劃者以停車位衡量進步，下一段說這個 assumption 正在翻轉。這一格要把那個假設說清楚。" },
        { q: "空格 2", opts: ["Tokyo, Buffalo, and Edmonton were among the first.", "The rule had been written in the 1950s by one committee.", "Parking fees were raised at the same time.", "Residents were asked to vote on the change."], ans: 0, tag: "篇章結構：舉例支撐", why: "前句說有幾個城市取消了最低停車位規定，後句用 Developers in those cities 回指，所以中間要點出是哪些城市。" },
        { q: "空格 3", opts: ["It was driven by the price of land.", "It was driven by complaints from drivers.", "It was driven by a national law.", "It was driven by a shortage of concrete."], ans: 0, tag: "篇章結構：承上啟下", why: "空格後說市中心土地太貴、帳算不過來，所以這一格要先點出真正的原因是地價，才與後句一致。" },
        { q: "空格 4", opts: ["In districts with poor bus service, they say, a car is not a luxury.", "They also object to the design of the new shops.", "They have asked for more underground garages.", "They believe cycling is too dangerous in winter."], ans: 0, tag: "篇章結構：展開反方論點", why: "前句說批評者認為政策懲罰了不得不開車的人，這一格要把這個論點講具體，後句才用 Supporters answer 回應。" },
        { q: "空格 5", opts: ["Traffic has risen slightly in some areas and fallen in others.", "All of the removed garages have been rebuilt.", "Rents have doubled in every city that tried it.", "No city has kept records of the change."], ans: 0, tag: "篇章結構：呈現結果", why: "段首說早期結果好壞參半但不劇烈，末句說塞車的恐懼尚未成真，中間要給一個「有升有降」的具體描述。" }
      ]
    }
  ],
  reading: [
    {
      title: "兩份打工條件",
      passage: "Two part-time jobs advertised on a university board in June.\n\nJob A — Bookstore assistant\nNT$200 per hour, 12 hours a week, fixed shifts (Tue & Thu, 2–8 p.m.).\nTraining: two unpaid hours on the first day.\nThe shop closes for two weeks in February; staff are not paid during that period.\nStaff discount: 15% on books.\n\nJob B — Café server\nNT$190 per hour, 10 to 20 hours a week, shifts arranged each Sunday for the following week.\nTraining: four paid hours.\nOpen all year, including the Lunar New Year, when the hourly rate is doubled.\nStaff meal on any shift longer than four hours.\n\nA note from the board's manager: \"Both employers have been reliable in past years. Students should remember that the law requires a written contract, and that labour insurance applies from the first day of work, whatever the number of hours.\"",
      gloss: "shift 班；unpaid 無給；labour insurance 勞保",
      items: [
        { q: "A student wants a predictable timetable. Which job suits her better, and why?", opts: ["Job A, because its shifts are the same every week.", "Job A, because it pays for training.", "Job B, because it offers a staff meal.", "Job B, because the hours can be changed weekly."], ans: 0, tag: "比對條件", why: "Job A 是固定班表（週二、四），Job B 每週日才排下週的班。付費訓練是 Job B 的條件，不是 A。" },
        { q: "What happens to Job A's staff in February?", opts: ["They receive no pay for two weeks.", "They work double shifts.", "They are paid twice the usual rate.", "They must attend extra training."], ans: 0, tag: "找細節", why: "Job A 二月休店兩週且不給薪。加倍計薪的是 Job B 的農曆新年。" },
        { q: "Which statement about the two jobs is true?", opts: ["Job A pays more per hour but offers fewer weekly hours.", "Job B pays more per hour and offers more weekly hours.", "Both jobs pay for their training hours.", "Both jobs close during the Lunar New Year."], ans: 0, tag: "數字比較", why: "Job A 時薪 200 元但固定 12 小時；Job B 時薪 190 元、每週 10 到 20 小時。訓練只有 B 給薪，春節只有 A 不營業（二月休店）。" },
        { q: "What is the manager's point about labour insurance?", opts: ["It must start on the first working day no matter how few the hours.", "It is only required for students working over 20 hours.", "It is paid for by the student.", "It replaces the need for a written contract."], ans: 0, tag: "理解附註", why: "附註說勞保自到職第一天起適用，與工時多寡無關，而且書面契約是另一項法律要求，不能互相取代。" }
      ]
    }
  ]
};
