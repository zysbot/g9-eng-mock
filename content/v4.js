// 第四冊（八下）比較級與最高級、as...as、連綴動詞、感官動詞、使役動詞、情態副詞、反身代名詞、不定代名詞、if 條件句、not only...but also
module.exports = {
  vol: 4,
  label: "第四冊（八下）",
  focus: "比較級與最高級、連綴動詞、感官與使役動詞、反身代名詞、if 條件句",
  phrase: [
    { practiceKind: "grammar", q: "This bag is not as ___ as that one. I'll take the cheaper one.", opts: ["expensive", "more expensive", "most expensive", "expensiver"], ans: 0, tag: "as...as", why: "as...as 中間一定放原級形容詞。not as expensive as 就是「沒有…那麼貴」。" },
    { practiceKind: "grammar", q: "Of all the dishes on the table, the fish soup smells ___.", opts: ["the best","more good","goodest","well"], ans: 0, tag: "最高級", why: "Of all the dishes 表明要在所有菜裡選出聞起來最香的一道。smell 在這裡描述湯聞起來的樣子，good 的最高級是 the best。" },
    { practiceKind: "grammar", q: "My father ___ in the park than I do. He takes only ten minutes to finish two rounds.", opts: ["runs faster","runs fastest","runs fast","runs more fast"], ans: 0, tag: "副詞比較級", why: "than I do 表示兩人比較跑步速度。fast 的比較級直接加 er。" },
    { practiceKind: "grammar", q: "The movie made me ___ . I couldn't stop my tears.", opts: ["cry", "to cry", "crying", "cried"], ans: 0, tag: "使役動詞 make", why: "主動句 made me cry 表示電影讓我哭。make + 人 + 原形動詞。若改成被動，會寫 I was made to cry。" },
    { practiceKind: "grammar", q: "I heard someone ___ my name, so I turned around.", opts: ["call", "to call", "called", "calls"], ans: 0, tag: "感官動詞", why: "hear + 人 + 原形動詞可用來描述聽到一個動作發生。這裡是聽到有人叫自己的名字，所以用 call。to call 和帶時態的 called、calls 都不合這個句型。" },
    { practiceKind: "grammar", q: "Help ___ to some fruit. There's plenty.", opts: ["yourself", "you", "yours", "myself"], ans: 0, tag: "反身代名詞", why: "Help yourself (to) 是請人自己取用的固定說法。對方是 you，反身代名詞用 yourself。" },
    { practiceKind: "grammar", q: "I need two baskets. One is for apples and the ___ is for oranges.", opts: ["other","another","others","else"], ans: 0, tag: "one … the other", why: "明確的兩個籃子中，先提一個，再用 the other 指另一個。" },
    { practiceKind: "grammar", q: "If it ___ tomorrow, we will put off the game.", opts: ["rains","will rain","rained","raining"], ans: 0, tag: "if 條件句", why: "if 條件句講未來，if 子句用現在簡單式，主句才用 will。這是最常考的時態陷阱。" },
    { practiceKind: "grammar", q: "Please speak more ___. I can’t follow you.", opts: ["slowly","slowness","slowed","slowly enough of"], ans: 0, tag: "副詞比較級", why: "more slowly 表示「更慢地」，修飾 speak。" },
    { q: "A cold wind came through the open door, so Bo ___ his coat before going out.", opts: ["put on","took off","put away","sold"], ans: 0, tag: "put on", why: "冷風從門口吹進來，Bo 出門前會穿上外套，用 put on。took off 是脫下，put away 是收起來，sold 是賣掉。" },
    { practiceKind: "grammar", q: "My little sister made this card by ___.", opts: ["herself","hers","her","she"], ans: 0, tag: "反身代名詞", why: "by herself 在這句表示「自己完成」。用她的反身代名詞 herself，前面是 by。" },
    { q: "The baby fell ___ while his mother was singing.", opts: ["asleep", "sleep", "sleepy", "sleeping"], ans: 0, tag: "fall asleep", why: "fall asleep 是「睡著」，asleep 是形容詞。fall 在這裡是連綴動詞，所以不能接動詞 sleep。" },
    { practiceKind: "grammar", q: "Running every day keeps me ___ .", opts: ["healthy", "health", "healthily", "to health"], ans: 0, tag: "keep + 形容詞", why: "keep someone + 形容詞 表示「使某人保持某狀態」，要用形容詞 healthy。health 是名詞。" },
    { practiceKind: "grammar", q: "Tim practiced every day before the race. Of the three brothers, he worked the ___.", opts: ["hardest","harder","hard","more hard"], ans: 0, tag: "副詞最高級", why: "the 加上 hard 的最高級 hardest，表示三人中練得最努力。" },
    { practiceKind: "grammar", q: "Our room was cold. Dad wanted to keep it ___, so he closed the window.", opts: ["warm","warmly","warmth","warming"], ans: 0, tag: "keep + 受詞 + 形容詞", why: "keep it warm 是讓房間保持溫暖。warm 在這裡描述 it 的狀態。" },
    { q: "My grandfather is ___ able to climb stairs easily.", opts: ["no longer", "no more", "not longer", "any more"], ans: 0, tag: "no longer", why: "no longer 表示「不再」。這裡放在 is 後面。也可以寫 My grandfather isn’t able to climb stairs easily anymore." },
    { q: "This phone case is ___ to mine, but the color is different.", opts: ["similar", "same", "alike", "like"], ans: 0, tag: "be similar to", why: "be similar to 是「和…相似」的固定用法。same 要說 the same as；alike 不接 to，常放句尾如 They are alike；like 本身是介系詞，不能再加 to。" },
    { q: "This new desk costs $1,000. I have only $800. I need ___ $200 more.", opts: ["at least","no more of","in least","by most"], ans: 0, tag: "at least", why: "還差 200 元才付得出桌子的價格。at least 就是至少，200 元是下限。" },
    { q: "The cup slipped out of Bo’s hand. “It was an accident. I didn’t do it ___,” he said.", opts: ["on purpose","at first","for a living","from then on"], ans: 0, tag: "on purpose", why: "杯子從手裡滑落，是意外，所以說他並非故意。at first 說的是先後，無法表達有沒有故意。" }
  ],
  grammar: [
    { q: "My new phone is ___ than my old one.", opts: ["lighter", "light", "lightest", "more light"], ans: 0, tag: "比較級", why: "有 than 就要用比較級。light 是單音節字，直接加 -er 變 lighter，不加 more。" },
    { q: "This is ___ restaurant in our town.", opts: ["the most popular", "more popular", "popular", "most popularer"], ans: 0, tag: "最高級", why: "in our town 表示範圍，用最高級；popular 是三音節字，要用 the most popular。" },
    { q: "Your idea sounds ___ . Let's try it.", opts: ["great","greatly","to be great","greatness"], ans: 0, tag: "連綴動詞", why: "sound / look / taste / smell / feel 是連綴動詞，後面接形容詞，不接副詞。" },
    { q: "The teacher had us ___ the classroom after the party.", opts: ["clean","to clean","cleans","cleaned"], ans: 0, tag: "使役動詞 have", why: "have someone + 原形動詞 表示「要某人做某事」。記 make / let / have 都接原形。to clean、cleans、cleaned 都不符合 have 使役後接原形的規則。" },
    { q: "I saw him ___ into the convenience store a minute ago.", opts: ["go", "to go", "went", "goes"], ans: 0, tag: "感官動詞", why: "see someone + 原形動詞，表示看到整個動作發生。going 也可以，但 to go 和過去式都不行。" },
    { q: "Nina was alone in the kitchen when she hurt ___ while cutting onions.", opts: ["herself", "her", "hers", "she"], ans: 0, tag: "反身代名詞", why: "Nina 一個人在廚房，切洋蔥時傷到自己。同一個人既是動作的主詞，也是受詞，這裡用反身代名詞 herself。her 在這裡會指另一個人。" },
    { q: "___ of the students in my class likes the new seat plan.", opts: ["None", "No one of", "Any", "Both"], ans: 0, tag: "不定代名詞", why: "none of + 複數名詞 表示「沒有一個」，動詞可用單數 likes。no one 不能接 of。" },
    { q: "If you ___ now, you will catch the last train.", opts: ["leave", "will leave", "left", "leaving"], ans: 0, tag: "if 條件句", why: "if 子句用現在式 leave，主句用 will。兩邊都放 will 是最常見的錯誤。" },
    { q: "I solved problem A in one minute. Problem B took me ten minutes, and I still needed help. For me, problem B was ___.", opts: ["more difficult than problem A","easier than problem A","just as easy as problem A","the only one I could solve alone"], ans: 0, tag: "比較級與語意", why: "兩題都由同一個人作答。A 一分鐘就解決，B 用了十分鐘還要人幫，因此 B 較難。選項若說他能獨立解出 B，就和 still needed help 衝突。" },
    { q: "If she ___ hard, she will pass the exam.", opts: ["studies", "study", "studied", "will study"], ans: 0, tag: "if 條件句", why: "if 子句用現在式，主詞 she 是第三人稱單數，動詞加 s → studies。" },
    { q: "The coffee smells ___ , but it tastes bitter.", opts: ["good", "well", "nicely", "badly"], ans: 0, tag: "連綴動詞", why: "smell 是連綴動詞，後面要接形容詞 good，不能接副詞 well。" },
    { q: "Let the children ___ in the yard for a while.", opts: ["play", "to play", "playing", "played"], ans: 0, tag: "使役動詞 let", why: "let someone + 原形動詞，表示「讓某人做某事」。to play、playing、played 都不能接在 let someone 後面。" },
    { q: "This pen does not write well. Do you have a better ___ ?", opts: ["one", "it", "them", "ones"], ans: 0, tag: "one / it", why: "指「同類的另一支筆」用 one；it 專指前面提到的那一支，會變成要同一支筆。a better 後面接單數，所以不是 ones。" },
    { q: "I do not like these shoes. Can I try the black ___ ?", opts: ["ones", "one", "it", "them"], ans: 0, tag: "one / ones", why: "shoes 是複數，同類的另一雙用 ones。one 是單數；it 和 them 不能接在 the black 後面當名詞。" },
    { q: "___ it was raining hard, the game went on.", opts: ["Although", "Because", "If", "So"], ans: 0, tag: "副詞子句 although", why: "下大雨卻還是繼續比賽，前後語意相反，用 Although。選 Because 會變成因為下大雨所以比賽照常，邏輯不通。" },
  ],
  cloze: [
    {
      title: "兩家飲料店",
      passage: "There are two drink stores near my school. The one on the left is __1__ than the other, but its bubble tea tastes __2__ . Most students go there after class. The other store is cheaper, and it never makes you __3__ more than five minutes. Last week I tried both. If you ask me which one is better, I will say the busy one. __4__ the line is long, good drinks are worth the wait.",
      items: [
        { opts: ["smaller", "small", "smallest", "more small"], ans: 0, tag: "比較級", why: "有 than 用比較級；small 是單音節，加 -er 變 smaller。" },
        { opts: ["better","well","goodness","more good"], ans: 0, tag: "連綴動詞 + 比較級", why: "taste 是連綴動詞接形容詞，而此處有隱含的比較（跟另一家比），用 good 的比較級 better。" },
        { opts: ["wait", "to wait", "waiting", "waited"], ans: 0, tag: "使役動詞 make", why: "make you + 原形動詞 wait。make 後面不接 to V。" },
        { opts: ["even if", "so", "because", "but"], ans: 0, tag: "連接詞", why: "空格引導的子句後面還有一個完整主句，所以不能填 but 或 so，它們不能這樣把兩個句子接在一起。排隊久是缺點，不是飲料值得等的理由，because 說不通。even if 表「即使」，接得上他仍選這家的結論。" }
      ]
    },
    {
      title: "地震那天",
      passage: "Last April, I was doing my homework when I felt the ground __1__ . At first I thought a truck was passing by. Then the lamp on my desk began to move, and I knew it was an earthquake. My mother shouted, \"Get under the table!\" I covered my head with __2__ hands and stayed there. The shaking stopped in twenty seconds, but it felt __3__ than any twenty seconds in my life. If you ever feel the ground move, don't run outside. Protect __4__ first, and wait.",
      items: [
        { opts: ["shaking", "to shake", "shook", "shakes"], ans: 0, tag: "感官動詞", why: "feel + 受詞 + V-ing 表示「感覺到某事正在發生」。原形 shake 也通，但 to shake 和過去式一定錯。" },
        { opts: ["both", "all", "either", "every"], ans: 0, tag: "不定代名詞", why: "手是兩隻，用 both hands。all 用在三者以上，either 是兩者中任一個（單數）。" },
        { opts: ["longer", "long", "longest", "more long"], ans: 0, tag: "比較級", why: "有 than 用比較級 longer。long 是單音節字，不加 more。" },
        { opts: ["yourself", "you", "yours", "myself"], ans: 0, tag: "反身代名詞", why: "這句是對讀者說的祈使句，主詞是省略的 you，所以受詞用 yourself。" }
      ]
    },
    {
      title: "園遊會自帶杯",
      passage: "Our class sells drinks at the school fair. We have two kinds of cups: new paper cups and clean cups from home. Students can use __1__ for water. But each paper cup costs money. If we __2__ to use so many new cups, the drinks will cost more.\n\nThis year, we want to spend __3__ money on cups than last year. So we put a sign at our table: “Bring a cup from home, please.” We sell one hundred drinks that day. At the end of the day, the bag for used paper cups is almost empty. __4__.",
      items: [
        { opts: ["both kinds","only paper cups","only big cups","neither kind"], ans: 0, tag: "連結前文", why: "攤位準備兩種杯子，下一句才指出紙杯成本。沒有只限其中一種或限定尺寸。" },
        { opts: ["continue","will continue","continued","continuing"], ans: 0, tag: "未來條件", why: "主句說未來可能漲價。if 子句用現在式 continue 提出條件。" },
        { opts: ["less","least","little","the most"], ans: 0, tag: "比較級", why: "than last year 表示比較，標示請自帶杯子是為了少花錢。比較不可數金額用 less。" },
        { opts: ["Many people probably brought their own cups","The stand did not sell many drinks that day","Almost every buyer used a new paper cup","The sign asked students to buy extra cups"], ans: 0, tag: "結果與證據", why: "賣了一百杯，使用過的紙杯卻很少。對照自帶杯的告示，最合理的推論是許多人自備杯子。probably 保留這是推論。did not sell many drinks 和賣出一百杯矛盾；Almost every buyer used a new paper cup 不符紙杯袋幾乎是空的；buy extra cups 不符告示請人自帶杯。" }
      ]
    },
    {
      title: "選社團",
      passage: "Our school has two new clubs this year: the Robot Club and the Baking Club. The Robot Club meets twice a week, and it is __1__ popular than the Baking Club among boys. If you __2__ good with your hands, the Baking Club might suit you better. My friend Amy joined both at first, but she __3__ it hard to do everything, so she chose baking in the end. \"If I __4__ more free time next semester, I will join the Robot Club too,\" she told me, \"but one club is enough for now.\"",
      items: [
        { opts: ["more", "most", "as", "so"], ans: 0, tag: "比較級", why: "後面有 than，用比較級；popular 是多音節字，比較級要加 more。most 是最高級，不和 than 連用；as、so 後面也不能接 than。" },
        { opts: ["are","is","be","will be"], ans: 0, tag: "if 條件句", why: "if 子句描述現在的事實，用現在式；主詞 you 用 are。is 不搭配 you；be 是原形，不能直接當動詞；if 條件句講未來也用現在式，不用 will be。" },
        { opts: ["found", "finds", "was found", "finding"], ans: 0, tag: "過去式不規則", why: "整段在講過去的事，find 的過去式是不規則變化 found。" },
        { opts: ["have", "has", "had", "having"], ans: 0, tag: "if 條件句", why: "if 子句用現在式，主詞 I 用原形 have；主句 will join 才用未來式 will。" }
      ]
    }
  ],
  reading: [
    {
      title: "三款外套比較",
      passage: "Winter Sale — Three Coats\n\nA. Snow Light — $1,200. Weight: 400 g. Warm enough for Taipei winter. Not for rain.\nB. City Walker — $1,800. Weight: 650 g. Waterproof. Two big pockets.\nC. Mountain Pro — $3,500. Weight: 900 g. Waterproof and the warmest of the three. Good for high mountains.\n\nCustomer notes:\n\"B is heavier than A, but I don't mind. The pockets are useful.\" — Ming\n\"C is the most expensive one, but I hike every month, so it is worth the price.\" — Ruby\n\"A looks the best, and it is also the cheapest. I only walk to the MRT.\" — Jack",
      gloss: "waterproof 防水的；hike 健行",
      items: [
        { q: "Which coat is the lightest?", opts: ["Snow Light.", "City Walker.", "Mountain Pro.", "They are the same."], ans: 0, tag: "比較資訊", why: "Snow Light 400 g，比 650 g 和 900 g 都輕。lightest 就是最輕。City Walker、Mountain Pro 都比較重，三件重量各不相同，They are the same 也不對。" },
        { q: "Mia wants a coat for rainy days, but she doesn't want to pay more than $2,000. Which should she buy?", opts: ["City Walker.", "Snow Light.", "Mountain Pro.", "None of them."], ans: 0, tag: "條件篩選", why: "City Walker 防水，售價 1,800 元，符合下雨天和 2,000 元預算這兩個條件。Snow Light 不防水，Mountain Pro 要 3,500 元。" },
        { q: "Why does Ruby think Mountain Pro is worth the price?", opts: ["Because she hikes every month.", "Because it is the lightest.", "Because it is on sale.", "Because it has two pockets."], ans: 0, tag: "理解原因", why: "Ruby 說自己每個月都健行，所以覺得適合登山的 Mountain Pro 值這個價。兩個大口袋是 City Walker 的特色。Mountain Pro 900 g 是三件中最重的，不是最輕；Ruby 也沒有用特價當理由。" }
      ]
    },
    {
      title: "三張卡片與螞蟻",
      passage: "A science club put a little sugar on three cards. The cards were the same size. The students put the cards near three different ants’ homes and watched for ten minutes.\n\nCard A: Under a tree. 18 ants came.\nCard B: Under a small roof. 16 ants came.\nCard C: In the open sun. 4 ants came.\n\nBo: Ants must like dark places better.\nIvy: We put the cards near different homes. What if there were fewer ants near Card C at the start?\nBo: Good point. Next time let’s use two cards near each home. One card can be in the sun and one can be under a roof.",
      items: [
        { q: "Where did the fewest ants come to the card?", opts: ["In full sunlight.","Under a small roof.","Under a tree.","The number was the same in all places."], ans: 0, tag: "比較觀察數字", why: "三個地方分別有 18、16、4 隻。4 隻的卡片在太陽下。Under a small roof 有 16 隻、Under a tree 有 18 隻，三處數量都不同，所以也不是 The number was the same。" },
        { q: "Why does Ivy mention the ants’ homes?", opts: ["The cards may have started out near different numbers of ants.","The ants near Card C moved to the home under the tree during the test.","The club could not find Card C after the ten minutes.","The homes kept the three cards out of the sun."], ans: 0, tag: "理解反問", why: "三張卡靠著不同蟻窩。若其中一個蟻窩原本螞蟻就少，四隻這個結果也可能來自起點不同，不能只歸因於日照。" },
        { q: "What do they plan to change in the next test?", opts: ["Put one card in the sun and one in the shade near each home.","Use one card near each home and put all the cards in the sun.","Put two cards under a roof near the home with the most ants.","Use the same three places but put less sugar on the sunny card."], ans: 0, tag: "理解改良方案", why: "Bo 建議每個蟻窩旁都放兩張卡，一張日照、一張有遮蔽。這樣同一個蟻窩能比較兩種環境。其他做法沒有做到每個蟻窩同時有兩個條件。" }
      ]
    },
    {
      title: "一封道歉信",
      passage: "Dear Mr. Huang,\n\nI am writing to say sorry. Yesterday afternoon, my friends and I were playing baseball behind the school. I hit the ball too hard, and it broke the window of your car. I didn't tell you right away because I was afraid. My mother said that running away makes a small problem bigger, and she was right.\n\nI will pay for the window myself. I have three thousand dollars from Chinese New Year. If it is not enough, I will wash cars on weekends until I pay it all back.\n\nI am also sorry about playing so close to the parking lot. We will move to the far side of the playground from now on.\n\nYours truly,\nChen Wei",
      items: [
        { q: "Why didn't Chen Wei tell Mr. Huang at once?", opts: ["He was afraid.", "He didn't know whose car it was.", "His mother told him not to.", "He didn't see the window break."], ans: 0, tag: "理解原因", why: "信裡寫 I didn't tell you right away because I was afraid。媽媽其實是叫他不要逃避。" },
        { q: "When will Chen Wei start washing cars?", opts: ["Only if his own three thousand dollars does not cover the window.","Every weekend from now on, whatever the window costs.","As soon as Mr. Huang asks him to pay for the window.","After he and his friends move their games to the far side of the playground."], ans: 0, tag: "if 條件句", why: "信裡是 If it is not enough, I will wash cars on weekends——洗車是「錢不夠才會發生」的備案，不是已經決定要做的事。黃先生沒有要求他，球賽改地點也和賠錢無關。" },
        { q: "What is Chen Wei's main purpose in this letter?", opts: ["To say sorry and offer to pay.", "To ask for money.", "To invite Mr. Huang to a game.", "To explain the rules of baseball."], ans: 0, tag: "主旨", why: "全信兩個重點：道歉與賠錢。問 main purpose 要看整體，不是只看某一句。" }
      ]
    },
    {
      title: "露營意外",
      passage: "Last month, our family went camping in the mountains. It was much colder than our last camping trip. While my father was setting up the tent, my little brother hurt himself on a sharp rock. He cried loudly, and my mother ran over at once. Luckily, the cut was not deep. My father said we could go back to the car. Dad helped him walk there. We also learned that it's smarter to wear shoes, not sandals, around the campsite. The next morning, my brother looked much happier than the night before. He told everyone, \"I will be more careful next time, but I still want to come camping again!\"",
      gloss: "sandals 涼鞋；campsite 營地",
      items: [
        { q: "What happened to the little brother?", opts: ["He hurt himself on a rock.", "He got lost in the mountains.", "He fell into the river.", "He caught a cold."], ans: 0, tag: "找細節", why: "文章寫 my little brother hurt himself on a sharp rock。got lost、fell into the river 文中都沒提；天氣雖然比較冷，但沒說他 caught a cold。" },
        { q: "What did the family learn from this trip?", opts: ["It's safer to wear shoes at the campsite.","It's better to camp in summer.","It's smarter to wear sandals around the campsite.","Tents are too heavy to carry."], ans: 0, tag: "理解原因", why: "文章說 it's smarter to wear shoes, not sandals, around the campsite，穿涼鞋的說法剛好相反。" },
        { q: "What does the brother's last sentence show?", opts: ["He still wants to camp, even after getting hurt.", "He has decided not to camp with his family again.", "He thinks his father should have helped him sooner.", "He will only camp when the weather is warmer."], ans: 0, tag: "情緒判讀", why: "他說 I will be more careful next time, but I still want to come camping again。but 前面是檢討，後面才是他真正的意思：受了傷仍想再來。文中沒有他怪爸爸或挑季節的內容。" }
      ]
    }
  ]
};

