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
    { q: "In ___ of the heavy rain, the ceremony went ahead as planned.", opts: ["spite", "spiting", "despite", "contrast"], ans: 0, tag: "in spite of", why: "in spite of 等於 despite，後面接名詞。despite 本身已是介系詞，不能再加 in 和 of。" },
    { q: "___ retrospect, the company should have tested the product on a smaller group first.", opts: ["In", "At", "By", "On"], ans: 0, tag: "in retrospect", why: "in retrospect 是「事後回顧」的固定片語，常放句首，介系詞用 in。" },
    { q: "The judges agreed to take the storm's effect on travel ___ account when scoring the event.", opts: ["into", "in", "on", "for"], ans: 0, tag: "take sth into account", why: "take something into account 是「將…納入考量」。into 是固定搭配，不能換成 in。" },
    { q: "She gained entry to the program ___ virtue of her unusual research proposal, not her test scores.", opts: ["by", "in", "on", "with"], ans: 0, tag: "by virtue of", why: "by virtue of 是「憑藉、由於」的正式片語，常見於說明某人獲得資格的原因。" },
    { q: "The two schools agreed to share the gym ___ the sake of both teams' training schedules.", opts: ["for", "in", "by", "with"], ans: 0, tag: "for the sake of", why: "for the sake of 是「為了…的緣故」。介系詞固定用 for。" },
    { q: "The town offered the festival organizers free parking ___ return for a share of the ticket revenue.", opts: ["in", "on", "by", "with"], ans: 0, tag: "in return for", why: "in return for 是「作為…的回報」，介系詞固定用 in。" },
    { q: "He kept meaning to fix the leaking faucet but never got ___ to it until the floor was ruined.", opts: ["around", "round about", "on", "over"], ans: 0, tag: "get around to V-ing", why: "get around to V-ing 是「終於抽空做（拖延已久的事）」。這裡考的是 get around to 的固定搭配。" },
    { q: "___ regard to the proposed schedule change, the committee will vote next Monday.", opts: ["With", "By", "In", "On"], ans: 0, tag: "with regard to", why: "with regard to 是「關於」的正式說法，常用於公文或正式信件開頭。" }
  ],
  grammar: [
    { q: "Had the warning been issued earlier, the factory ___ in time.", opts: ["could have been evacuated", "could be evacuated", "can be evacuated", "could have evacuated"], ans: 0, tag: "假設語氣倒裝（過去）", why: "Had + 主詞 + 過去分詞是 If it had been issued 的倒裝，屬於與過去事實相反，主句用 could have been evacuated。工廠是被疏散的，要用被動。" },
    { q: "___ did the audience realize that the pianist had been playing from memory.", opts: ["Little", "Few", "Seldom it", "Hardly ever the"], ans: 0, tag: "否定副詞倒裝 Little", why: "Little 放句首表示「完全沒想到」，主句倒裝為 did the audience realize。Few 修飾可數名詞，不能單獨放句首當副詞。" },
    { q: "It was the missing receipt ___ finally proved her account was true.", opts: ["that", "which it", "what", "whom"], ans: 0, tag: "It is...that 強調句型", why: "It was…that… 是強調句型，被強調的是主詞 the missing receipt。強調句型一律用 that，不論被強調的是人或物。" },
    { q: "Should the typhoon change course, the ceremony ___ to the gym.", opts: ["will be moved", "would have moved", "was moved", "had been moved"], ans: 0, tag: "假設語氣倒裝（未來）", why: "Should + 主詞 + 原形是 If the typhoon should change 的倒裝，指未來不太可能但仍可能發生的事，主句用 will 或 would + 原形的被動 be moved。" },
    { q: "Beneath the old floorboards ___ a collection of letters no one had read in decades.", opts: ["lay", "lied", "laid", "has lain"], ans: 0, tag: "地方副詞倒裝", why: "地方副詞片語放句首，主詞動詞倒裝。一般動詞用 lay（lie 的過去式，表「位於」）。lied 是「說謊」的過去式，laid 是及物動詞 lay（放置）的過去式，都不符合語意。" },
    { q: "___ for her quick thinking, the small fire could have spread to the whole kitchen.", opts: ["Were it not", "Was it not", "If not", "Not were it"], ans: 0, tag: "假設語氣省略 if（Were it not for）", why: "Were it not for 等於 If it were not for，是「若不是因為」的倒裝省略 if 寫法，用於與現在事實相反的假設。" },
    { q: "Attendance at the morning session was low; ___ , the evening session was fully booked.", opts: ["in contrast", "as a result", "in addition", "for instance"], ans: 0, tag: "連接副詞 in contrast", why: "in contrast 用來連接兩個對比的事實（早場出席低、晚場額滿）。as a result 是因果，in addition 是補充，for instance 是舉例，皆不符合這裡的對比關係。" },
    { q: "It is not the cost ___ worries investors, but the lack of a clear timeline.", opts: ["that", "which it", "what", "so"], ans: 0, tag: "It is...that 強調句型（否定對比）", why: "It is not A that…, but B 是常見的否定對比強調句型，被強調的部分後面一律用 that。" }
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
    },
    {
      title: "一次被取消又恢復的獎學金",
      passage: "Last spring, the university abruptly canceled a decades-old scholarship for students from fishing families, citing a shortage of donor funds. __1__ the backlash that the decision was reversed within two weeks.\n\nAlumni from fishing towns wrote hundreds of letters, many pointing out that they would never have attended college __2__ the scholarship in the first place. __3__ the money been cut from a different fund, the reaction might have been quieter; this particular award, however, carried decades of personal history.\n\nThe university's president later admitted that, __4__ its own files more carefully, the office would have found three separate pledges from former recipients willing to keep the fund alive through private donations.\n\n__5__ the embarrassment, the incident produced one clear benefit: the scholarship fund now has a formal review process that did not exist before, and no similar cut can happen without three weeks of public notice.",
      gloss: "backlash 強烈反彈；pledge 承諾、認捐；donor fund 捐款基金",
      items: [
        { opts: ["So strong was", "So strongly was", "Such strong was", "As strong was"], ans: 0, tag: "so + 形容詞倒裝", why: "so + 形容詞放句首表強調，主詞動詞倒裝為 was the backlash，等於 The backlash was so strong that…。such 要接「such + a/an + 形容詞 + 名詞」，不能直接接形容詞。" },
        { opts: ["had it not been for", "were it not for", "if it was not for", "was it not for"], ans: 0, tag: "假設語氣省略 if（had it not been for，過去式）", why: "主句是 would never have attended，與過去事實相反，「若不是因為（過去）」用 had it not been for，等於 if it had not been for。were it not for 用於與現在事實相反。" },
        { opts: ["Had", "Were", "Should", "Did"], ans: 0, tag: "假設語氣倒裝（過去，省略 if）", why: "Had + 主詞 + 過去分詞是 If the money had been cut 的倒裝，表示與過去事實相反的假設。" },
        { opts: ["had it checked", "did it check", "should it check", "would it check"], ans: 0, tag: "假設語氣倒裝（過去，it 代替 office）", why: "had it checked… 是 If it had checked… 的倒裝省略 if 寫法，it 代替前面提到的 the office。" },
        { opts: ["Despite", "Although", "Because of", "Due to"], ans: 0, tag: "despite + 名詞（讓步）", why: "despite 後面直接接名詞片語 the embarrassment，表示「儘管」。although 是連接詞，須接一個完整子句。" }
      ]
    }
  ],
  wordbank: [
    {
      title: "一間拿掉暢銷榜的書店",
      passage: "A small bookstore in Chiayi did something its owner now describes as either brave or foolish: it took down the bestseller table by the door and put a shelf of staff picks in its place.\n\nBestseller tables exist for an __1__ reason. They sell. Publishers pay for the position, customers with ten minutes to spare know exactly where to look, and the table turns over faster than any other surface in the shop. Removing it meant giving up a reliable __2__ of income.\n\nThe owner's argument was that the table had stopped doing the one thing a bookstore is for. Customers would walk in, __3__ the top three titles, pay and leave without once looking up. Staff recommendations, meanwhile, sat on a back shelf where almost nobody would __4__ them.\n\nSales fell for five months. Had the landlord not agreed to __5__ that year's rent increase, the shop would have closed. What saved it was not a sudden change of heart among readers but something slower: customers began to __6__ the staff for suggestions, because there was no longer a table answering the question for them.\n\nThose conversations turned out to be the shop's real __7__. A customer who has spent three minutes describing what she liked last time rarely leaves with only one book, and that shows up directly in the monthly __8__.\n\nThe owner is careful not to __9__ this into advice for everyone else. A bookstore inside a train station serves people with a train to catch, and for those customers the table by the door is a __10__ answer rather than a lazy one.",
      gloss: "bestseller table 暢銷書平台；staff picks 店員選書；turn over 周轉；landlord 房東；show up in 反映在",
      pool: ["advantage", "approach", "delay", "generalize", "notice", "obvious", "practical", "revenue", "scan", "source"],
      items: [
        { ans: 5, tag: "文意選填：詞性判斷（形容詞）", why: "an obvious reason 是「顯而易見的理由」，後面緊接 They sell. 兩個字就把理由講完，正呼應「顯而易見」。practical 也是形容詞，但留到最後一格講車站書店才貼切。" },
        { ans: 9, tag: "文意選填：搭配詞", why: "a source of income 是「收入來源」的固定說法。revenue 雖然也是名詞，但 a revenue of income 語意重複、不成話。" },
        { ans: 8, tag: "文意選填：上下文邏輯", why: "would 後面接原形動詞。scan the top three titles 是「掃一眼前三名」，與後面的 pay and leave without once looking up 連成一氣。notice 是「注意到」，與這種匆促的動作不合。" },
        { ans: 4, tag: "文意選填：上下文邏輯", why: "almost nobody would notice them 指「幾乎沒人會注意到」，說明店員選書被放在後排的下場。scan 已在前一格用掉，且語意偏「快速瀏覽」而非「察覺」。" },
        { ans: 2, tag: "文意選填：搭配詞", why: "agreed to 後面接原形動詞，delay the rent increase 是「延後調漲房租」。這是與過去事實相反的假設語氣（Had the landlord not agreed...），說明房東若沒鬆口，書店就倒了。" },
        { ans: 1, tag: "文意選填：搭配詞", why: "approach the staff for suggestions 是「主動找店員詢問建議」。ask 雖然意思相近但不在選項池裡；notice 已用掉，也不能接 for suggestions。" },
        { ans: 0, tag: "文意選填：詞性判斷（名詞）", why: "the shop's real advantage 是「書店真正的優勢」，指那些對話才是別人複製不來的東西。revenue 是具體營收數字，留到下一格。" },
        { ans: 7, tag: "文意選填：上下文邏輯", why: "the monthly revenue 是「每月營收」。前半句說顧客聊過三分鐘就不會只買一本，that shows up directly in 指這件事直接反映在數字上。" },
        { ans: 3, tag: "文意選填：搭配詞", why: "not to 後面接原形動詞。generalize this into advice 是「把這件事推論成通則建議」，下一句立刻舉車站書店當反例。" },
        { ans: 6, tag: "文意選填：詞性判斷（形容詞）", why: "a practical answer rather than a lazy one 是「務實的作法，而不是偷懶」。這格與 lazy 對舉，要一個帶正面評價的形容詞；obvious 已在第 1 格用掉。" }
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
    },
    {
      title: "為什麼有些公司把開放辦公室改回隔間",
      passage: "A decade after many companies tore down office walls in favor of open floor plans, a number of them are quietly putting some walls back. __1__\n\nThe open-plan office was sold to executives as a way to spark spontaneous conversation and cut the cost of construction. __2__\n\nStudies conducted after the switch told a less tidy story. Employees in open offices, it turned out, spoke to each other in person less than before, not more, because they relied on messaging apps to avoid being overheard. __3__\n\nNot every company agrees that the open plan has failed. __4__ Several argue that the layout still saves money and that the complaints come mainly from employees who were resistant to any change at all.\n\nA growing number of offices have landed on a hybrid design. __5__ Workers now choose the setting that suits the task in front of them.",
      gloss: "open floor plan 開放式辦公室；partition 隔板；hybrid 混合式",
      items: [
        { q: "空格 1", opts: ["The change is rarely announced; it shows up first as a few new partitions near the loudest desks.", "The companies say the walls were required by a new fire code.", "Most employees have asked to work from home instead.", "The furniture is being sold to smaller startups."], ans: 0, tag: "篇章結構：引出主旨", why: "首句說公司悄悄把牆裝回去，這一格要具體描述這個改變通常怎麼發生，才能接到下一段開放式辦公室當初的設計初衷。" },
        { q: "空格 2", opts: ["Walls, the thinking went, only got in the way of ideas moving freely between teams.", "The design was first used in hospitals before moving to offices.", "Most employees were given a choice in the original plan.", "The construction savings were later found to be smaller than expected."], ans: 0, tag: "篇章結構：補充原始構想", why: "前句說開放式辦公室被推銷為激發對話、節省造價的方法，這一格要補上背後的邏輯——牆會阻礙點子流通。" },
        { q: "空格 3", opts: ["Researchers also found a sharp rise in reported trouble concentrating, especially among employees handling detailed work.", "Researchers found that employees preferred louder offices overall.", "Researchers found that messaging apps were used less than before.", "Researchers found no change in how often employees spoke to each other."], ans: 0, tag: "篇章結構：補強研究結果", why: "前句說員工改用訊息軟體、面對面交談反而變少，這一格要再補一項研究發現，支撐「開放式設計造成困擾」的論點。" },
        { q: "空格 4", opts: ["Some executives point out that a handful of noisy desks do not prove the whole design has failed.", "Some executives have asked for a full return to private offices.", "Some executives believe messaging apps should be banned entirely.", "Some executives want every desk assigned permanently to one person."], ans: 0, tag: "篇章結構：引出反對意見", why: "本句說不是所有公司都認同開放式設計失敗，這一格要給出具體的反駁理由，後句才接得上「主管認為設計仍能省錢」。" },
        { q: "空格 5", opts: ["Open areas remain for meetings and quick exchanges, while small enclosed rooms handle work that needs quiet.", "All desks have been assigned permanent partitions on every side.", "Messaging apps have been removed from company computers.", "Employees now rotate offices with a different company each month."], ans: 0, tag: "篇章結構：收束回應（具體做法）", why: "段首說許多辦公室採用混合式設計，末句說員工依任務選擇環境，中間這一格要具體描述混合設計的內容，前後才連貫。" }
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
    },
    {
      title: "兩封投書：教室冷氣該不該全天開放",
      passage: "Letter 1\nOur classroom's air conditioner currently runs only during the two hottest periods of the day, from 12:40 to 2:20. By the time it switches off, the room has barely cooled down, and by the last period it is stifling again. I am not asking for all-day comfort; I am asking that the system be allowed to run until the final bell, since the afternoon periods are when most students report trouble concentrating.\n— Grade 11, Class 4\n\nLetter 2\nExtending air conditioning hours sounds reasonable until someone looks at the electricity bill, which the school has already published. Our building used 40% more electricity last summer than three years ago, almost entirely because of classroom cooling. If every classroom adds two more hours a day, the school will have to cut something else from next year's budget — most likely the field trip fund that current seniors voted to keep. Comfort now should not come at the expense of a trip juniors have been planning for a year.\n— Grade 12, Class 2",
      gloss: "stifling 悶熱難耐的；at the expense of 以…為代價；field trip 校外教學",
      items: [
        { q: "What is the main request in Letter 1?", opts: ["That the air conditioner run until the end of the school day.", "That a new air conditioner be installed.", "That electricity bills be published online.", "That classrooms be allowed to open windows instead."], ans: 0, tag: "理解訴求", why: "第一封信明確要求讓冷氣開到最後一堂下課，不是要求裝新冷氣或公布帳單。" },
        { q: "What evidence does Letter 2 use to support its argument?", opts: ["A comparison of electricity use between this year and three years ago.", "A survey of how many students feel too hot.", "A quote from the school principal.", "The price of a new air conditioner."], ans: 0, tag: "找出論據", why: "第二封信引用學校公布的電費資料，比較今年與三年前的用電量上升四成，以此作為論點依據。" },
        { q: "What does the writer of Letter 2 fear will happen if cooling hours are extended?", opts: ["Money may be cut from the field trip fund.", "Students will stop coming to class.", "The air conditioners will break down.", "The school will raise tuition."], ans: 0, tag: "理解因果推論", why: "作者認為延長冷氣時間會增加電費支出，進而可能排擠原本保留給校外教學的經費。" },
        { q: "How do the two letters relate to each other?", opts: ["Letter 2 raises a cost concern that Letter 1 does not address.", "Letter 2 agrees completely with Letter 1's request.", "Letter 1 responds directly to Letter 2's numbers.", "Both letters ask for the same compromise solution."], ans: 0, tag: "比較兩篇論點", why: "第一封信只談舒適與專注度，沒有提到經費；第二封信補上成本角度的擔憂，兩者是各自提出不同面向，並非互相回應。" }
      ]
    },
    {
      title: "一封婉拒社團合作的回信",
      passage: "Dear Chia-hao,\n\nThank you for the proposal. I read it twice, and I want to be straight with you rather than let it drift.\n\nThe idea of running the recycling drive together makes sense on paper. Your club has the volunteers; ours has the storage space and the contact at the recycling plant. On that much we agree.\n\nWhat stops me is the timing. You propose the last two weeks of May. Our members are the same students who run the sports day on May 18, and the three days after it are spent returning equipment. I know you offered to cover those days with your own volunteers, but the problem is not hands — it is that nobody on our side would be free to answer questions when yours come up.\n\nI am not saying no to the partnership. I am saying no to May. If you can move the drive to late September, we would come in as a full partner, not a storage room.\n\nOne more thing, offered as a reader rather than a critic: the proposal spends four pages on why recycling matters and half a page on who does what. With the teachers you need to convince, I would reverse that.\n\nBest,\nYi-ting",
      gloss: "proposal 企劃書；drift 拖著沒下文；recycling drive 資源回收活動；come up 冒出來；reverse 倒過來",
      items: [
        { q: "What is Yi-ting's main reason for turning down the proposal as written?", opts: ["Her club does not have enough volunteers.", "Her members are unavailable during the dates proposed.", "She does not think the recycling drive is worthwhile.", "The storage space has already been promised to another club."], ans: 1, tag: "理解訴求", why: "第三段整段都在講五月底撞到運動會與器材歸還。她明確說 I am saying no to May，不是否定合作本身，也沒有提到人手或場地被佔用。" },
        { q: "Why does Yi-ting mention that Chia-hao offered extra volunteers?", opts: ["To accept that part of his plan.", "To show that he misunderstood what is lacking.", "To ask him to send even more people.", "To praise the effort he put into the proposal."], ans: 1, tag: "理解因果推論", why: "她先承認對方有提出人力支援，隨即說 the problem is not hands，點出對方弄錯了癥結：缺的是能當場回答問題的自己人。這是「先承認再轉折」的寫法。" },
        { q: "What does Yi-ting mean by \"not a storage room\"?", opts: ["Her club would take part in the work, not just lend space.", "Her club would stop offering its space in September.", "The recycling plant will not accept stored materials.", "The space is too small for the drive."], ans: 0, tag: "理解比喻", why: "前半句是 we would come in as a full partner，後半句用 storage room 對照，意思是不想只當一個放東西的地方。這是在描述參與程度，不是在談空間本身。" },
        { q: "What is the purpose of the last paragraph?", opts: ["To explain why the partnership was refused.", "To suggest a change in how the proposal is written.", "To remind Chia-hao of the new deadline.", "To criticize Chia-hao's understanding of recycling."], ans: 1, tag: "理解寫作意圖", why: "她特地說 offered as a reader rather than a critic，然後指出四頁談理念、半頁談分工，建議倒過來。這是寫作建議，與拒絕的理由是分開的兩件事。" }
      ]
    }
  ]
};
