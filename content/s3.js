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
    { q: "The museum is open daily ___ Mondays and national holidays.", opts: ["with the exception of", "with exception of", "in the exception of", "for the exception of"], ans: 0, tag: "with the exception of", why: "with the exception of 是「除…之外」，冠詞 the 不可省略。" },
    { q: "___ the face of strong public criticism, the company changed its advertising within a week.", opts: ["In", "At", "On", "By"], ans: 0, tag: "in the face of", why: "in the face of 是「面對（困難、批評）」的固定片語，介系詞固定用 in。" },
    { q: "The new ferry schedule has ___ about a sharp rise in day trips to the outer islands.", opts: ["brought", "made", "caused", "taken"], ans: 0, tag: "bring about", why: "bring about 是「造成、導致（改變）」的固定搭配，考的是 bring 與 about 的組合。" },
    { q: "The ambiguous wording of the contract ___ rise to a lengthy dispute.", opts: ["gave", "made", "took", "brought"], ans: 0, tag: "give rise to", why: "give rise to 是「引起、導致」，書面語氣比 cause 正式，常見於論說文。" },
    { q: "It took her years to come to terms ___ losing the scholarship she had counted on.", opts: ["with", "to", "for", "on"], ans: 0, tag: "come to terms with", why: "come to terms with 是「接受（難以接受的事）」，介系詞固定用 with。" },
    { q: "The factory cut costs ___ the expense of worker safety, a decision investigators later condemned.", opts: ["at", "on", "by", "in"], ans: 0, tag: "at the expense of", why: "at the expense of 是「以…為代價」，介系詞固定用 at。" },
    { q: "The sequel failed to ___ up to the high expectations set by the first film.", opts: ["live", "keep", "hold", "stand"], ans: 0, tag: "live up to", why: "live up to 是「達到（期望、標準）」。keep up with 是跟上腳步，意思不同。" },
    { q: "The committee's final report fell ___ of answering the one question everyone had asked.", opts: ["short", "behind", "back", "off"], ans: 0, tag: "fall short of", why: "fall short of 是「未達到（標準、目標）」的固定片語。" }
  ],
  grammar: [
    { q: "___ no public transport in the area, most residents drive to work.", opts: ["There being", "There is", "Being there", "It being"], ans: 0, tag: "獨立分詞構句 there being", why: "兩個子句的主詞不同，前半用 There being no…，等於 Since there is no public transport。There is 會讓句子變成兩個主要子句卻沒有連接詞。" },
    { q: "If I ___ you, I would ask the teacher before the deadline, not after it.", opts: ["were", "am", "was being", "would be"], ans: 0, tag: "假設語氣與現在事實相反", why: "與現在事實相反的假設，be 動詞一律用 were，主句用 would + 原形。" },
    { q: "The report ___ to the committee before anyone noticed the missing page.", opts: ["had already been sent", "had already sent", "has already sent", "was already sending"], ans: 0, tag: "過去完成被動", why: "報告是被送出的，而且發生在「有人發現」之前，用過去完成式的被動 had been sent。" },
    { q: "___ wants to join the trip must hand in the form by Thursday.", opts: ["Whoever", "Whomever", "Whatever", "Whichever"], ans: 0, tag: "複合關係代名詞 whoever", why: "空格引導的名詞子句當主詞，子句裡缺的是 wants 的主詞，指人用主格 whoever。whomever 是受格。" },
    { q: "___ no time to lose, the rescue team set out before dawn.", opts: ["Having", "Had", "To have", "Have"], ans: 0, tag: "分詞構句（完成式主動）", why: "分詞構句的完成式主動用 Having + 過去分詞，表示「因為（已經）…」，還原後是 Because they had no time to lose。" },
    { q: "All entries ___ before the Friday deadline, or they will not be judged.", opts: ["must be submitted", "must submit", "must submitting", "must have submit"], ans: 0, tag: "情態動詞的被動語態", why: "作品是「被繳交的」，情態動詞後面接 be + 過去分詞構成被動，must be submitted。" },
    { q: "Choose ___ dessert you like best; they are all included in the price.", opts: ["whichever", "whatever", "whoever", "however"], ans: 0, tag: "複合關係形容詞 whichever", why: "whichever + 名詞用於「從有限選項中任選其一」，這裡指菜單上的甜點，選項有限，用 whichever。whatever 用於不限定範圍時。" },
    { q: "If she had studied engineering, she ___ working as an architect today.", opts: ["would be", "would have been", "will be", "would being"], ans: 0, tag: "混合時態假設語氣", why: "if 子句描述過去未發生的事（had studied），但主句描述的是現在的結果（today），屬於混合時態的假設語氣，主句用 would + 原形 be，而不是 would have been（那會變成過去的結果）。" }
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
    },
    {
      title: "差點被拆除的老橋",
      passage: "Built in 1931, the iron bridge over the creek behind the old rail yard was scheduled for demolition last year. Engineers had reported that the structure __1__ no longer safe for cars, though it could still carry foot traffic.\n\n__2__ much money could be found for repairs, the city said, it had no legal reason to keep a structure it had already condemned.\n\nA retired engineer, __3__ by the public debate, offered to inspect the bridge for free. His report argued that the steel, though old, had been maintained well enough that full replacement, not patching, would in fact cost less over twenty years.\n\nThe city council, __4__ by this new estimate, agreed to fund a partial renovation instead of demolition. Today the bridge carries only bicycles and pedestrians, a use its builders __5__ have imagined but would probably have welcomed.",
      gloss: "demolition 拆除；condemn（在此）判定為不堪使用；estimate 估價、估算",
      items: [
        { opts: ["was considered", "considered", "had considered", "considering"], ans: 0, tag: "被動語態（子句內的被動）", why: "structure 是被認為的對象，用被動 was considered no longer safe。considered 作主動動詞會缺少受詞，語意不通。" },
        { opts: ["No matter how", "However that", "Whatever how", "No matter what"], ans: 0, tag: "複合關係副詞 no matter how", why: "no matter how + 形容詞/子句表「無論多麼…」，等於 however much。這裡指無論能籌到多少修繕費。" },
        { opts: ["Intrigued", "Intriguing", "Intrigue", "To intrigue"], ans: 0, tag: "分詞構句（過去分詞表被引起興趣）", why: "工程師是「被引起興趣的」，用過去分詞 Intrigued，等於 Because he was intrigued by the public debate。" },
        { opts: ["Persuaded", "Persuading", "Persuade", "To persuade"], ans: 0, tag: "分詞構句（過去分詞表被說服）", why: "市議會是「被說服的」，用過去分詞 Persuaded，等於 Because it was persuaded by this new estimate。" },
        { opts: ["could hardly have", "can hardly have", "should hardly have", "must hardly have"], ans: 0, tag: "情態動詞+have p.p.（過去推測）", why: "could hardly have + 過去分詞表示對過去「幾乎不可能」的推測。can hardly have 的現在式情態動詞不能用來推測過去。" }
      ]
    }
  ],
  wordbank: [
    {
      title: "停電六天，最先亮燈的是一間自助洗衣店",
      passage: "When a typhoon cut power to a mountain village in Nantou for six days, the first building to get its lights back was not the township office. It was a self-service laundry.\n\nThe owner had bought a second-hand generator three years earlier, mainly to keep her dryers running through the brief outages that are __1__ in the area every summer. She had never expected to use it for anything else. On the second night without electricity, a neighbor asked whether she could charge a phone. By the fourth night, the laundry had become the village's unofficial __2__ station, with power strips along one wall and a notebook recording whose turn came next.\n\nWhat made the arrangement work was that nobody treated it as a favor to __3__. The owner refused money. Villagers brought diesel without being asked, and two retired electricians offered to __4__ the wiring each morning so that the load stayed safe.\n\nTownship officials later called the laundry a model worth copying. The owner is __5__ about that. A generator, she points out, is useless unless someone is willing to stay up past midnight looking after it, and that kind of __6__ cannot be written into a procedure.\n\nThe village has since bought two generators of its own. They sit in a locked shed, and the question of who will __7__ them during the next outage remains unsettled. Several residents quietly __8__ that the shed will stay locked while everybody walks to the laundry again.\n\nThe episode left the township with an awkward __9__: the most dependable part of its emergency response had never been planned. What the owner would like is simpler than a policy. Find the people who already act when something goes wrong, she says, and give them what they need before the next typhoon, rather than __10__ that a written procedure will do it for you.",
      gloss: "self-service laundry 自助洗衣店；generator 發電機；outage 停電；power strip 延長線；diesel 柴油；township 鄉鎮公所；shed 鐵皮屋、棚屋",
      pool: ["assume", "charging", "commitment", "common", "consequence", "inspect", "operate", "repay", "skeptical", "suspect"],
      items: [
        { ans: 3, tag: "文意選填：詞性判斷（形容詞）", why: "are common in the area 指停電在當地「很常見」。這一格要形容詞當主詞補語，池中的形容詞只有 common 與 skeptical，而 skeptical 是用來形容人的態度，不能形容停電。" },
        { ans: 1, tag: "文意選填：搭配詞", why: "charging station 是「充電站」。空格夾在 unofficial 與 station 之間，要一個能修飾名詞的字，後文的延長線與排隊本正是在說明這個功能。" },
        { ans: 7, tag: "文意選填：上下文邏輯", why: "a favor to repay 是「要回報的人情」，下一句「老闆娘不收錢」正是在說沒有人把它當人情債。此處在 to 之後要原形動詞，inspect、operate 語意都不合。" },
        { ans: 5, tag: "文意選填：搭配詞", why: "inspect the wiring 是「檢查線路」，後面 so that the load stayed safe 說明檢查的目的。operate the wiring 不成話。" },
        { ans: 8, tag: "文意選填：詞性判斷（形容詞）", why: "be skeptical about 是「對⋯⋯持保留態度」。老闆娘接著說沒人熬夜顧就沒用，正是在潑冷水；common 放這裡語意不通。" },
        { ans: 2, tag: "文意選填：詞性判斷（名詞）", why: "that kind of commitment 回指前一句「願意熬夜顧機器」，指的是那種投入與承諾。consequence 雖然也是名詞，但指的是後果，與這句的語意不合。" },
        { ans: 6, tag: "文意選填：搭配詞", why: "operate a generator 是「操作發電機」。這格問的是下次停電由誰來顧這兩台機器，inspect 只是檢查，語意太輕。" },
        { ans: 9, tag: "文意選填：上下文邏輯", why: "suspect that 是「猜想（某件不太妙的事）」，與居民預期「鐵皮屋還是會上鎖、大家又走回洗衣店」的半嘲諷語氣相符。assume 也接 that 子句，但它偏向「理所當然地認定」，留給最後一格批評公文心態時才貼切。" },
        { ans: 4, tag: "文意選填：詞性判斷（名詞）", why: "an awkward consequence 是「一個尷尬的後果」，冒號後面就在解釋這個後果：最可靠的一環從來不在計畫裡。" },
        { ans: 0, tag: "文意選填：上下文邏輯", why: "rather than 後面接原形動詞，assume that 是「想當然耳地認為」。全句在說：要去找那些真的會動手的人，而不是假設一紙規定就會自己運作。" }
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
    },
    {
      title: "為什麼有些城市把路燈換成琥珀色",
      passage: "Over the past five years, several European cities have begun replacing white LED streetlights with amber-colored ones, starting in parks and along rivers. __1__\n\nThe change followed research tracking insect populations near different types of streetlights. __2__\n\nScientists explain the difference with a simple idea: insects navigate partly by light wavelength, and white LED light contains wavelengths close to those of the sky at dawn, which can confuse a flying insect's internal clock. __3__\n\nNot everyone welcomes the switch. __4__ Several residents have asked whether a few insects are worth the inconvenience.\n\nCity engineers have proposed a compromise that is now being tested in two neighborhoods. __5__ Early reports suggest that both insects and pedestrians are, so far, equally satisfied.",
      gloss: "amber 琥珀色；nocturnal wildlife 夜行性野生動物；wavelength 波長",
      items: [
        { q: "空格 1", opts: ["The point is not simply to change the color scheme but to reduce the light's effect on nocturnal wildlife.", "The lights were replaced because the old bulbs kept breaking.", "The cities hope the warmer light will attract more tourists.", "Residents voted on the new color in a public survey."], ans: 0, tag: "篇章結構：引出主旨", why: "首句說路燈換成琥珀色，這一格要先點出換燈真正的目的是減少對夜行野生動物的影響，才能接到下一段的研究依據。" },
        { q: "空格 2", opts: ["Streets lit with amber lights had measurably fewer dead insects beneath them each morning.", "The research was funded entirely by a lighting company.", "Only bats were studied, not insects.", "The study lasted only a single week."], ans: 0, tag: "篇章結構：補強研究細節", why: "前句說研究追蹤不同路燈下的昆蟲數量，這一格要給出具體的觀察結果，才能接到下一段科學家的解釋。" },
        { q: "空格 3", opts: ["Amber light, which has a narrower range of wavelengths, appears to cause far less of this confusion.", "Insects are generally attracted to any bright light at night.", "White LED bulbs use less electricity than amber ones.", "Streetlights are usually turned off after midnight."], ans: 0, tag: "篇章結構：承接解釋", why: "前句解釋白光會混淆昆蟲的生理時鐘，這一格要對比琥珀色光為什麼比較不會造成這種混淆。" },
        { q: "空格 4", opts: ["Some drivers say amber light makes it harder to judge distance at night.", "Some drivers say the new lights are too expensive to install.", "Some residents say the lights attract more insects, not fewer.", "Some residents say the color makes the street look abandoned."], ans: 0, tag: "篇章結構：引出反對意見", why: "本句說不是所有人都歡迎這個改變，這一格要先給出具體的反對理由，才能和後面「一些居民質疑是否值得」銜接。" },
        { q: "空格 5", opts: ["Amber lights are being used along quieter paths, while brighter white lights remain at busy intersections.", "All streetlights in the two neighborhoods have been turned off at night.", "Residents now vote each month on the color of the lights.", "The amber lights are switched to white automatically after 10 p.m., year-round."], ans: 0, tag: "篇章結構：收束回應（具體做法）", why: "段首說工程師提出折衷方案，末句說居民與昆蟲目前都還算滿意，中間這一格要具體說明折衷的做法，前後才連貫。" }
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
    },
    {
      title: "一份社團退社原因調查摘要",
      passage: "Memo: Why Members Leave Our Clubs\nFrom the Student Affairs Office, based on exit surveys collected from 94 students who left a club mid-year\n\nSummary of reasons given (students could choose more than one):\n- Schedule conflict with another activity — 41%\n- Lost interest in the activity itself — 33%\n- Felt the club was unwelcoming to new members — 22%\n- Club fees or required purchases — 14%\n- Other reasons — 9%\n\nA closer look at the 22% who cited an unwelcoming atmosphere shows that most of them left within the first six weeks, while students who cited schedule conflicts tended to stay for most of a semester before leaving.\n\nTwo club presidents who reviewed these numbers pointed out that the survey cannot show how many students never joined a club at all for the same reason — it only counts those who joined and then left.\n\nRecommendation: new-member sessions in the first month appear to matter more than previously assumed, and should be reviewed before fees or schedules.",
      gloss: "exit survey 離開前問卷；atmosphere 氛圍；new-member session 新生說明會",
      items: [
        { q: "What is one limitation of this survey that the club presidents pointed out?", opts: ["It does not include students who never joined a club at all.", "It only asked students about club fees.", "It was conducted after students had already rejoined.", "It counted each student's answer only once."], ans: 0, tag: "理解調查限制", why: "文中明說調查無法顯示因同樣理由而「從未加入」社團的學生人數，只統計加入後又退出的人。" },
        { q: "What pattern is noted about students who left because the club felt unwelcoming?", opts: ["Most of them left within the first six weeks.", "Most of them paid club fees before leaving.", "Most of them later rejoined a different club.", "Most of them left during final exams."], ans: 0, tag: "找細節", why: "文中指出因「不受歡迎」退社的學生多半在前六週就離開，與因排課衝突而留到學期中才離開的學生形成對比。" },
        { q: "Based on the memo, what does the recommendation focus on?", opts: ["Improving how new members are welcomed in the first month.", "Lowering club fees for all members.", "Changing the club schedule to avoid conflicts.", "Requiring every club to recruit more members."], ans: 0, tag: "理解建議重點", why: "建議明確指出新生說明會的重要性被低估，應優先檢討，而非先處理費用或排課。" },
        { q: "Which reason was cited by the largest percentage of students?", opts: ["Schedule conflict with another activity.", "Lost interest in the activity itself.", "Felt the club was unwelcoming to new members.", "Club fees or required purchases."], ans: 0, tag: "數字比對", why: "41% 選擇排課衝突，是所有選項中比例最高的，其餘依序是 33%、22%、14%。" }
      ]
    },
    {
      title: "圖表：四條通學路線的到校時間",
      passage: "A senior high school in Taoyuan asked 480 students to record, for two weeks, how long their journey to school took and how often they arrived after the 7:40 bell. The table below summarizes the result by main mode of travel.\n\nMode            Students   Average journey   Longest journey   Late arrivals (per 10 school days)\nWalking             92          14 min            25 min                 0.3\nBicycle            146          21 min            40 min                 0.5\nSchool bus         118          35 min            52 min                 0.2\nCity bus / train   124          41 min            85 min                 1.6\n\nThe report notes two things. First, the school bus is slow but very reliable, because it waits at only four stops and leaves each one at a fixed time. Second, almost all the late arrivals in the last column come from a single group: students who must change from a train to a city bus. Students who take only one city bus are late about as often as cyclists.\n\nThe report does not recommend that students change how they travel. It recommends that the school stop recording a late arrival when a train is officially delayed, since the student has no control over it.",
      gloss: "mode 方式；journey 路程；late arrival 遲到紀錄；reliable 穩定可靠；officially delayed 官方公告誤點",
      items: [
        { q: "Which mode has the largest gap between its average and its longest journey?", opts: ["Walking", "Bicycle", "School bus", "City bus / train"], ans: 3, tag: "數字比對", why: "大眾運輸是 41 分與 85 分，差 44 分鐘，遠大於腳踏車的 19 分、校車的 17 分、步行的 11 分。要算的是差距，不是最長時間本身。" },
        { q: "According to the report, why is the school bus reliable?", opts: ["It travels the shortest distance.", "It has few stops and fixed departure times.", "It carries fewer students than other modes.", "It is not affected by train delays."], ans: 1, tag: "找原因", why: "報告寫 it waits at only four stops and leaves each one at a fixed time，這是它雖慢卻穩的原因。校車其實平均 35 分鐘並不短，人數也不是最少的。" },
        { q: "What does the report say about students who take only one city bus?", opts: ["They are the main source of late arrivals.", "They arrive late about as often as cyclists.", "They have the longest average journey.", "They should switch to the school bus."], ans: 1, tag: "細節辨析", why: "原文明說這群人的遲到率與騎腳踏車的學生差不多，遲到主要來自轉乘火車再轉公車的那一群。表格最後一欄 1.6 是整個大眾運輸組的平均，不能套在他們身上。" },
        { q: "What does the report actually recommend?", opts: ["That students choose a faster way to get to school.", "That the school move the bell to a later time.", "That the school add more school bus stops.", "That delays beyond a student's control stop counting as late."], ans: 3, tag: "理解建議重點", why: "最後一段先聲明不建議學生改變通學方式，接著只提出一項建議：火車官方誤點時不要記遲到。改鈴響時間與增加站點都沒有被提到。" }
      ]
    }
  ]
};