module.exports.phrase.push(...[
  {
    "opts": ["down","up","off","around"],
    "ans": 0,
    "tag": "turn down",
    "why": "題目有兩條線索：太大聲，但還想聽。turn down 表示調低音量，turn off 會把音樂關掉。",
    "q": "Please turn ___ the music. I still want to hear it, but it’s too loud."
  },
  {
    "opts": [
      "by",
      "of",
      "at",
      "to"
    ],
    "ans": 1,
    "tag": "run out of",
    "why": "改用舊報紙是因為紙用完了。run out of 後面接用光的東西。by、at、to 都不和 run out 搭配表示「用完」。",
    "q": "We ran out ___ paper halfway through art class, so we used old newspapers."
  }
]);

module.exports.cloze.push(...[
  {
    "title": "不一樣的比賽",
    "passage": "Our class held a paper boat race. My boat was __1__ than Ken's, but it had a hole. I watched water __2__ into it little by little. “Let me __3__ you,” Ken said. He gave me some tape. In the end, his boat won. Mine came in last, but I still felt __4__. I had a new friend.",
    "items": [
      {
        "opts": [
          "bigger",
          "biggest",
          "the biggest",
          "big"
        ],
        "ans": 0,
        "tag": "比較級",
        "why": "兩艘船比大小，than 提醒你用比較級。big 要重複 g 再加 er。"
      },
      {
        "opts": [
          "to run",
          "running",
          "ran",
          "runs"
        ],
        "ans": 1,
        "tag": "感官動詞",
        "why": "我看著水一點點流進去，watch 加受詞後可接 running。原形 run 也可以，但選項裡沒有。"
      },
      {
        "opts": [
          "to help",
          "helped",
          "helping",
          "help"
        ],
        "ans": 3,
        "tag": "使役動詞",
        "why": "let me 後面直接接原形 help。把 Let me help you 整句記起來。"
      },
      {
        "opts": [
          "happy",
          "happily",
          "happiness",
          "more happily"
        ],
        "ans": 0,
        "tag": "連綴動詞",
        "why": "最後一句說交到朋友，作者很開心。felt 後面描述心情要用形容詞 happy。happily、more happily 是副詞，不能當 felt 的補語；happiness 是名詞，這裡要的是描述心情的形容詞。"
      }
    ]
  }
]);

