// 英文5（高三上）篇章銜接、時態綜合、分詞構句、假設語氣、倒裝與省略
// 高中課綱不列逐課文法，本冊考點依大考中心《學測英文考試說明》的評量重點與四版第五冊共同主題歸納。
module.exports = {
  vol: 5,
  label: "英文5（高三上）",
  focus: "篇章銜接、時態綜合、分詞構句、假設語氣、倒裝與省略",
  phrase: [
    { q: "The committee finally ___ a compromise after six hours of debate.", opts: ["arrived at", "arrived in", "arrived to", "arrived for"], ans: 0, tag: "arrive at a decision", why: "arrive at + 抽象結論（a decision / a compromise / a conclusion）是固定搭配。arrive in 後面接城市或國家等大地點，不接結論。" },
    { q: "Her research ___ light on why some coral reefs survive warming water.", opts: ["sheds", "throws out", "makes", "gives away"], ans: 0, tag: "shed light on", why: "shed light on 是「使某事更清楚、提供線索」的固定說法。make light of 反而是「輕視」，意思相反。" },
    { q: "The new rule will ___ effect at the start of next semester.", opts: ["take", "make", "bring", "put"], ans: 0, tag: "take effect", why: "take effect 指法規開始生效。put something into effect 才是「使其生效」，主詞要是執行的人或機關。" },
    { q: "Critics say the policy does little to ___ the root causes of poverty.", opts: ["address", "answer", "reply", "respond"], ans: 0, tag: "address a problem", why: "address 當動詞除了「稱呼」，在學測文章裡常指「處理、設法解決」問題。answer、reply、respond 都不能直接接 causes。" },
    { q: "Few students were willing to speak up, so the teacher called on them ___ .", opts: ["at random", "in random", "by random", "on random"], ans: 0, tag: "at random", why: "at random 是「隨機地」的固定介系詞片語，介系詞只能用 at。" },
    { q: "The museum's collection ___ from Bronze Age tools to digital art.", opts: ["ranges", "varies to", "differs", "extends into"], ans: 0, tag: "range from A to B", why: "range from A to B 用來描述涵蓋的範圍兩端。vary 後面不接 from…to… 的範圍結構，differ 要用 differ from。" },
    { q: "She turned down the offer ___ a better one from a lab in Hsinchu.", opts: ["in favor of", "in favor to", "on favor of", "for favor of"], ans: 0, tag: "in favor of", why: "in favor of 是「選擇、支持（另一方）」。介系詞組合固定，不能換成 to 或 on。" },
    { q: "Air pollution in the valley has been getting worse, and the drought has only ___ matters.", opts: ["made", "done", "taken", "brought"], ans: 0, tag: "make matters worse", why: "make matters worse 是「使情況更糟」的固定搭配。worse 當受詞補語只跟 make 連用。" },
    { q: "The author ___ her success to the teachers who refused to give up on her.", opts: ["attributes", "contributes", "distributes", "devotes"], ans: 0, tag: "attribute A to B", why: "attribute A to B 是「把 A 歸因於 B」。contribute to 是「對…有貢獻」，devote to 是「致力於」，字形相近但意思不同。" },
    { q: "Volunteers worked through the night, ___ the flood had destroyed most of the records.", opts: ["only to find", "only finding", "only found", "only to finding"], ans: 0, tag: "only to V 結果不定詞", why: "only to + 原形動詞表示「結果卻…」這種出乎意料的結局。這是學測閱讀與翻譯常見的結構。" },
    { q: "Taking notes by hand, ___ typing them, helps most students remember more.", opts: ["as opposed to", "as opposed from", "as opposing to", "in opposed to"], ans: 0, tag: "as opposed to", why: "as opposed to 是「相對於、而非」，後面接名詞或動名詞。這個片語在對比兩種做法的文章裡很常出現。" },
    { q: "The report is thorough, ___ it is far too long for a press release.", opts: ["albeit", "despite", "nevertheless", "whereas"], ans: 0, tag: "albeit 讓步", why: "albeit 是「雖然」，後面接形容詞或子句片段。despite 是介系詞要接名詞；nevertheless 是副詞不能連接兩個子句；whereas 用於對比兩件並列的事。" },
    { q: "The final design was ___ far cry from the sketch the architect first proposed.", opts: ["a", "the", "in", "at"], ans: 0, tag: "a far cry from", why: "a far cry from 是「與…相差甚遠」的固定片語，前面要加不定冠詞 a。" },
    { q: "___ the wake of the data breach, the company overhauled its entire security system.", opts: ["In", "At", "By", "On"], ans: 0, tag: "in the wake of", why: "in the wake of 是「緊接在…之後、作為…的後果」，常用來描述事件後的連鎖反應。" },
    { q: "The mayor has come under ___ for approving the contract without a public bid.", opts: ["fire", "attack", "blame", "charge"], ans: 0, tag: "come under fire", why: "come under fire 是「受到強烈批評」的固定片語，只與 fire 搭配。" },
    { q: "Without a backup generator, the clinic was entirely ___ the mercy of the power grid.", opts: ["at", "in", "on", "under"], ans: 0, tag: "at the mercy of", why: "at the mercy of 是「任憑…擺布、毫無抵抗能力」，介系詞固定用 at。" },
    { q: "Paper maps have largely given ___ to GPS navigation, though pilots still carry one as backup.", opts: ["way", "place", "room", "ground"], ans: 0, tag: "give way to", why: "give way to 是「讓位給、被…取代」的固定片語。" },
    { q: "She rehearsed her lines twice more ___ fear of forgetting them on stage.", opts: ["for", "in", "by", "with"], ans: 0, tag: "for fear of", why: "for fear of 是「因為擔心…」，後面接名詞或動名詞，介系詞固定用 for。" },
    { q: "___ light of the new evidence, the court agreed to reopen the case.", opts: ["In", "By", "On", "At"], ans: 0, tag: "in light of", why: "in light of 是「鑑於、考量到」，常用於正式文件說明決策依據。" },
    { q: "The drought was severe ___ the extent that the reservoir dropped to ten percent of capacity.", opts: ["to", "in", "at", "by"], ans: 0, tag: "to the extent that", why: "to the extent that 是「嚴重到…的程度」，用來補充說明程度之深。" }
  ],
  grammar: [
    { q: "___ in 1908, the building has survived two major earthquakes.", opts: ["Completed", "Completing", "It completed", "To complete"], ans: 0, tag: "分詞構句被動", why: "建築是「被完成的」，所以用過去分詞 Completed 開頭的分詞構句，還原後是 Because it was completed in 1908。Completing 會變成建築去完成某事。" },
    { q: "If the typhoon ___ a day earlier, the harvest would have been saved.", opts: ["had passed", "passed", "has passed", "would pass"], ans: 0, tag: "假設語氣與過去事實相反", why: "主句是 would have been saved，表示與過去事實相反，從句要用過去完成式 had passed。這是學測翻譯與克漏字的高頻句型。" },
    { q: "Not until the data were checked twice ___ the team announce the result.", opts: ["did", "the team did", "had", "was"], ans: 0, tag: "否定副詞倒裝", why: "Not until 放句首時，主句要倒裝成「助動詞 + 主詞 + 原形動詞」，所以是 did the team announce。倒裝只發生在主句，不在 until 子句裡。" },
    { q: "The island, ___ population has halved since 1990, now has only one school.", opts: ["whose", "which", "of which the", "that its"], ans: 0, tag: "關係代名詞所有格 whose", why: "population 是島的人口，表所屬關係，非限定子句用 whose。which 後面不能直接接名詞；that 不能用在逗號後的非限定子句。" },
    { q: "She speaks Taiwanese at home and ___ at work.", opts: ["Mandarin", "speaking Mandarin", "to speak Mandarin", "Mandarin is spoken"], ans: 0, tag: "對等結構省略", why: "and 連接兩個對等成分，後半共用前面的動詞 speaks，所以只要留下受詞 Mandarin。重複動詞或改成被動都會破壞平行結構。" },
    { q: "By the time the exhibition closes next month, more than 50,000 people ___ it.", opts: ["will have visited", "will visit", "have visited", "visited"], ans: 0, tag: "未來完成式", why: "By the time + 現在式子句指未來的某個時間點，到那時累積完成的動作用未來完成式 will have visited。" },
    { q: "___ that the ferry was fully booked, the family decided to drive instead.", opts: ["Learning", "Learned", "To learn", "Having learn"], ans: 0, tag: "分詞構句（現在分詞表原因）", why: "主詞（一家人）是「得知」這件事的人，用現在分詞 Learning，等於 Because they learned that the ferry was fully booked。" },
    { q: "It was not until the final paragraph ___ the twist became clear.", opts: ["that", "when", "which", "what"], ans: 0, tag: "It is not until...that 強調句型", why: "It is/was not until…that… 是強調句型的固定結構，until 後的時間片語被強調，that 後面接完整子句。" },
    { q: "___ having read the instructions carefully, she assembled the shelf upside down.", opts: ["Not", "No", "Without", "Never"], ans: 0, tag: "分詞構句的否定（Not + V-ing）", why: "分詞構句的否定把 Not 放在分詞前面，Not having read 等於 Because she had not read the instructions carefully。" },
    { q: "He spoke of the merger ___ it were already finalized, though the contract was still being reviewed.", opts: ["as if", "so that", "even though", "in case"], ans: 0, tag: "as if 假設語氣", why: "as if + 過去式（were）表示「彷彿、好像」的假設語氣，與事實不符。so that、even though、in case 都無法接續這種語氣的用法。" }
  ],
  cloze: [
    {
      title: "為什麼休息也是在學習",
      passage: "Most students treat a study break as time taken away from learning. Recent work in memory research suggests the __1__ : the brain keeps working on what it has just read. In one study, volunteers learned a short list of word pairs and then either rested quietly or played a simple game. Those who rested __2__ about twenty percent more of the list a week later.\n\nThe researchers believe that during quiet rest the brain replays the new material, __3__ it into longer-term storage. A break spent scrolling through a phone does not seem to help, __4__ the screen keeps the brain busy with new input. What matters is not the length of the break but how empty it is. __5__ , the next time you stare out of the window after reading a difficult page, you may be studying after all.",
      gloss: "word pairs 配對字組；replay 重播；input 輸入的訊息",
      items: [
        { opts: ["opposite", "same", "question", "distance"], ans: 0, tag: "篇章銜接：對比", why: "前句說學生把休息看成「學習以外的時間」，冒號後面的研究卻說大腦仍在運作，正好相反，所以用 the opposite。" },
        { opts: ["recalled", "forgot", "copied", "repeated"], ans: 0, tag: "依上下文選語意", why: "後面 about twenty percent more of the list 是記得的量較多，所以用 recalled（回想起）。forgot 會與「more」矛盾。" },
        { opts: ["moving", "moved", "to move", "moves"], ans: 0, tag: "分詞構句表附帶狀況", why: "空格前已有完整主句，這裡要用現在分詞 moving 接續說明大腦重播的同時把材料移入長期記憶。" },
        { opts: ["since", "unless", "whether", "although"], ans: 0, tag: "從屬連接詞表原因", why: "滑手機沒幫助，原因是螢幕讓大腦忙於處理新訊息，前後是因果關係，用 since。" },
        { opts: ["In other words", "On the contrary", "For example", "In addition"], ans: 0, tag: "篇章銜接：換句話說", why: "最後一句把前面的結論換個說法講給讀者聽，不是舉例也不是轉折，用 In other words。" }
      ]
    },
    {
      title: "一座沒有紅綠燈的路口",
      passage: "In 2003, a small Dutch town removed the traffic lights, road markings, and most of the signs from its busiest intersection. Engineers expected chaos. __1__ , accidents fell. Drivers who could no longer rely on a green light had to slow down, make eye contact, and work out who should go first.\n\nThe idea, known as shared space, rests on a simple claim: the safer a road is made to feel, the __2__ drivers behave. Remove the signals and the uncertainty itself becomes a kind of brake. Several European towns have since __3__ the design, though it has not worked everywhere. Shared space asks a great deal of people on foot, and those who cannot easily make eye contact — blind pedestrians in particular — have objected that the design leaves them __4__ . Later projects have tried to answer that objection by keeping a protected path at the edge of the square __5__ removing the signals in the middle.",
      gloss: "intersection 路口；shared space 共享空間；pedestrian 行人",
      items: [
        { opts: ["Instead", "Therefore", "Besides", "Meanwhile"], ans: 0, tag: "篇章銜接：與預期相反", why: "工程師原本預期混亂，結果事故反而減少，用 Instead 標出與預期相反的結果。Therefore 會變成混亂導致事故減少。" },
        { opts: ["more carelessly", "most careless", "carelessly more", "as careless"], ans: 0, tag: "the + 比較級, the + 比較級", why: "the safer…, the more carelessly… 是「越…就越…」的句型，後半要用比較級副詞修飾 behave。" },
        { opts: ["adopted", "adapted", "adjusted", "admitted"], ans: 0, tag: "易混淆字 adopt / adapt", why: "此處指其他城鎮「採用」這套設計，用 adopt。adapt 是為配合情況而「調整」，兩字只差一個字母但意思不同。" },
        { opts: ["at risk", "at ease", "in charge", "on guard"], ans: 0, tag: "依上下文選片語", why: "看不見的行人無法用眼神溝通，所以抗議這種設計讓他們處於危險，用 at risk。at ease 是自在，語意相反。" },
        { opts: ["while", "because", "so that", "as if"], ans: 0, tag: "while 表對比", why: "後期方案一方面保留邊緣的安全通道，一方面仍拿掉中央號誌，兩件事同時並存且對比，用 while。" }
      ]
    },
    {
      title: "一句被誤譯了一百年的話",
      passage: "For over a century, a particular line attributed to a nineteenth-century scientist was quoted in textbooks around the world as proof of her confidence. __1__ out, decades later, that the original letter said something closer to the opposite — a private admission of doubt that an early translator had softened into a boast.\n\nThe mistake began with a single word. The translator, __2__ for a chance to publish the first English version of the letters, rendered a hedging phrase as a flat assertion. __3__ unusual about the error was that nobody checked it against the original for nearly eighty years.\n\nOnly when scholars eventually compared the two texts side by side __4__ dozens of smaller shifts in tone, each tilting the letters toward more certainty than the writer had claimed. No single change was dramatic; together they rewrote a doubtful scientist into a fearless one.\n\nHistorians now describe the case as a reminder that translation is itself a kind of editing, __5__ or not the translator means it to be.",
      gloss: "hedging phrase 保留語氣的措辭；boast 自誇之詞；assertion 斷言",
      items: [
        { opts: ["It turned", "It turns", "It was turned", "Turning it"], ans: 0, tag: "It turned out that 片語", why: "it turned out that 是「結果發現、原來是」的固定片語，此處描述過去已發生、後來才被發現的事，用過去式 turned。" },
        { opts: ["hoping", "hoped", "to hope", "having hope"], ans: 0, tag: "分詞構句（現在分詞修飾人，表附帶狀況）", why: "翻譯者是「希望」能有機會出版的人，用現在分詞 hoping 修飾，說明附帶的心境狀態，等於 who was hoping for a chance…" },
        { opts: ["What was", "That was", "It was", "Which was"], ans: 0, tag: "what 名詞子句作主詞", why: "空格起的子句 What was unusual about the error 整個當主詞，之後再接 was that…，要用含先行詞的 what。" },
        { opts: ["did they find", "they found", "had they found", "they did find"], ans: 0, tag: "Only when 倒裝", why: "Only when 放句首時，主句要倒裝為「助動詞 + 主詞 + 原形動詞」，故為 did they find。" },
        { opts: ["whether", "if", "that", "so"], ans: 0, tag: "whether or not", why: "whether or not 是固定搭配，表示「不管是否」。if 在這種插入句型中不與 or not 直接連用。" }
      ]
    }
  ],
  wordbank: [
    {
      title: "一份被自己推翻的科展數據",
      passage: "A third-year student in Hsinchu spent eight months on a science fair project about how fast rainwater drains from three kinds of playground surface. Her first set of results was clean, striking, and almost certainly wrong.\n\nThe measurements had been taken after whatever rain happened to fall, which meant each surface was tested under different conditions. Nothing about this was __1__; she simply had not thought it through. Her teacher pointed out that the __2__ between the three figures was too narrow to survive that much variation, and that any careful reader would be right to __3__ them with caution.\n\nSo she built a frame that released a fixed volume of water at a fixed rate, and began again. The second set of data took four months to __4__. It was far less dramatic than the first, and two of the three surfaces now behaved almost identically.\n\nHere was the moment that decided the project. It would have been __5__ to keep the earlier numbers, which told a much better story, and to __6__ the new ones as a failed attempt. Several classmates advised exactly that. Instead she reported both sets side by side and explained what the original method had caused her to __7__.\n\nThe judges placed the project second. In their written comments they noted that a willingness to name one's own __8__ is rarer at this level than a clean result, and that her two sets of data were in fact __9__ with each other once the difference in conditions had been taken into account.\n\nShe has since been invited to present the work to younger students. The part she insists on keeping is not the finished graph but the first set of numbers — the ones she could never __10__.",
      gloss: "science fair 科展；drain 排水；striking 搶眼的；variation 變異；dramatic 戲劇性的；take into account 納入考量",
      pool: ["accumulate", "consistent", "deliberate", "discard", "flaw", "interpret", "margin", "overlook", "tempting", "verify"],
      items: [
        { ans: 2, tag: "文意選填：上下文邏輯", why: "Nothing about this was deliberate 是「這一切並非刻意為之」，後半句 she simply had not thought it through 正是在說她不是造假，只是沒想清楚。tempting 與 consistent 雖同為形容詞，但放這裡語意都不通。" },
        { ans: 6, tag: "文意選填：搭配詞", why: "the margin between the three figures 是「三組數字之間的差距」，後面 too narrow 只能形容差距。flaw 也是名詞，但「瑕疵」不會用 narrow 來形容。" },
        { ans: 5, tag: "文意選填：上下文邏輯", why: "interpret them with caution 是「謹慎解讀這些數據」。would be right to 後面接原形動詞；verify 是查證、discard 是丟棄，都不是讀者面對數據時該做的第一件事。" },
        { ans: 0, tag: "文意選填：搭配詞", why: "took four months to accumulate 是「花了四個月才累積出來」。這格在講第二批資料的蒐集過程，verify（查證）要等資料齊了才做。" },
        { ans: 8, tag: "文意選填：詞性判斷（形容詞）", why: "It would have been tempting to keep... 是「當初要保留舊數據是很誘人的」，用與過去事實相反的假設語氣，呼應下一句同學真的這樣勸她。" },
        { ans: 3, tag: "文意選填：上下文邏輯", why: "and to 後面接原形動詞，discard the new ones as a failed attempt 是「把新數據當成失敗之作丟掉」，與前半句 keep the earlier numbers 形成對照。" },
        { ans: 7, tag: "文意選填：搭配詞", why: "caused her to 後面接原形動詞。overlook 是「忽略、看漏」，指原本的測法讓她漏掉了什麼。這是全篇的核心：她把第一批資料的盲點一起寫進報告。" },
        { ans: 4, tag: "文意選填：詞性判斷（名詞）", why: "name one's own flaw 是「指出自己的缺失」。評審稱讚的正是她肯承認第一批資料有問題；margin 已在第 2 格用掉，語意也不合。" },
        { ans: 1, tag: "文意選填：上下文邏輯", why: "be consistent with each other 是「彼此一致」。評審的意思是：把條件差異考慮進去之後，兩批資料其實並不矛盾。deliberate 已在第 1 格用掉。" },
        { ans: 9, tag: "文意選填：上下文邏輯", why: "the ones she could never verify 是「那組她始終無法查證的數字」。她堅持把這批有問題的資料一起展示，收束全文。discard 已在第 6 格用掉。" }
      ]
    }
  ],
  structure: [
    {
      title: "為什麼有些語言沒有數字",
      passage: "The Pirahã people of the Amazon have no words for exact numbers. __1__ Instead, their language has terms that mean roughly \"a small amount\" and \"a larger amount.\"\n\nThis is not a sign of limited thinking. __2__ When researchers asked Pirahã speakers to match a line of six batteries with six of their own, the speakers did well with small sets and less well with larger ones.\n\n__3__ Their conclusion was that exact counting is a cultural tool, not an automatic feature of the human mind. A society that has no need to count beyond a few objects may simply never invent the words. __4__\n\nThe finding matters beyond the Amazon. __5__ If counting depends on language, then teaching number words may do more than label what children already understand.",
      gloss: "Pirahã 皮拉罕（亞馬遜原住民族）；batteries 電池；cultural tool 文化工具",
      items: [
        { q: "空格 1", opts: ["There is no word for \"one,\" and none for \"two\" either.", "They refuse to learn numbers from outsiders.", "Their children attend school in the nearest city.", "Most of them can count to one hundred in Portuguese."], ans: 0, tag: "篇章結構：承接首句", why: "首句說沒有表示精確數目的字，空格後用 Instead 轉到替代說法，中間要補的是把「沒有數字」講得更具體的句子。" },
        { q: "空格 2", opts: ["Researchers have tested how well the speakers handle quantity.", "The language has no written form at all.", "Numbers are considered impolite in their culture.", "Their counting system was lost about a century ago."], ans: 0, tag: "篇章結構：引出實驗", why: "空格後直接描述研究者請他們配對電池，所以這一格要先交代「研究者做了測驗」。" },
        { q: "空格 3", opts: ["The pattern held even when the speakers were allowed to take their time.", "The batteries were later returned to the laboratory.", "Portuguese numbers were taught to them first.", "Few linguists have ever visited the Amazon."], ans: 0, tag: "篇章結構：補強實驗結果", why: "前段說大數目表現較差，後句談結論。中間要一句強化這個結果不是因為時間不夠，才能支撐「計數是文化工具」的推論。" },
        { q: "空格 4", opts: ["What is missing is the need, not the ability.", "The words were borrowed from a neighboring language.", "Their language is now taught in universities.", "Counting is forbidden during the rainy season."], ans: 0, tag: "篇章結構：段落收束", why: "本段說沒有需要就不會發明數字詞，這一格要收束成「缺的是需求不是能力」，才接得上下一段「若計數靠語言」。" },
        { q: "空格 5", opts: ["It raises a question about how children anywhere learn to count.", "It proves that all languages develop in the same order.", "It shows that the Amazon is hard to reach.", "It explains why batteries are useful in experiments."], ans: 0, tag: "篇章結構：轉向更大意涵", why: "段首說這個發現的意義超出亞馬遜，後句談教數字詞的作用，中間要把話題轉到「各地孩子如何學會計數」。" }
      ]
    },
    {
      title: "為什麼棉花糖實驗被重新檢驗",
      passage: "In the late 1960s, a psychologist left young children alone in a room with one marshmallow, promising two if they could wait fifteen minutes without eating it. __1__\n\nFollow-up studies years later reported that the children who waited longer tended to have better outcomes as teenagers, from test scores to weight management. __2__\n\nA larger replication, conducted decades later with a far more diverse group of children, found a much weaker link between waiting time and later success. __3__\n\nThe key difference, researchers argued, was that the original study had included very few children from low-income families. __4__ Once family income was taken into account statistically, the power of the marshmallow test to predict a child's future nearly disappeared.\n\nNone of this means willpower is irrelevant. __5__ It means that a single fifteen-minute test, taken alone, measures far less about a child's future than the famous experiment once suggested.",
      gloss: "replication 重複驗證（研究）；self-control 自制力；take into account 納入考量",
      items: [
        { q: "空格 1", opts: ["The test became one of the most famous experiments in modern psychology.", "The marshmallow was later replaced with a cookie in some versions.", "Few of the children in the room were older than five.", "The experiment was filmed and shown on television the same year."], ans: 0, tag: "篇章結構：引出主旨", why: "首句描述實驗設計，這一格要點出它後來變成心理學史上最知名的實驗之一，才能接到下一段的後續研究。" },
        { q: "空格 2", opts: ["Waiting, the early reports suggested, was a sign of self-control that would serve a child well for years.", "Waiting, the early reports suggested, had no connection to anything measured later.", "The children who waited were given a third marshmallow as a bonus.", "Researchers lost contact with most of the children within a year."], ans: 0, tag: "篇章結構：補強早期結論", why: "前句說等待較久的孩子日後表現較好，這一格要具體說明早期報告如何解讀這個現象——等待代表自制力。" },
        { q: "空格 3", opts: ["The children who waited and the children who did not ended up doing about equally well.", "No child in the new study was willing to wait at all.", "The new study used a smaller and less diverse group of children.", "Researchers were unable to locate any of the original participants."], ans: 0, tag: "篇章結構：呈現對比結果", why: "前句說大型複製研究發現等待時間與後續成就的關聯變弱，這一格要具體描述新結果，才能接到下一段對差異原因的解釋。" },
        { q: "空格 4", opts: ["Children from families with less money have less reason to trust that a promised second marshmallow will actually appear.", "Children from low-income families dislike marshmallows more than other children.", "Children from low-income families were tested in a noisier room.", "Researchers simply ran out of money to study more children."], ans: 0, tag: "篇章結構：解釋關鍵差異", why: "前句指出原始研究納入的低收入家庭兒童很少，這一格要解釋家庭經濟狀況為什麼會影響孩子等待的意願。" },
        { q: "空格 5", opts: ["It means that willpower is only part of a larger picture that includes trust, environment, and circumstance.", "It means that the original researcher made up the results entirely.", "It means that no child under ten can be tested reliably.", "It means that marshmallows should no longer be used in psychology studies."], ans: 0, tag: "篇章結構：收束回應", why: "段首說這不代表自制力不重要，末句說單一測驗無法預測孩子的未來，中間這一格要說明自制力只是更大圖像的一部分，前後才連貫。" }
      ]
    }
  ],
  reading: [
    {
      title: "圖表：臺灣高中生每日螢幕時間",
      passage: "Average Daily Screen Time Outside School, by Grade\n(Survey of 2,400 senior high students, 2025)\n\nGrade 10 — 3.1 hours\nGrade 11 — 3.6 hours\nGrade 12 — 2.4 hours\n\nWhat the time is spent on (all grades combined)\nShort videos — 38%\nMessaging friends — 24%\nGaming — 19%\nSchoolwork and reference — 12%\nOther — 7%\n\nTwo student comments:\n\"In my first two years I watched videos until one in the morning. Once the exam got close, I handed my phone to my mother every night. I sleep more now, but I still reach for it when I am stuck on a problem.\" — a Grade 12 student\n\n\"Everyone says Grade 12 students use their phones less. We just use them differently. Half of my screen time is a group chat where we send each other practice questions.\" — a Grade 12 student",
      gloss: "screen time 螢幕使用時間；reference 查資料",
      items: [
        { q: "What does the table show about Grade 12 students?", opts: ["They spend the least screen time of the three grades.", "They spend more time on screens than Grade 11 students.", "Their screen time is about the same as Grade 10 students'.", "They spend most of their screen time on schoolwork."], ans: 0, tag: "讀圖表：比較數值", why: "高三 2.4 小時低於高一 3.1 與高二 3.6，是三個年級中最少的。學校作業只佔全體的 12%，不是高三的多數。" },
        { q: "What do the two comments have in common?", opts: ["Both describe a change in how, not only how much, the phone is used.", "Both say their parents keep their phones at night.", "Both regret the time they spent on short videos.", "Both argue that screen time should not be measured."], ans: 0, tag: "歸納兩段共同點", why: "第一位說現在睡得多了但卡關時仍會拿手機，第二位說高三是「用法不同」。兩人都指向使用方式的改變。只有第一位提到手機交給母親。" },
        { q: "Which statement is best supported by the second comment?", opts: ["Screen time figures alone can hide what students are doing.", "Group chats take up most of Grade 12 students' day.", "Grade 12 students send fewer messages than Grade 11 students.", "Practice questions are more useful than short videos."], ans: 0, tag: "由文本推論", why: "第二位學生主張數字相同但用途不同，重點是數據掩蓋了實際行為。他只說自己一半的螢幕時間是讀書群組，沒有推論到全體或整天。" },
        { q: "What can be inferred about the survey?", opts: ["It measured time spent outside school hours.", "It asked students to report their bedtime.", "It was answered only by Grade 12 students.", "It counted schoolwork as the largest category."], ans: 0, tag: "從標題讀出調查範圍", why: "標題寫 Outside School，所以測的是校外時間。就寢時間只出現在學生留言，不是調查項目；受訪者涵蓋三個年級。" }
      ]
    },
    {
      title: "一封爭取經費的信",
      passage: "To: The Student Affairs Office\nFrom: The Reading Garden Club\nSubject: Request for a shelf, not a room\n\nDear Ms. Lin,\n\nLast March our club asked for a dedicated reading room and was turned down because no space was free. We are writing with a smaller request.\n\nOver the past year we have run a book exchange from two cardboard boxes outside the library. Students leave a book and take a book; nobody keeps a record. We expected the boxes to empty within a month. In fact, the number of books has grown from 40 to roughly 260, and three teachers now use the boxes to pass on reference books.\n\nThe boxes are failing, not the idea. They collapse when it rains, and twice this term we have thrown away books damaged by water. We are asking for one wooden shelf with a roof, to be placed in the covered walkway. We have a quotation of NT$4,800 from a carpenter whose child studies here, and our club can raise half of that amount at the spring fair.\n\nWe are not asking for staff time. Club members will sort the shelf every Friday, as we already do with the boxes.\n\nSincerely,\nChen Yu-hsuan, on behalf of the Reading Garden Club",
      gloss: "dedicated 專用的；quotation 報價；walkway 走廊；on behalf of 代表",
      items: [
        { q: "Why does the club mention last March?", opts: ["To show that this request is deliberately smaller than the earlier one.", "To complain that the office treated the club unfairly.", "To prove that the reading room is still empty.", "To explain why the boxes were placed outside the library."], ans: 0, tag: "理解寫作目的", why: "信件提到去年三月被拒，緊接著說 We are writing with a smaller request，用意是對比兩次請求的規模。信中沒有指責處理不公。" },
        { q: "What does the writer mean by \"The boxes are failing, not the idea\"?", opts: ["The exchange works well, but the containers cannot survive the weather.", "Students have stopped returning the books they borrow.", "The club has run out of space for new books.", "Teachers should not be allowed to use the boxes."], ans: 0, tag: "理解句意", why: "下一句說紙箱遇雨就垮、書被泡壞，而書的數量從 40 本成長到約 260 本，證明構想可行、容器不行。" },
        { q: "How much is the club asking the school to pay?", opts: ["About NT$2,400.", "NT$4,800.", "Nothing at all.", "The cost of the damaged books."], ans: 0, tag: "數字推算", why: "報價 4,800 元，社團自籌一半，所以向學校要的是另外一半、約 2,400 元。選 4,800 的人漏看了 raise half of that amount。" },
        { q: "Which is NOT offered by the club in the letter?", opts: ["A record of who borrows each book.", "Weekly sorting by club members.", "Half of the cost of the shelf.", "A quotation from a carpenter."], ans: 0, tag: "找出未提供的項目", why: "信中明說 nobody keeps a record，借閱紀錄正是他們沒有提供的。每週整理、自籌一半經費與報價單都寫在信裡。" }
      ]
    },
    {
      title: "一封交換甄選結果通知",
      passage: "Subject: Spring Exchange Program — Results and Next Steps\n\nDear Applicants,\n\nThank you for applying to this year's spring exchange program. Of the 38 students who applied, 12 have been offered a placement, 9 have been placed on a waiting list, and the remaining applicants were not selected this round.\n\nThe selection committee weighed three factors roughly equally: academic standing, the personal statement, and the interview. A strong score in one area could not, on its own, secure a placement; several applicants with the highest grades in their class were not offered a spot, usually because their statements did not address why they wanted that specific host school.\n\nApplicants on the waiting list will be contacted if a placement becomes available, which has happened in each of the past three years, typically in the six weeks before departure. Waiting-list applicants do not need to reapply or submit new materials.\n\nApplicants who were not selected this round, and who remain in senior high next year, are welcome to apply again for next year's program. Feedback on interviews is available on request, though not on written statements, which are not scored individually.\n\nCongratulations to those offered a placement, and thank you to everyone who applied.\n\n— Exchange Program Office",
      gloss: "placement 名額、安排；waiting list 候補名單；personal statement 自傳",
      items: [
        { q: "Why were some top-ranked students not offered a placement?", opts: ["Their personal statements did not explain their choice of host school.", "Their grades were too high for the program.", "They failed the interview entirely.", "They applied after the deadline."], ans: 0, tag: "理解未獲選原因", why: "文中說入選取決於三項因素都要兼顧，部分高分學生落選通常是因為自傳沒有說明為什麼想去那所特定學校。" },
        { q: "What does the letter say about the waiting list?", opts: ["Students on it have been placed in each of the past three years.", "Students on it must submit new materials.", "Students on it will not be contacted again.", "Students on it are ranked below those who were rejected."], ans: 0, tag: "找細節", why: "文中明說候補名單在過去三年都有人遞補成功，且不需要重新申請或補交資料。" },
        { q: "What kind of feedback can an unselected applicant request?", opts: ["Feedback on the interview, but not on the written statement.", "Feedback on both the interview and the statement.", "Feedback only on academic standing.", "No feedback is available to unselected applicants."], ans: 0, tag: "找細節", why: "文中說面試回饋可應要求提供，但自傳沒有個別評分，所以沒有自傳回饋。" },
        { q: "What can be inferred about how the committee made its decision?", opts: ["No single strong factor could guarantee a placement by itself.", "Interview performance mattered more than the other two factors.", "Academic standing was the only factor that counted.", "Personal statements were weighed more heavily than interviews."], ans: 0, tag: "由文本推論", why: "文中說三項因素大致同等重要，且舉例說明高分不保證入選，可推論沒有任何單一因素能單獨決定結果。" }
      ]
    }
  ]
};
