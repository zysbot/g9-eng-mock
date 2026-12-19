// 英文3（高二上）分詞構句、被動語態進階、假設語氣（與現在事實相反）、複合關係詞
module.exports = {
  vol: 3,
  label: "英文3（高二上）",
  focus: "分詞構句、被動語態進階、假設語氣（與現在事實相反）、複合關係詞",
  phrase: [
    { q: "The findings are ___ line with what earlier studies reported.", opts: ["in", "on", "at", "by"], ans: 0, tag: "in line with", why: "in line with 是「與…一致」。on line 指上線，at line 不成立。" },
    { q: "The village has been cut ___ from the outside world since the landslide.", opts: ["off", "out", "down", "away"], ans: 0, tag: "cut off", why: "be cut off from 是「與…隔絕」。cut down 是砍倒或刪減，cut out 是剪下或戒除。" },
    { q: "Scientists are trying to ___ for the sudden drop in the bird population.", opts: ["account", "count", "explain", "reason"], ans: 0, tag: "account for", why: "account for 是「解釋、說明原因」，後面接名詞。explain 不加 for，count for 是「有價值」。" },
    { q: "The company agreed to the plan ___ that the workers keep their jobs.", opts: ["on condition", "in condition", "under condition", "with condition"], ans: 0, tag: "on condition that", why: "on condition that 是「以…為條件」，後面接子句。in good condition 才是講狀況好壞。" },
    { q: "Her argument rests ___ one unproven assumption.", opts: ["on", "in", "to", "for"], ans: 0, tag: "rest on", why: "rest on 是「以…為依據、建立在…之上」。學測論說文常用這個動詞描述論點的基礎。" },
    { q: "The two theories are, ___ large, saying the same thing in different words.", opts: ["by and", "on the", "at the", "in the"], ans: 0, tag: "by and large", why: "by and large 是「大體而言」的固定片語，三個字不能拆開或替換。" },
    { q: "Nothing can ___ for the years she spent away from her family.", opts: ["make up", "take up", "put up", "keep up"], ans: 0, tag: "make up for", why: "make up for 是「彌補」。take up 是開始從事，put up with 才是忍受。" },
    { q: "The museum is open daily ___ Mondays and national holidays.", opts: ["with the exception of", "with exception of", "in the exception of", "for the exception of"], ans: 0, tag: "with the exception of", why: "with the exception of 是「除…之外」，冠詞 the 不可省略。" }
  ],
  grammar: [
    { q: "___ no public transport in the area, most residents drive to work.", opts: ["There being", "There is", "Being there", "It being"], ans: 0, tag: "獨立分詞構句 there being", why: "兩個子句的主詞不同，前半用 There being no…，等於 Since there is no public transport。There is 會讓句子變成兩個主要子句卻沒有連接詞。" },
    { q: "If I ___ you, I would ask the teacher before the deadline, not after it.", opts: ["were", "am", "was being", "would be"], ans: 0, tag: "假設語氣與現在事實相反", why: "與現在事實相反的假設，be 動詞一律用 were，主句用 would + 原形。" },
    { q: "The report ___ to the committee before anyone noticed the missing page.", opts: ["had already been sent", "had already sent", "has already sent", "was already sending"], ans: 0, tag: "過去完成被動", why: "報告是被送出的，而且發生在「有人發現」之前，用過去完成式的被動 had been sent。" },
    { q: "___ wants to join the trip must hand in the form by Thursday.", opts: ["Whoever", "Whomever", "Whatever", "Whichever"], ans: 0, tag: "複合關係代名詞 whoever", why: "空格引導的名詞子句當主詞，子句裡缺的是 wants 的主詞，指人用主格 whoever。whomever 是受格。" }
  ],
  cloze: [
    {
      title: "被低估的修理店",
      passage: "In many Taiwanese towns, a small repair shop sits between a convenience store and a tea stand. Its owner can fix a rice cooker in twenty minutes for two hundred dollars. __1__ a new cooker costs only nine hundred, many customers walk away.\n\nRepair shops are closing across the island, and the reason is not only price. Manufacturers now seal products with glue rather than screws, __2__ it almost impossible to open them without breaking the case. Spare parts for a five-year-old model are often no longer made.\n\nSome cities have responded with repair cafés, where volunteers help residents fix things for free. The cafés are popular, __3__ they cannot replace the shops: a volunteer with a screwdriver cannot order a part that no factory produces. If the law __4__ manufacturers to supply parts for ten years, the shops would have a chance. Until then, the cheapest repair is often the one __5__ never has to happen — buying the cooker that can be opened at all.",
      gloss: "spare part 零件；screw 螺絲；repair café 共修咖啡館",
      items: [
        { opts: ["Given that", "Given to", "Giving that", "To give that"], ans: 0, tag: "given that 連接詞", why: "given that 是「考量到、既然」，後面接子句。指新鍋只要九百元，所以客人就走了。" },
        { opts: ["making", "made", "to make", "makes"], ans: 0, tag: "分詞構句表結果", why: "空格前已是完整句，用現在分詞 making 接續說明造成的結果：幾乎無法打開外殼。" },
        { opts: ["but", "so", "for", "or"], ans: 0, tag: "對等連接詞 but", why: "前面說共修咖啡館很受歡迎，後面說它取代不了修理店，兩者相反，用 but。" },
        { opts: ["required", "requires", "has required", "would require"], ans: 0, tag: "假設語氣與現在事實相反", why: "主句是 would have a chance，屬於與現在事實相反的假設，if 子句要用過去式 required。" },
        { opts: ["that", "what", "which it", "whose"], ans: 0, tag: "關係代名詞主格 that", why: "先行詞是 the one（指修理），關係子句裡缺主詞，用 that。what 不能跟在先行詞後面。" }
      ]
    }
  ],
  structure: [
    {
      title: "為什麼醫院開始播鳥鳴",
      passage: "Several hospitals in Europe now play recorded birdsong in their waiting rooms. __1__\n\nThe idea came from a study of patients waiting for minor surgery. Those in a room with birdsong reported less anxiety than those in a silent room, and slightly less than those listening to soft music. __2__ The researchers were careful to note that the difference was small.\n\nWhy birdsong rather than music? One explanation is that birdsong carries a learned message. __3__ A silent forest, by contrast, once meant that something dangerous was nearby.\n\nNot everyone is convinced. __4__ A hospital is not a forest, these critics argue, and a recording played on a loop may become one more irritating noise.\n\nThe hospitals have taken the criticism seriously. __5__ Most now play the recording for ten minutes in every hour rather than continuously.",
      gloss: "birdsong 鳥鳴；minor surgery 小手術；on a loop 循環播放",
      items: [
        { q: "空格 1", opts: ["The recordings are not there to decorate the room.", "The birds are kept in cages near the entrance.", "Most patients bring their own headphones.", "The hospitals have stopped playing music altogether."], ans: 0, tag: "篇章結構：引出主旨", why: "首句說醫院播鳥鳴，下一段解釋這個做法來自研究。這一格要先否定「只是裝飾」，才能帶出背後的研究理由。" },
        { q: "空格 2", opts: ["The effect appeared within about five minutes.", "Patients were asked to rate the singers.", "The study was repeated in twelve countries.", "Soft music was banned from the hospital."], ans: 0, tag: "篇章結構：補充研究細節", why: "前後都在談研究結果與研究者的謹慎說明，中間適合補一個具體的觀察細節。" },
        { q: "空格 3", opts: ["For most of human history, birds singing meant that no predator was close.", "Birds sing more loudly in cities than in forests.", "Hospitals in Asia prefer the sound of running water.", "Music can be played at any volume the patient chooses."], ans: 0, tag: "篇章結構：支持解釋", why: "空格前說鳥鳴帶著一種習得的訊息，空格後用 A silent forest, by contrast 對比，中間必須先說出鳥鳴代表的訊息是「沒有掠食者」。" },
        { q: "空格 4", opts: ["Some doctors point out that the study measured what patients said, not what their bodies did.", "Some patients asked for the volume to be raised.", "The recordings were made in a studio.", "Waiting times have fallen in these hospitals."], ans: 0, tag: "篇章結構：引出反對意見", why: "本段開頭說不是所有人都信服，後句用 these critics argue 回指，所以這一格要寫出批評者是誰、批評什麼。" },
        { q: "空格 5", opts: ["Their answer has been to limit how often the sound is played.", "They have asked patients to stop complaining.", "They plan to replace the recordings with live birds.", "They have moved the speakers into the operating room."], ans: 0, tag: "篇章結構：收束回應", why: "末句說現在每小時只播十分鐘，前面需要一句概括這個回應方向，兩句才連得上。" }
      ]
    }
  ],
  reading: [
    {
      title: "一則更正啟事",
      passage: "Correction\n\nIn our September issue, the article \"The Last Ferry\" stated that the ferry between Hsinchu and the offshore island had run continuously since 1954. This is incorrect.\n\nThe service was suspended between 1973 and 1981, when the old pier was rebuilt. During those eight years residents travelled by a fishing boat hired by the village office, a detail our reporter learned from one interview but did not include.\n\nWe also described the current operator as \"the island's only company.\" The operator runs the ferry under contract to the county government and employs nine people, four of whom live on the island. It is not the island's only employer; the fish market employs more.\n\nWe regret both errors. The article has been corrected online. Readers who wrote to us about the 1973 suspension were right, and we thank them.\n\n— The Editors",
      gloss: "ferry 渡輪；suspend 暫停；pier 碼頭；under contract to 受…委託",
      items: [
        { q: "What was wrong with the original article?", opts: ["It said the ferry had never stopped running.", "It gave the wrong year for the pier's rebuilding.", "It said the island had no ferry at all.", "It misspelled the name of the operator."], ans: 0, tag: "找出錯誤內容", why: "原文說渡輪自 1954 年起持續營運，更正指出 1973 到 1981 曾停駛。碼頭重建年份本身沒有被說成錯的。" },
        { q: "Why does the correction mention the reporter's interview?", opts: ["To admit that the magazine already had the information.", "To blame the resident who was interviewed.", "To show that the interview was recorded.", "To explain why the ferry was suspended."], ans: 0, tag: "理解寫作意圖", why: "文中說記者從訪談得知卻未寫入，重點是自承資訊早已在手。停駛原因另由碼頭重建說明。" },
        { q: "What does the correction say about the ferry operator?", opts: ["It is not the biggest employer on the island.", "It is owned by the county government.", "All of its employees live on the island.", "It has nine boats in service."], ans: 0, tag: "細節辨析", why: "文中說魚市場雇用的人更多，所以渡輪公司不是最大雇主。它是「受委託」而非政府所有，九人中只有四人住島上。" },
        { q: "What is the tone of the last paragraph?", opts: ["It accepts responsibility and credits the readers.", "It defends the reporter's decision.", "It warns readers not to write again.", "It questions whether the errors mattered."], ans: 0, tag: "判斷語氣", why: "We regret both errors 與 we thank them 表示承認錯誤並感謝讀者，沒有為記者辯護或質疑錯誤的重要性。" }
      ]
    }
  ]
};