module.exports.reading.push(...[
  {
    "title": "誰的海報最清楚？",
    "passage": "We put three posters at the end of the hall. Each poster had the same words. We asked 30 students to read each poster from five meters away.\n\nPoster / Colors / Students with every word right\nA / yellow on white / 8\nB / black on white / 27\nC / white on black / 24\n\nThe letters on A and B were the same size. The letters on C were twice as big as the letters on B.\n\nNina: Let's try a fourth poster before we decide.",
    "items": [
      {
        "opts": [
          "All three had the same score.",
          "A.",
          "B.",
          "C."
        ],
        "ans": 2,
        "tag": "讀表",
        "why": "看讀對的人數，27 比 24 和 8 都多。字最大的是 C，讀對人數最多的是 B。A 只有 8 人、C 有 24 人，三張人數不同，All three had the same score 也不成立。",
        "q": "Which poster did the most students read correctly?"
      },
      {
        "opts": [
          "Both had black letters.",
          "C had smaller letters and a lower score.",
          "Three more students read C correctly.",
          "B had smaller letters but a higher score."
        ],
        "ans": 3,
        "tag": "交叉比對",
        "why": "C 的字是 B 的兩倍大，但 B 多了三人讀對。注意題目是從 B 的角度比較。B 是黑字、C 是白字，不是都黑字；C 的字較大而非較小；多三人讀對的是 B，不是 C。",
        "q": "What can we learn from B and C?"
      },
      {
        "opts": [
          "Bigger black letters on white.",
          "Black letters of the same size on yellow.",
          "Bigger white letters on black.",
          "Yellow letters of the same size on white."
        ],
        "ans": 0,
        "tag": "控制變因",
        "why": "和 B 比時保留白底黑字，只放大文字。若同時換成黑底白字，就無法知道結果差異是字變大還是顏色改變。",
        "q": "Nina wants to test only the size of the letters against B. What should she try?"
      }
    ]
  }
]);

module.exports.phrase.push({"q": "Take your wet shoes ___ before you walk on the clean floor.", "opts": ["off", "over", "after", "alongside"], "ans": 0, "tag": "take off", "why": "要保護乾淨地板，先把濕鞋脫掉。take your shoes off 也可以說 take off your shoes。over、after、alongside 和 take 搭配都沒有「脫下」的意思（take after 是長得像長輩）。"});
module.exports.phrase.push({"q": "The two pictures look almost the same. This one is very similar ___ that one.", "opts": ["to", "for", "into", "with"], "ans": 0, "tag": "similar to", "why": "similar to 表示跟某物相似。若用 the same，搭配的是 as。for、into、with 都不和 similar 搭配表示相似。"});
module.exports.grammar.push({"q": "Of the three bags, the blue one is the ___. It is only 100 grams, and the others are over 200 grams.", "opts": ["lightest", "lighter", "light", "most lightest"], "ans": 0, "tag": "最高級", "why": "三個一起比，藍袋是唯一只有 100 公克的。light 加 est，組成最高級 lightest。"});
module.exports.grammar.push({"q": "The soup smells ___. Can I have some?", "opts": ["wonderful", "wonderfully", "wonder", "wondering"], "ans": 0, "tag": "連綴動詞", "why": "這裡描述湯聞起來如何。用形容詞 wonderful 描述湯的特質。"});

module.exports.cloze.push({
  "title": "海報放在哪？",
  "passage": "Our class made two posters for the sports day. Both had the same words. The first poster was __1__ than the second one. We put it near the school gate and the smaller one by the gym. More students saw the larger poster.\n\n“Maybe it was easier to see because it was bigger,” said Leo. “Maybe,” said Mia. “__2__. More students walk past the school gate every morning.”\n\nWe tried again. This time we put both posters on the same wall. We asked ten students to stand in the same place and read both. Eight could read the larger one. Only four __3__.\n\n“This time we compared size more fairly,” Leo said. “__4__.”",
  "items": [
    {
      "opts": [
        "larger",
        "large",
        "largest",
        "the largest"
      ],
      "ans": 0,
      "tag": "形容詞比較級",
      "why": "near the school gate 和 the smaller one by the gym 細節顯示兩張大小不同。than 前用比較級 larger。"
    },
    {
      "opts": [
        "But we also put them in different places",
        "So the smaller one was easier to read",
        "The larger poster had fewer words",
        "The gym is also the main school gate"
      ],
      "ans": 0,
      "tag": "用下文解釋質疑",
      "why": "Mia 接著指出經過校門的學生較多。她提醒第一次除了字牌大小，位置也不同。"
    },
    {
      "opts": [
        "could read the smaller one",
        "stood in the same place",
        "came to school that day",
        "saw the school gate"
      ],
      "ans": 0,
      "tag": "前後句對照",
      "why": "前一句說八人能讀較大張，Only four 接著補較小張的結果。十人都站在同一處，第二次測試也沒有把海報放在校門口。stood in the same place 是十人都做的事；came to school、saw the school gate 和讀海報無關。"
    },
    {
      "opts": [
        "We kept the place the same",
        "We asked each student to stand in a different place",
        "We used different words on the two posters",
        "We put the larger poster back near the gate"
      ],
      "ans": 0,
      "tag": "文本中的公平比較",
      "why": "兩張貼在同一面牆，請學生站同一位置，看大小造成的差別。\"different place\" 和文中做法相反。"
    }
  ]
});

module.exports.reading.push({
  "title": "把風扇轉個方向",
  "passage": "The school dance club meets in a small room. It feels hotter there after four. Mei points the fan at the door. “If we blow the hot air out, the room will be cooler,” she says.\n\nJun points to the window on the other side of the room. “The air outside that window feels cooler. Let’s open it too.” They try this on Tuesday, and the room feels cooler after ten minutes.\n\nOn Wednesday, Jun opens the window, but he leaves the fan off. After ten minutes, the room feels almost as warm as it did at the start.\n\nMei says, “Let’s see what happens next time if we use the fan but close the window.”",
  "items": [
    {
      "q": "What did Jun change on Wednesday?",
      "opts": [
        "He left the fan off.",
        "He kept the window closed.",
        "He pointed the fan at the window.",
        "He opened a different door."
      ],
      "ans": 0,
      "tag": "比較兩天做法",
      "why": "星期二開窗並用風扇，星期三照樣開窗，卻不開風扇。問題只問他改了什麼。"
    },
    {
      "q": "What can they say about Wednesday?",
      "opts": [
        "Opening the window alone did not cool the room much in ten minutes.",
        "The fan made the room hotter.",
        "The room stayed warm on Wednesday because Jun forgot to open the window.",
        "The room cooled more quickly than on Tuesday."
      ],
      "ans": 0,
      "tag": "區分觀察與推論",
      "why": "週三只開窗不開風扇，十分鐘後幾乎沒變涼。Jun 有開窗；文章沒說風扇使房間變熱，週三也沒有比週二更快變涼。"
    },
    {
      "q": "What does Mei want to test next?",
      "opts": [
        "What happens with the fan on and the window closed.",
        "What happens with both the fan and the window open.",
        "Which of two fans is larger.",
        "How long it takes to cool the room after the club leaves."
      ],
      "ans": 0,
      "tag": "理解提議",
      "why": "Mei 直接說 use the fan but close the window。這次要測只有開風扇的情形。"
    }
  ]
});

module.exports.cloze.push({
  "title": "會漏水的紙杯",
  "passage": "The science club made cups from two kinds of paper. Mia’s first cup was __1__ than Ben’s, so she poured more water into it. A minute later, Mia’s cup began to leak. Ben’s cup was still dry on the outside.\n\n“Your paper must be weaker,” Ben said. Mia shook her head. “__2__. The cups did not have the same size or amount of water.”\n\nThey made two new cups of the same size and put the same amount of water in each one. This time both stayed dry for a full minute.\n\nMia said, “Good. If we __3__ a fair test next time, we will keep the amount the same again. We can wait five minutes, too. __4__.”",
  "gloss": "leak 漏水；amount 量",
  "items": [
    {
      "opts": [
        "larger",
        "large",
        "largest",
        "the largest"
      ],
      "ans": 0,
      "tag": "形容詞比較級",
      "why": "兩個杯子對照，後面有 than，所以選 larger。杯子較大是第一輪裝比較多水的原因。"
    },
    {
      "opts": [
        "But my cup held more water",
        "Both cups were made from the same paper",
        "And your cup leaked before mine",
        "So a minute is enough to know everything"
      ],
      "ans": 0,
      "tag": "辨識混在一起的條件",
      "why": "Mia 的杯子較大，又裝了較多水，兩人用的紙也不同。因此只看這次誰漏水，不能判定原因一定是紙。But my cup held more water 提醒其中一項差異。"
    },
    {
      "opts": [
        "want",
        "will want",
        "wanted",
        "wanting"
      ],
      "ans": 0,
      "tag": "if 條件句",
      "why": "這句用 if we want 設定下次要做的事，再用 we will keep 說明做法。表示未來的這類條件句，if 子句用現在式 want，結果放在帶 will 的主句。"
    },
    {
      "opts": [
        "That will tell us if they stay dry longer",
        "That will change the kind of water we use",
        "That will make one of the cups bigger",
        "That will show who made the cups first"
      ],
      "ans": 0,
      "tag": "從新條件推敲目的",
      "why": "把等待從一分鐘改成五分鐘，是要看兩杯是否能撐得更久。它不改變水的種類、杯子大小或誰先做好。"
    }
  ]
});

module.exports.reading.push({
  "title": "同一天的兩份邀請",
  "passage": "Jia has two invitations for Saturday.\n\nLibrary: Help younger students read at 10:00. It is a five-minute walk from Jia’s home. She must stay until 11:30.\nGym: Help with a race at 10:00. It is twenty minutes away. She must stay until 11:20.\n\nJia has to be home by 11:35. She wanted to help with the race because her friend is on the team. After reading both invitations again, she calls the library.",
  "items": [
    {
      "q": "Which plan lets Jia reach home on time?",
      "opts": [
        "Helping at the library.",
        "Helping with the race at the gym.",
        "Both plans.",
        "Neither plan."
      ],
      "ans": 0,
      "tag": "計算符合時限的安排",
      "why": "圖書館 11:30 結束再走五分鐘，11:35 到家。體育館 11:20 可走，再走二十分鐘是 11:40，已過時限。所以 Helping with the race at the gym 和 Both plans 都會超過時限；圖書館來得及，Neither plan 也不對。"
    },
    {
      "q": "Why did Jia first want to help at the gym?",
      "opts": [
        "Someone she knows is taking part in the race.",
        "The gym is closer to her home than the library.",
        "She did not want to read with younger students.",
        "She can walk to the gym in five minutes."
      ],
      "ans": 0,
      "tag": "區分意願與條件",
      "why": "她想去體育館的理由是朋友也在那場比賽裡。五分鐘路程和較近的地方都是圖書館；文中沒有說她不想陪低年級讀書。"
    },
    {
      "q": "What change would let Jia help at the gym and still get home by 11:35?",
      "opts": ["She can leave the gym by 11:15.","She leaves the gym at 11:25.","The gym is a twenty-five-minute walk from home.","She must be home five minutes earlier."],
      "ans": 0,
      "tag": "用資訊支持推論",
      "why": "體育館到家需要二十分鐘，從 11:35 倒推，最遲要在 11:15 離開。晚離開、走更久或提早到家，都會讓原本的時間限制更難達成。11:25 離開要 11:45 到家；走二十五分鐘也是 11:45；提早五分鐘則得 11:30 到，更來不及。"
    }
  ]
});

module.exports.reading.push({
  "title": "兩張說明牌誰更好懂？",
  "passage": "The school garden has two signs. Sign A has words only. Sign B has the same words and a picture. To see which sign works better, Ivy gives each sign to ten new students. She asks them to find the garden gate.\n\nWith sign A: 6 students find the gate.\nWith sign B: 9 students find the gate.\n\nIvy: B is easier to use.\nMo: Maybe. But the students with sign B started outside the art room near the garden. The students with sign A started far away.\nIvy: Then let’s test again tomorrow.",
  "items": [
    {
      "q": "What does Mo point out about the test?",
      "opts": [
        "The two groups did not start in the same place.",
        "More students used sign B.",
        "The words on sign A were different from the words on sign B.",
        "No students with sign A found the gate."
      ],
      "ans": 0,
      "tag": "指出比較中的差異",
      "why": "兩組都是十人、兩牌文字一樣。Mo 指出不同的是出發點的遠近，近的一組可能原本就較容易成功。"
    },
    {
      "q": "Which conclusion is supported by the first test?",
      "opts": [
        "Three more students with B found the gate.",
        "The picture alone caused the difference.",
        "Every student with A got lost.",
        "Going from farther away is easier."
      ],
      "ans": 0,
      "tag": "區分結果與因果",
      "why": "B 有九人、A 有六人，差三人。出發點不同，因此不能只把差異歸給圖片。"
    },
    {
      "q": "What should Ivy keep the same in the next test?",
      "opts": [
        "The place where both groups start.",
        "The number of pictures on both signs.",
        "Which students see both signs at once.",
        "How many people in each group find the gate."
      ],
      "ans": 0,
      "tag": "應用比較原則",
      "why": "要測圖片有沒有幫忙，兩組就要在同一地點出發。若把圖片數也設成一樣，就失去想比較的差別。"
    }
  ]
});

module.exports.phrase.push({
  "q": "I’m listening to the weather report on the radio, but the TV is too loud. Please ___ the volume a little. Don’t turn the TV off.",
  "opts": [
    "turn down",
    "turn up",
    "turn on",
    "put away"
  ],
  "ans": 0,
  "tag": "turn down",
  "why": "要求聲音小一點，而且明說不用關電視。turn down the volume 就是把音量調低。"
});

module.exports.grammar.push({
  "q": "None of these boxes are as heavy as the green one. The green box is ___.",
  "opts": [
    "the heaviest",
    "the lightest",
    "lighter than the others",
    "the same weight as every other box"
  ],
  "ans": 0,
  "tag": "最高級",
  "why": "其他箱子都沒有綠箱那麼重，所以綠箱是最重的。as heavy as 比的是重量。"
});

module.exports.phrase.push({
  "practiceKind": "grammar",
  "q": "When the three clocks rang, Ben woke up in ten seconds, Ann in twenty, and Lu in forty. Lu woke up ___.",
  "opts": [
    "the latest",
    "the earliest",
    "at the same time",
    "in ten seconds"
  ],
  "ans": 0,
  "tag": "副詞最高級",
  "why": "三人中 Lu 花最久才醒來，所以是最晚醒。earliest 指最早；at the same time 不合不同秒數；十秒是 Ben 的時間。"
});

module.exports.phrase.push({
  "q": "Your wet coat is making the floor wet. Please ___ and hang it by the door before you sit on the sofa.",
  "opts": [
    "take it off",
    "put it on",
    "turn it down",
    "throw it out"
  ],
  "ans": 0,
  "tag": "take off",
  "why": "問題是身上的濕外套，先脫下即可。put it on 是穿上；turn it down 通常指降低音量或拒絕；throw it out 是把外套丟掉，超出語境的要求。"
});

module.exports.phrase.push({
  "practiceKind": "grammar",
  "q": "I have two keys for the office, and I gave one to May. I still have ___.",
  "opts": [
    "the other",
    "both of them",
    "neither of them",
    "all three"
  ],
  "ans": 0,
  "tag": "one … the other",
  "why": "只有兩把，交給 May 一把後留下另一把。both 指仍有兩把；neither 指一把也沒有；all three 把原有數量看錯。"
});

module.exports.phrase.push({
  "q": "The label says a rider must be ___ 140 cm tall. Lu is exactly 140 cm tall, so he meets the height rule.",
  "opts": [
    "at least",
    "more than",
    "less than",
    "far from"
  ],
  "ans": 0,
  "tag": "at least",
  "why": "剛好 140 就符合最低身高，表示 140 也包含在範圍內。more than 排除剛好相等；less than 是上限；far from 表示相差很遠。"
});

module.exports.phrase.push({
  "practiceKind": "grammar",
  "q": "There are flies in the hall. I’ll open the cake box each time I take out a cake. Please keep ___ when I am not taking a cake out.",
  "opts": [
    "the box closed",
    "the box wide open",
    "the cakes off the plates",
    "the window open"
  ],
  "ans": 0,
  "tag": "keep + 受詞 + 形容詞",
  "why": "有蒼蠅，分裝時要讓盒子保持關閉，保護剩下的蛋糕。打開盒子或窗會增加蒼蠅接近的機會；keep the cakes off the plates 與拿蛋糕出來裝盤的目的相反。"
});

module.exports.phrase.push({
  "q": "We had ten posters at the beginning, but we ___ them before the last visitor arrived. Not one was left.",
  "opts": [
    "ran out of",
    "put a price on",
    "took a look at",
    "took care of"
  ],
  "ans": 0,
  "tag": "run out of",
  "why": "一張都沒剩表示海報已用完或送完。put a price on 是標價；take a look at 是看一下；take care of 是照顧或處理。"
});

module.exports.phrase.push({
  "q": "I put my dry shoes by the door, but these wet ones are ___ to mine. The only difference is a small red mark.",
  "opts": [
    "similar",
    "the same",
    "alike",
    "like"
  ],
  "ans": 0,
  "tag": "be similar to",
  "why": "外表像但有一處不同，且空格後是 to，用 similar to。the same 通常配 as；alike 在此不接 to；like 本身可接名詞。"
});

module.exports.phrase.push({
  "q": "It does not hurt to walk now, so I ___ need someone to carry my bag.",
  "opts": [
    "no longer",
    "at least",
    "once in a while",
    "so far"
  ],
  "ans": 0,
  "tag": "no longer",
  "why": "now 與不再疼痛說明情況改變，no longer 是「不再」。at least 是至少；once in a while 是偶爾；so far 是到目前為止。"
});

module.exports.phrase.push({
  "q": "Tom knows this door is noisy. He wanted to wake us, so he shut it hard ___.",
  "opts": [
    "on purpose",
    "by mistake",
    "for the first time",
    "with his eyes closed"
  ],
  "ans": 0,
  "tag": "on purpose",
  "why": "他知道門會出聲，還想叫大家起床，顯示是故意用力關。by mistake 指不小心；首次關門及是否閉眼都沒有線索。"
});

module.exports.grammar.push({
  "q": "Soup A tastes fine, but Soup B tastes even ___. Can I have more of B?",
  "opts": [
    "better",
    "good",
    "best",
    "well"
  ],
  "ans": 0,
  "tag": "連綴動詞 + 比較級",
  "why": "說兩種湯的比較味道，even 後用 better。good 是原級；best 是最高級；well 作副詞時不能描述此處的味道。"
});

module.exports.grammar.push({
  "q": "I bought a blue notebook yesterday. I’m keeping it for myself. My sister wants the same kind, so I’ll buy her ___.",
  "opts": [
    "another one",
    "it",
    "them",
    "those"
  ],
  "ans": 0,
  "tag": "one / it",
  "why": "需要再買同類的一本，用 another one。it 會指已買的那一本，them 和 those 是複數。"
});

module.exports.grammar.push({
  "q": "Ms. Lin let the students ___ their own partners for the game.",
  "opts": [
    "choose",
    "to choose",
    "choosing",
    "chose"
  ],
  "ans": 0,
  "tag": "使役動詞 let",
  "why": "let 加人再接原形動詞。to choose、choosing 和過去式 chose 都不是此處所需的原形。"
});

module.exports.grammar.push({
  "q": "Blue pencils are all gone. If you need a pencil, you can take a green ___.",
  "opts": [
    "one",
    "it",
    "ones",
    "them"
  ],
  "ans": 0,
  "tag": "one / ones",
  "why": "a green 表單數，one 代替前面的 pencil。it 指特定的那一支，ones 和 them 都是複數。"
});

module.exports.grammar.push({
  "q": "___ I was tired, I helped clean up. It took only ten minutes.",
  "opts": [
    "Although",
    "So",
    "During",
    "Despite"
  ],
  "ans": 0,
  "tag": "副詞子句 although",
  "why": "累仍然幫忙，兩句形成讓步。So 不能寫出前置讓步子句；During 後通常接名詞；Despite 不能直接接 I was tired 這種完整子句。"
});

module.exports.grammar.push({
  "q": "The art teacher had her students ___ their pictures by size before putting them up.",
  "opts": [
    "sort",
    "sorted",
    "to sort",
    "sorts"
  ],
  "ans": 0,
  "tag": "使役動詞 have",
  "why": "老師要學生按大小分類，have 加人後接原形 sort。sorted 是過去式或過去分詞，to sort 多出 to，sorts 是三單。"
});

module.exports.cloze.push({
  "title": "地板上的聲音",
  "passage": "Our school band often practices in Room A. The class below us could hear every drumbeat. “Let’s use Room B,” said Ivy. It is __1__ than Room A, but the floor is the same kind of wood. The class below Room B could hear us too. The larger room did not help.\n\nWe moved back to Room A. This time we put a thick mat under the drum. The class used the same room downstairs, and I played the same song at the same level. A student downstairs said, “__2__.”\n\nWe wanted to check her answer, so we let her __3__ downstairs while I played twice, once with the mat and once without it. She could hear more without the mat. For this drum and these rooms, __4__.",
  "gloss": "drumbeat 鼓聲；mat 墊子",
  "items": [
    {
      "opts": [
        "larger",
        "large",
        "the largest",
        "more large"
      ],
      "ans": 0,
      "tag": "比較級",
      "why": "than Room A 明示兩間房的比較，large 的比較級是 larger。large 是原級；the largest 是最高級；more large 不是本題的標準變化。"
    },
    {
      "opts": [
        "I hear it, but it sounds much softer",
        "Room B always sounds better",
        "The drum is louder than it was before",
        "Our class cannot use this room today"
      ],
      "ans": 0,
      "tag": "比較資訊",
      "why": "後段說不用墊子時她聽到的聲音更多，放墊子時聲音較小。她正坐在 Room A 下方，未評論 B 音質；更大聲與結果相反；無法使用房間也與她在樓下作答不合。"
    },
    {
      "opts": [
        "stay",
        "stayed",
        "to stay",
        "stays"
      ],
      "ans": 0,
      "tag": "使役動詞 let",
      "why": "let her 後面接原形 stay。stayed 是過去式；to stay 多了 to；stays 是三單。"
    },
    {
      "opts": [
        "the mat helped make the drum less loud downstairs",
        "everyone downstairs could hear nothing at all",
        "a larger room was the only way to solve the problem",
        "the mat stopped the drummer from playing the song"
      ],
      "ans": 0,
      "tag": "結果與證據",
      "why": "同首歌有墊時樓下較小聲，足以支持墊子有幫助。仍然聽得到，不能說完全無聲；換較大房間已試過沒有改善；鼓手兩次都演奏。"
    }
  ]
});

module.exports.cloze.push({
  "title": "留一把椅子給誰",
  "passage": "The art class had six chairs. Two had very high seats. A boy with a hurt leg could not sit on either of those chairs. Mon and I both needed a chair to paint, too. I put two regular chairs by the window, one for the boy and __1__ for Mon. I used a high chair myself.\n\nLater I saw Mon move her chair away from the window. I thought she did not like sitting there. __2__. She put her chair by the door and helped the boy from the hallway to that chair. He could sit down at once.\n\n“__3__ we leave it here on Friday, he can sit down as soon as he comes in,” Mon said. I looked at the empty space by the window. I understood her plan. __4__.",
  "gloss": "regular 一般的；hallway 走廊",
  "items": [
    {
      "opts": [
        "the other",
        "others",
        "another one of the high chairs",
        "all of them"
      ],
      "ans": 0,
      "tag": "one … the other",
      "why": "放在窗邊的是兩把普通椅，one 是給男生的一把，the other 指餘下給 Mon 的那把。others 和 all of them 是複數；高椅並不在這兩把裡。"
    },
    {
      "opts": [
        "Then I saw what the chair was for",
        "Then Mon asked me to close the window",
        "Then the boy took a high chair for himself",
        "Then I moved every chair back to the window"
      ],
      "ans": 0,
      "tag": "前後句對照",
      "why": "下一句 Mon 讓腿受傷的男生靠門坐下，作者才明白椅子用途。關窗未提；男生坐的是普通椅；椅子仍留在門邊。"
    },
    {
      "opts": [
        "If",
        "Unless",
        "During",
        "So"
      ],
      "ans": 0,
      "tag": "if 條件句",
      "why": "星期五把椅子留在門口，是男生進門就能坐下的條件。Unless 會反轉條件；During 後面應接名詞；So 表結果，這裡前半句先假設把椅子留在原地。"
    },
    {
      "opts": [
        "She was making it easier for him to enter the room",
        "She wanted to stop him from coming to the next class",
        "She needed space to put the high chairs by the door",
        "She moved away because she could not see her paper"
      ],
      "ans": 0,
      "tag": "從新條件推敲目的",
      "why": "Mon 把可用椅放到入口，以便他少走路。她歡迎男生進來，沒阻止他；高椅不是她移動的椅子；文章沒有看不見畫紙的線索。"
    }
  ]
});

module.exports.reading.push({
  "title": "失物招領的兩條路",
  "passage": "The school office tries two ways to return lost umbrellas.\n\nPlan A: Look at the photos online. Send the office a message before 12:00. Pick up the umbrella after 3:30.\nPlan B: Go to the office between 12:10 and 12:30. Show your name card. You can take your umbrella with you.\n\nLeo has no phone at school. He has his name card and a lunch break at 12:15. He leaves the school gate at 3:10 each day.",
  "gloss": "pick up 領取",
  "items": [
    {
      "q": "Which plan can Leo use today?",
      "opts": [
        "Plan B.",
        "Plan A.",
        "Both of them.",
        "Neither of them."
      ],
      "ans": 0,
      "tag": "條件篩選",
      "why": "12:15 在 B 的開放區間，Leo 也有名牌。A 須事前傳訊且 3:30 之後取件，他沒有手機且已離校。這也排除兩種皆可及兩種皆不可。"
    },
    {
      "q": "What must a student do first for Plan A?",
      "opts": [
        "Check the photos and send a message.",
        "Show a name card after school.",
        "Go to the office before the lunch break.",
        "Wait at the school gate until 3:10."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "A 先在網頁看照片、通知辦公室，之後才取件。名牌屬 B；午休前不用到場；3:10 是 Leo 的離校時間。"
    },
    {
      "q": "What is true about both plans?",
      "opts": [
        "They help students get their umbrellas back.",
        "They let students take umbrellas home at lunch.",
        "They require a name card and a phone.",
        "They stop students from leaving before 3:30."
      ],
      "ans": 0,
      "tag": "主旨",
      "why": "兩個流程都讓學生領回雨傘。只有 B 當場可取；兩者條件不同；3:30 只限制 A 的取件。"
    }
  ]
});

module.exports.reading.push({
  "title": "紙飛機飛得遠就算贏嗎？",
  "passage": "Two classes held a paper plane contest in the hall. The first rule said, “The longest flight wins.” Only Ray and Nia flew planes in the first contest. Ray’s plane flew 12 meters and hit a door. Nia’s plane flew 10 meters and landed inside a circle on the floor.\n\nMs. Liu asked, “What if the plane is carrying a message to someone?” The class changed the rule. In the second contest, a plane had to land in the circle. If more than one did, the longer flight won. Nia’s plane flew 10 meters and landed in it again. Ray’s flew 13 meters but missed the circle. Ian’s flew 9 meters and landed in it.",
  "gloss": "flight 飛行；land 降落",
  "items": [
    {
      "q": "Who won the first contest?",
      "opts": [
        "Ray.",
        "Nia.",
        "Ian.",
        "Ms. Liu."
      ],
      "ans": 0,
      "tag": "比較觀察數字",
      "why": "第一輪只比最遠，Ray 12 公尺勝過 Nia 的 10 公尺。Ian 只出現在第二輪；老師不是參賽者。"
    },
    {
      "q": "Why did Ray lose the second contest?",
      "opts": [
        "His plane did not reach the required landing area.",
        "Nia's plane flew farther than his in the second contest.",
        "He flew his first plane through the door.",
        "He had to carry a real message in the plane."
      ],
      "ans": 0,
      "tag": "應用比較原則",
      "why": "第二輪先看有沒有落在圈內。Ray 飛最遠卻錯過圈，因此無資格比距離。撞門是第一輪；傳訊息是老師用的情境。"
    },
    {
      "q": "How did Ms. Liu’s question change the contest?",
      "opts": [
        "It made the landing place matter.",
        "It let the players move the circle closer.",
        "It gave shorter flights more points.",
        "It made the distance matter more than the landing."
      ],
      "ans": 0,
      "tag": "理解改良方案",
      "why": "假定要送訊息，落點變得重要，後來明訂圈內才算。沒有移動圈；同樣落在圈內仍以更遠者勝；距離並沒有比落點更重要。"
    }
  ]
});

module.exports.reading.push({
  "title": "白紙通知的背面",
  "passage": "A shop near school offered free tea to students who brought their own cups. It put a sign outside. One side said, “Free tea for students.” The other side said, “Bring your own cup.” Students walking from school saw only the first side. Three came in with empty hands.\n\nThe owner did not want to stop the offer. She made a new sign. Both sides now read, “Free tea for students with their own cups.” She put a picture of a cup next to the words.",
  "items": [
    {
      "q": "Why did the three students come without cups?",
      "opts": [
        "They saw the offer but missed the condition.",
        "They wanted to buy cups from the owner.",
        "They had left their cups inside the shop.",
        "They read both sides and did not want tea."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "從學校來的學生只看到免費，沒看到要自帶杯。沒有買杯、杯留在店內或不想喝的資訊。"
    },
    {
      "q": "What stayed the same after the owner changed the sign?",
      "opts": [
        "Students still got free tea with their own cups.",
        "The cup rule was written on only one side.",
        "Both sides had words without a picture of a cup.",
        "Students had to buy cups at the shop to get tea."
      ],
      "ans": 0,
      "tag": "指出比較中的差異",
      "why": "優惠本身仍保留，條件跟原先一樣。兩面都有條件，新牌也加圖；沒有新增買杯規則。"
    },
    {
      "q": "What problem did making both sides the same solve?",
      "opts": [
        "Students from either direction could see the full rule.",
        "The owner could have more cups without paying.",
        "Students could get tea when the shop was closed.",
        "People from school would read the sign later than others."
      ],
      "ans": 0,
      "tag": "理解改良方案",
      "why": "原先方向不同看到的內容不同，兩面寫同樣完整資訊便消除視角問題。它不改變杯子成本、營業時段或閱讀速度。"
    }
  ]
});

module.exports.reading.push({
  "title": "一樓的讀書會幫手",
  "passage": "Zoe’s school has no elevator in its old building. On Monday, the book club moved its meeting from Room 101 to Room 301 because of a wet floor. Max could not use the stairs that week. He sent Zoe a note: “I can still choose the books. Tell me what the group needs.”\n\nAt 4:00, Zoe went to Room 301. First she asked the group to write three titles on a sheet. Then she took it to Max, who was waiting outside Room 101. Ten minutes later, he handed Zoe a short list and a note about where to find each book. She brought them back upstairs.",
  "gloss": "elevator 電梯；title 書名",
  "items": [
    {
      "q": "What did Max mean by “I can still choose the books”?",
      "opts": [
        "He could help without going to the new meeting room.",
        "He could walk to Room 301 if someone came with him.",
        "He wanted Zoe to choose the titles before the group met.",
        "He could carry the books upstairs by himself."
      ],
      "ans": 0,
      "tag": "用資訊支持推論",
      "why": "他不能走樓梯，仍可根據樓上的需求在一樓選書。文中沒說有人陪便能上樓，Zoe 是先請群組列題目，他也未搬書。"
    },
    {
      "q": "What does “it” refer to in the last paragraph?",
      "opts": [
        "The sheet of titles.",
        "The school elevator.",
        "The old meeting room.",
        "The water on the floor."
      ],
      "ans": 0,
      "tag": "連結前文",
      "why": "Zoe 請大家把三個書名寫在紙上，接著把 it 帶給 Max。電梯並不存在；房間和地板上的水也不是她帶去的物件。"
    },
    {
      "q": "Which action helped the group include Max?",
      "opts": [
        "Taking written requests to the place he could reach.",
        "Keeping the meeting in Room 101 despite the wet floor.",
        "Asking him to pick books without the group’s input.",
        "Moving every book out of the old building."
      ],
      "ans": 0,
      "tag": "交叉比對",
      "why": "Zoe 把大家的需求帶到他可到的一樓，讓 Max 有資訊可以做決定。會議確實移到樓上；他先收到需求；書也沒有全部搬出建物。Keeping the meeting in Room 101 和移到 301 矛盾；without the group’s input 忽略了 Zoe 先收集的書名。"
    }
  ]
});

module.exports.cloze.push({
  "title": "推車旁留白的工作表",
  "passage": "At a sports day practice, four volunteers had to carry equipment from the storage room to the field. The first plan put both tall students in front. It looked good on the duty sheet. Then they tried it. The long box was __1__ than the two students expected, and they had trouble with a turn in the stairs.\n\nThe teacher saw them __2__ at the corner. She asked everyone to stop and read the labels on the equipment. The long box could go through the back door on a cart. The shorter boxes could go up the stairs. “__3__,” she told the two tall students.\n\nAfter the practice, the students wrote down which path worked for each box. They left a space for any equipment that came the next day. “__4__,” the teacher said.",
  "gloss": "duty 工作；sheet 紙張",
  "items": [
    {
      "opts": [
        "heavier",
        "heavy",
        "heaviest",
        "heavily"
      ],
      "ans": 0,
      "tag": "比較級",
      "why": "than 比較實際重量與預期，be 後用比較級 heavier。heavy 是原級，heaviest 是最高級，heavily 是副詞。"
    },
    {
      "opts": [
        "stop",
        "to stop",
        "stopped",
        "stops"
      ],
      "ans": 0,
      "tag": "感官動詞",
      "why": "see + 受詞 + 原形可表示看到完整動作，此處是看到兩人在轉角停下。其餘三個不能直接接在 saw them 後表這個動作。"
    },
    {
      "opts": [
        "Take the long box around through the back door",
        "Leave the short boxes on the cart outside school",
        "Put the long box back on the stairs for now",
        "Keep all the boxes in the storage room today"
      ],
      "ans": 0,
      "tag": "理解提議",
      "why": "新安排特別讓長箱用推車走後門，短箱仍走樓梯。另三項會移走短箱、讓長箱回到受阻路線或不運器材。"
    },
    {
      "opts": [
        "We can choose a path when we see each new box",
        "We can put down the same path for every new box",
        "We should make the tallest students carry every box",
        "We should fill every space with the names of the students"
      ],
      "ans": 0,
      "tag": "從新條件推敲目的",
      "why": "先前按個別箱子選路，留空讓新器材到場時再分配。不能預設同路、由最高的全搬或只填人名。"
    }
  ]
});

module.exports.cloze.push({
  "title": "誰站在溫度計旁邊？",
  "passage": "Ivy and Ben wanted to find out which part of the school yard was cooler. They had two thermometers. Ivy put one under the tree and Ben put __1__ by the wall. They started at the same time. At noon the one by the wall showed 32°C. The one under the tree showed 29°C. “The tree keeps this area colder all day,” Ben said.\n\nIvy looked out again at three. The wall was in shade by then, but the tree was not. “__2__,” she said. “Let's take another reading now.” They found the wall was cooler that time.\n\nThey kept both sets of numbers. “__3__ we use both times in the report, people can see the change,” Ivy said. At the end they wrote, “__4__.”",
  "gloss": "thermometer 溫度計；shade 陰影",
  "items": [
    {
      "opts": [
        "the other",
        "others",
        "both of them",
        "all of them"
      ],
      "ans": 0,
      "tag": "one … the other",
      "why": "只有兩支，先介紹 one，再用 the other 指剩下的一支。others 及 all of them 指多支；both 指兩支一起。"
    },
    {
      "opts": [
        "The two places have changed since noon",
        "The two thermometers show the same number all day",
        "You should move both thermometers to the same tree",
        "The wall has been in full sun all afternoon"
      ],
      "ans": 0,
      "tag": "指出比較中的差異",
      "why": "下午牆邊變陰影、樹下不再如此，情況已改。溫度不相同，沒有提議放一起，牆也不在全日照。"
    },
    {
      "opts": [
        "If",
        "During",
        "So",
        "Despite"
      ],
      "ans": 0,
      "tag": "if 條件句",
      "why": "列出兩次資料是讀者能看出改變的條件，所以用 If。During 和 Despite 不能直接接這個完整子句；So 帶出結果，這裡需先交代條件。"
    },
    {
      "opts": [
        "Which place was cooler depended on the time we checked",
        "A thermometer always works better when it is under a tree",
        "The area by the wall was hot and sunny every hour",
        "The two readings prove that trees always keep the air cool"
      ],
      "ans": 0,
      "tag": "區分觀察與推論",
      "why": "中午樹下較冷、下午牆邊較冷，所以結論限於兩次時間。不能由此判定測量工具優劣、牆總熱或樹總能降溫。"
    }
  ]
});

module.exports.cloze.push({
  "title": "畫上多出來的一條線",
  "passage": "Lia was making a picture of a yellow bus. The color on one side was still wet. Her friend Gus wanted to use the other end of the table. Their teacher said, “Please keep the picture __1__ for five more minutes.”\n\nGus waited, but Lia told him to move his chair instead. When she turned around, she saw a blue line across her bus. She thought Gus had touched it. Gus pointed to the open window. A blue paper strip from his desk was lying across the wet paint. “__2__,” said Lia.\n\nThey let the paint __3__ before they took off the strip. The line was still there. Lia looked at the picture again. “It can be the street behind the bus,” she said. __4__.",
  "gloss": "wet paint 未乾的顏料；move 移動",
  "items": [
    {
      "opts": [
        "flat",
        "flatly",
        "flatten",
        "flattest"
      ],
      "ans": 0,
      "tag": "keep + 受詞 + 形容詞",
      "why": "keep + 受詞 + 形容詞表維持平放。flatly 是副詞，flatten 是動詞，flattest 是最高級且句中沒有比較對象。"
    },
    {
      "opts": [
        "The wind may have moved the paper onto my picture",
        "You must have put blue paint on my picture on purpose",
        "We were using the same blue paint for the whole bus",
        "The picture was dry before I put it by the window"
      ],
      "ans": 0,
      "tag": "前後句對照",
      "why": "紙在未乾畫上、窗戶開著，Lia 修正原先對 Gus 的猜測。非故意塗色；公車是黃色，畫還沒乾。"
    },
    {
      "opts": [
        "dry",
        "dried",
        "to dry",
        "dries"
      ],
      "ans": 0,
      "tag": "使役動詞 let",
      "why": "let + 受詞 + 原形動詞，用 dry。dried 是過去式，to dry 多了 to，dries 是第三人稱單數。"
    },
    {
      "opts": [
        "She kept the mark and changed how it fit the picture",
        "She asked Gus to make the same picture on new paper",
        "She painted over the whole street until it was yellow",
        "She took the strip off at once while the paint was wet"
      ],
      "ans": 0,
      "tag": "主旨",
      "why": "把藍線看成公車後的街道，意外痕跡成了畫的一部分。她沒要求重畫、塗黃整條街或未乾就移開。"
    }
  ]
});

module.exports.reading.push({
  "title": "同一條街的兩種指引",
  "passage": "A school made two cards about how to get to its new sports field. Card A used street names. Card B showed a picture of a bakery at the corner where people must turn. A group of visitors from the next town tried Card A. Students from the school tried Card B. All the students found the field faster than the visitors.\n\nMing said, “Pictures work better than street names.” His teacher asked him to make both groups start at the same place and give half of each group each card. “Some of the students already know the way,” she said. “A card can look better just because of who used it.”",
  "gloss": "route 路線；landmark 地標",
  "items": [
    {
      "q": "What did Card B use to show where to turn?",
      "opts": [
        "A picture of a shop at the corner.",
        "The street names written in big letters.",
        "A map of every street in the next town.",
        "A picture of the entrance to the sports field."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "B 卡的轉彎地標是轉角麵包店。街名是 A 卡；未畫鄰鎮所有街道或以運動場入口為地標。"
    },
    {
      "q": "Why did the teacher question the first result?",
      "opts": [
        "One group might already know how to get there.",
        "The students and visitors used exactly the same card.",
        "The visitors were told to look for a different field.",
        "The school changed the picture after the first group left."
      ],
      "ans": 0,
      "tag": "區分結果與因果",
      "why": "本校學生可能本就熟路，卡片與使用者同時不同，結果不能只歸因於圖片。兩組卡不同，並未去不同球場或事後換圖。"
    },
    {
      "q": "Which new test best follows the teacher's idea?",
      "opts": [
        "In each group, give some people A and the rest B.",
        "Have the students use both cards on the same trip.",
        "Give the visitors A and the students B again.",
        "Show the picture only to people who already got lost."
      ],
      "ans": 0,
      "tag": "應用比較原則",
      "why": "在兩種使用者內各分配 A、B，且由同一起點，較能拆開熟悉度與卡片的效果。另三種未正確分配，或把兩卡混用。"
    }
  ]
});

module.exports.reading.push({
  "title": "為什麼店門前少了一張椅子？",
  "passage": "A shop owner put three chairs near the entrance. People often waited there while a bus was late. One morning, the chair next to the door was gone. “The owner wants us to go away,” said Uma. A man beside her pointed to a new bench just past the window. Then a worker pushed a box on wheels through the door. Nothing was in his way.\n\nThe owner came out with a sign. “The bench is for people waiting for the bus,” it said. “Please keep the door clear.” Uma sat on the bench. There was room for three people.",
  "gloss": "bench 長椅；entrance 入口",
  "items": [
    {
      "q": "What made Uma think people were no longer welcome?",
      "opts": [
        "A chair had been removed from by the door.",
        "The owner had already asked her to leave.",
        "The bus had stopped coming to that street.",
        "The worker said nobody could sit on the bench."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "Uma 看到門邊椅子不見就猜店主趕人；店主、司機或工人均沒說那些限制。"
    },
    {
      "q": "What two things did the new arrangement do?",
      "opts": [
        "It kept space at the door and gave people a place to wait.",
        "It brought the bus closer and gave the shop a new door.",
        "It sold more chairs and moved the worker to another shop.",
        "It gave the window more light and kept people off the street."
      ],
      "ans": 0,
      "tag": "交叉比對",
      "why": "推箱子無阻，候車的人可坐新長椅。沒有改站、增門、交易椅子、移工人或主張加採光。"
    },
    {
      "q": "Why is Uma's first idea weak after the owner puts up the sign?",
      "opts": [
        "The owner gives people another place to wait for the bus.",
        "The first chair is now back in exactly the same place.",
        "The shop is already closed when the sign goes up.",
        "The sign says the new bench is only for shop workers."
      ],
      "ans": 0,
      "tag": "用資訊支持推論",
      "why": "新告示指長椅是候車區，只要求門口暢通。那張椅子未放回，未說停業或限定員工。"
    }
  ]
});

module.exports.reading.push({
  "title": "失去一段開頭的錄音",
  "passage": "The history club made a recording of Ms. Chen talking about her first year at the school. On Friday, they sent a short part of it to the school radio team. The part began with “And that's why I came back.” The radio team asked what “that” meant. They could hear the words clearly, but they could not tell why she came back.\n\nThe club listened to the full recording. Just before the short part, Ms. Chen said, “My old teacher asked me to help with a class.” The club kept the same ending and added ten seconds at the beginning.",
  "gloss": "recording 錄音；speaker 發言者",
  "items": [
    {
      "q": "What was the problem with the first recording the radio team received?",
      "opts": [
        "It left out the reason for her return.",
        "It ended before Ms. Chen said she came back.",
        "It had too much noise to hear the speaker.",
        "It told the story of the wrong school."
      ],
      "ans": 0,
      "tag": "連結前文",
      "why": "剪掉前句後，that 指什麼不清楚。她回來的句子仍在，聲音聽得清楚，也沒有錄錯學校。"
    },
    {
      "q": "Why did Ms. Chen return to the school?",
      "opts": [
        "A teacher asked her to help in a classroom.",
        "She wanted to learn how to make a radio show.",
        "She had left her recording with the history club.",
        "A student asked her to give back a classroom key."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "完整錄音的前一句交代以前的老師請她幫忙一個班。沒有做廣播、取回錄音或還鑰匙。"
    },
    {
      "q": "Why did the club add time at the beginning?",
      "opts": [
        "The missing reason came before the part they had sent.",
        "The end needed to be longer for the story to make sense.",
        "They had to make the speaker's voice sound louder.",
        "They wanted to add a second visit to another school."
      ],
      "ans": 0,
      "tag": "用資訊支持推論",
      "why": "前十秒補上被截掉的原因，結尾保留。調音量或另加一次拜訪均未發生。"
    }
  ]
});

module.exports.reading.push({
  "title": "石頭上的新標籤",
  "passage": "At a small science show, two students showed a stone with a clear leaf print on it. The first label read, “This tree lived at our school two hundred years ago.” Hana asked how they knew. The team showed her a note saying that the stone came from the school yard. The note did not give a date for the print. A teacher added that some stones in the yard had been brought in from other places.\n\nThe team changed its label to “A stone with a leaf print, found in our yard.” They kept the first label in their notebook and wrote down two questions to check later.",
  "gloss": "print 印記；surface 表面",
  "items": [
    {
      "q": "Which fact can the team support with what they have?",
      "opts": [
        "A leaf print is on the surface of the stone.",
        "The leaf came from a tree in the school yard.",
        "The print is exactly two hundred years old.",
        "A teacher brought this stone into the school yard."
      ],
      "ans": 0,
      "tag": "結果與證據",
      "why": "展品上可直接看到葉印。紀錄只有石頭發現的地點，沒說葉子的來源或年代。老師只說有些石頭從別處搬來，沒有證據是這一枚。"
    },
    {
      "q": "Why does it matter that some stones came from other places?",
      "opts": [
        "A stone can be found at school without coming from there.",
        "It tells the students the school is over two hundred years old.",
        "It proves that all the stones came from one tree.",
        "It explains why the school yard has no trees today."
      ],
      "ans": 0,
      "tag": "區分觀察與推論",
      "why": "找到的地點不保證石頭起源於該處。沒有校齡證據，不能判定全數來源，也未說今日沒樹。"
    },
    {
      "q": "Which question would best address one gap in the first label?",
      "opts": [
        "Is there evidence of how old the leaf print is?",
        "Can we move the display closer to the school door?",
        "What size should we cut for the next paper label?",
        "Who has already read our notebook this afternoon?"
      ],
      "ans": 0,
      "tag": "理解提議",
      "why": "第一版用了「兩百年」，但資料未給印記年代，詢問如何確定年代可檢證主張。另三項談陳列、紙張或讀者，無法補證據。"
    }
  ]
});

module.exports.reading.push({
  "title": "一面牆上三種字體",
  "passage": "Two students tried to make signs for a school show. Pat printed Sign A in small, dark letters. Jo printed Sign B in large, dark letters. Both signs showed the same message. They hung both on the same wall. From four meters away, nine out of ten students could read B and only four could read A.\n\nThen they printed the same message on Sign C in large, light letters and put it next to B. At the same distance, only six of the same ten students could read C. Pat said, “Big letters helped in our first test, but I need to think about the color too.”",
  "gloss": "font 字體；distance 距離",
  "items": [
    {
      "q": "How are signs A and B different?",
      "opts": [
        "The size of the dark letters.",
        "The wall the students put them on.",
        "The distance from the students to each sign.",
        "The color used for the printed words."
      ],
      "ans": 0,
      "tag": "指出比較中的差異",
      "why": "兩張同牆、觀察距離相同、都是深色字，唯一列出的差異是字體大小。"
    },
    {
      "q": "Which pair gives the best evidence about letter color?",
      "opts": [
        "B and C, because their letters have the same size.",
        "A and B, because their letters are both dark.",
        "A and C, because they both use large letters.",
        "All three, because all their results were the same."
      ],
      "ans": 0,
      "tag": "控制變因",
      "why": "B、C 都是大字，深淺不同，可比較顏色。A、B 顏色同；A 小、C 大；三張讀取人數不同。"
    },
    {
      "q": "What conclusion matches both tests?",
      "opts": [
        "Letter size and letter color each made a difference here.",
        "Small, light letters were the easiest to read from far away.",
        "All large letters were read by the same number of people.",
        "The distance from the wall changed between the two tests."
      ],
      "ans": 0,
      "tag": "區分結果與因果",
      "why": "A、B 分出字體大小，B、C 分出顏色，共同支持兩者在這次測試有影響。沒測小淺字；兩張大字成效不同；距離相同。"
    }
  ]
});

module.exports.reading.push({
  "title": "午餐收據多了兩行",
  "passage": "On Monday, the school kitchen added NT$20 to the price of lunch for students who borrowed a bowl. They got the NT$20 back when they returned it. A student who borrowed a bowl paid NT$75 and received a receipt that showed only the total. Her friend used a bowl from home and paid NT$55. “You paid more for the same lunch,” he told her.\n\nAt the end of lunch, she took the empty bowl to the kitchen and got NT$20 back. The kitchen added two lines to future receipts. One line showed the meal price; the other showed the money students could get back.",
  "gloss": "receipt 收據；deposit 押金",
  "items": [
    {
      "q": "What did the student pay when she first got lunch?",
      "opts": [
        "NT$75, including the deposit for the bowl.",
        "NT$55, which already included the deposit.",
        "NT$55 after she got the deposit back at that moment.",
        "NT$20 for her lunch and NT$75 for the borrowed bowl."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "取餐付 75，其中 20 是借碗押金。55 是餐費本身；她餐後才拿回押金，沒有另外付 75 租碗。"
    },
    {
      "q": "How much did the student spend on lunch after returning the bowl?",
      "opts": [
        "NT$55.",
        "NT$20.",
        "NT$75.",
        "NT$95."
      ],
      "ans": 0,
      "tag": "比較觀察數字",
      "why": "付 75，再拿回 20，實際支出 55。20 是退回的押金，95 把退款加上。"
    },
    {
      "q": "How did the new receipt address the confusion?",
      "opts": [
        "It showed which money was for lunch and which could be returned.",
        "It let one student pay for two lunches at the same price.",
        "It moved the meal price to a more expensive part of the receipt.",
        "It told students that every lunch now came with a free bowl."
      ],
      "ans": 0,
      "tag": "理解改良方案",
      "why": "分列餐費與可退押金，讓總額不同的原因清楚。沒有買一送一、漲餐費或免費送碗。"
    }
  ]
});

module.exports.phrase.push({
  "q": "The walking area is wet. If your boots are wet, please ___ before you step on the classroom floor in your socks.",
  "opts": [
    "take them off",
    "put them on",
    "look them up",
    "pass them around"
  ],
  "ans": 0,
  "tag": "take off",
  "why": "要穿襪子進教室，先脫下原本穿著的靴子。put them on 是穿上；look them up 是查資料；pass them around 是傳給大家，均無法達成要求。"
});

module.exports.phrase.push({
  "q": "Ken needed a light at every seat. He checked each desk and wrote a number where a light was missing. He made the marks ___.",
  "opts": [
    "on purpose",
    "by mistake",
    "without a plan",
    "at random"
  ],
  "ans": 0,
  "tag": "on purpose",
  "why": "逐桌檢查後只在缺燈的地方做記號，有算定目的。沒有失誤、無計畫或隨機記號。"
});

module.exports.grammar.push({
  "q": "Mia took ten photos yesterday, Eva took twelve, and Roy took eight. Of the three students, Eva took the ___ photos.",
  "opts": [
    "most",
    "more",
    "fewest",
    "same number of"
  ],
  "ans": 0,
  "tag": "最高級",
  "why": "三人比較數量最大，12 張用 the most。the more 無法在此組成最高級；the fewest 是最少；三人張數都不同。"
});

module.exports.grammar.push({
  "q": "The long table is 60 cm high. The window table is 70 cm high, and the one by the door is as high as the window table. The window and door tables are both ___ the long table.",
  "opts": [
    "higher than",
    "as low as",
    "lower than",
    "the same height as"
  ],
  "ans": 0,
  "tag": "比較級與語意",
  "why": "窗邊桌 70 公分，門邊桌和它同高。兩張都比 60 公分的長桌高，因此是 higher than。"
});

module.exports.phrase.push(
  {
    q: "Yuki is going to pull weeds in the school garden. Some of the plants can hurt her hands. She should ___ the gloves before touching the plants.",
    opts: ["put on", "take off", "put away", "hand back"], ans: 0, tag: "put on",
    why: "戴上手套可以保護手，碰植物前要先 put on the gloves。put away 是收起，hand back 是交還，這兩個動作都無法讓她戴著手套做事。"
  },
  {
    q: "Our class wrote a short play. Our parents will watch us act in the school hall on Friday. We'll ___ the play for them.",
    opts: ["put on", "read about", "wait for", "put away"], ans: 0, tag: "put on",
    why: "全班寫了一齣戲，週五要在禮堂演給家長看。put on a play 是演出戲劇。read about the play 則是閱讀跟這齣戲有關的資料。"
  },
  {
    q: "A loud sound woke Ken on the bus. He looked out the window. The bus was already three stops past his. Ken ___ on the way and missed his stop.",
    opts: ["fell asleep", "stayed awake", "looked outside", "got off"], ans: 0, tag: "fall asleep",
    why: "woke Ken 表示他被聲響吵醒，原先在睡覺，所以用 fell asleep。stayed awake 是一直醒著，也無法解釋他為何被吵醒。"
  },
  {
    q: "The bus stop moved last week. The new sign says that all buses now stop across the street. Buses ___ stop here.",
    opts: ["no longer", "still", "often", "sometimes"], ans: 0, tag: "no longer",
    why: "站牌搬到街道另一邊，這裡以前可以搭車，現在已經不停靠。no longer 表示「不再」。still 則表示現在依然停靠。"
  },
  {
    q: "Nina drew a rabbit on a bag. Her sister copied the same rabbit onto another bag, using the same size but a different color. The second picture ___ the first one.",
    opts: ["is similar to", "is larger than", "is smaller than", "is the same color as"], ans: 0, tag: "be similar to",
    why: "兩幅圖畫的是同一隻兔子，大小也一樣，只有顏色不同，所以說 is similar to。尺寸一樣排除比較大小，顏色不同排除 the same color as。"
  },
  {
    q: "The sign says that children under 12 can't join the evening tour. You must be ___ 12 years old to join.",
    opts: ["at least", "less than", "more than", "just under"], ans: 0, tag: "at least",
    why: "under 12 指未滿 12 歲。年滿 12 歲就符合門檻，所以用 at least 12。more than 12 會把剛滿 12 歲的人也排除。"
  },
  {
    q: "The walk to the river takes 20 minutes when the path is clear. Today there is work on the path, and the walk can't be quicker than usual. We should leave ___ 20 minutes before we need to be there.",
    opts: ["at least", "just under", "less than", "no more than"], ans: 0, tag: "at least",
    why: "一般要走 20 分鐘，施工時不會更快，因此 20 分鐘是最少要留的時間。no more than 20 則把 20 分鐘當作上限。"
  },
  {
    q: "Leo took a group photo with a large tree in front of the camera. He did it ___. He wanted the leaves to cover the bright lights behind the group.",
    opts: ["on purpose", "by mistake", "in a hurry", "for the first time"], ans: 0, tag: "on purpose",
    why: "Leo 想利用樹葉擋住強光，是事先想好的做法。on purpose 表示有意為之，by mistake 則表示做錯了或弄錯了。"
  },
  {
    q: "Dad says the music is too loud, but he wants to finish hearing the song. Please ___ the volume a little.",
    opts: ["turn down", "turn up", "turn off", "turn on"], ans: 0, tag: "turn down",
    why: "爸爸想繼續聽，只需要小聲一點，所以用 turn down the volume。turn off 是關掉，這樣就聽不到歌曲了。"
  },
  {
    q: "May asked Dan to join her team. He thanked her and said he was already on another team. Dan had to ___ her offer.",
    opts: ["turn down", "take up", "talk about", "ask for"], ans: 0, tag: "turn down",
    why: "Dan 已經在別隊，婉拒了 May 的邀請。turn down an offer 是拒絕提議，take up an offer 則是接受提議。"
  },
  {
    q: "No clean cups were left at the drink stand. When we ___ cups, we asked people to bring their own.",
    opts: ["ran out of", "put away", "cared for", "set out"], ans: 0, tag: "run out of",
    why: "No clean cups were left 說明杯子已經用光。ran out of cups 就是沒有剩下的杯子。put away 是把杯子收好，收好之後仍有杯子可用。"
  },
  {
    q: "We need five more minutes to finish the game, but we have to leave the gym at one. It is 12:59 now. We are about to ___ time.",
    opts: ["run out of", "make up for", "find more", "save more"], ans: 0, tag: "run out of",
    why: "離開時間只剩一分鐘，還要五分鐘才做得完，所以快沒時間了。run out of time 是時間用完，find more time 是找到更多時間。"
  },
  {
    q: "We watched the plane pass the control tower. A moment later it was in the air. We saw it ___ from the runway.",
    opts: ["take off", "come back", "land again", "slow down"], ans: 0, tag: "take off",
    why: "飛機接著已經在空中，離開跑道的動作叫 take off。land 則是回到地面的降落動作。"
  },
  {
    q: "A small sticker covered the price on the box. I wanted to see the price, so I ___ the sticker.",
    opts: ["took off", "put on", "pressed down", "wrote on"], ans: 0, tag: "take off",
    why: "貼紙擋住價格，要看清楚就把它取下。take off 可指脫衣，也可指取下附在表面的東西。press down the sticker 只會把貼紙壓得更緊。"
  }
);
