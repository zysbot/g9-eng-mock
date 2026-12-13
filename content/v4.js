// 第四冊（八下）比較級與最高級、as...as、連綴動詞、感官動詞、使役動詞、情態副詞、反身代名詞、不定代名詞、if 條件句、not only...but also
module.exports = {
  vol: 4,
  label: "第四冊（八下）",
  focus: "比較級與最高級、連綴動詞、感官與使役動詞、反身代名詞、if 條件句",
  phrase: [
    { q: "This bag is not as ___ as that one. I'll take the cheaper one.", opts: ["expensive", "more expensive", "most expensive", "expensiver"], ans: 0, tag: "as...as", why: "as...as 中間一定放原級形容詞。not as expensive as 就是「沒有…那麼貴」。" },
    { q: "Of all the dishes on the table, the fish soup smells ___.", opts: ["the best","more good","goodest","well"], ans: 0, tag: "最高級", why: "Of all... 表示三者以上比較，用最高級 the best。smell 是連綴動詞，後面本來該接形容詞，但 best 是 good 的最高級，形容詞用法成立。" },
    { q: "My father ___ in the park than I do. He takes only ten minutes to finish two rounds.", opts: ["runs faster","runs fastest","runs fast","runs more fast"], ans: 0, tag: "副詞比較級", why: "than I do 表示兩人比較跑步速度。fast 的比較級直接加 er。" },
    { q: "The movie made me ___ . I couldn't stop my tears.", opts: ["cry", "to cry", "crying", "cried"], ans: 0, tag: "使役動詞 make", why: "主動句 made me cry 表示電影讓我哭。make + 人 + 原形動詞。若改成被動，會寫 I was made to cry。" },
    { q: "I heard someone ___ my name, so I turned around.", opts: ["call", "to call", "called", "calls"], ans: 0, tag: "感官動詞", why: "感官動詞 hear / see / feel / watch 後面接原形動詞（看到完整動作）或 V-ing（正在進行）。to call 不行。" },
    { q: "Help ___ to some fruit. There's plenty.", opts: ["yourself", "you", "yours", "myself"], ans: 0, tag: "反身代名詞", why: "Help yourself (to) 是請人自己取用的固定說法。對方是 you，反身代名詞用 yourself。" },
    { q: "I need two baskets. One is for apples and the ___ is for oranges.", opts: ["other","another","others","else"], ans: 0, tag: "one … the other", why: "明確的兩個籃子中，先提一個，再用 the other 指另一個。" },
    { q: "If it ___ tomorrow, we will put off the game.", opts: ["rains","will rain","rained","raining"], ans: 0, tag: "if 條件句", why: "if 條件句講未來，if 子句用現在簡單式，主句才用 will。這是最常考的時態陷阱。" },
    { q: "Please speak more ___. I can’t follow you.", opts: ["slowly","slowness","slowed","slowly enough of"], ans: 0, tag: "副詞比較級", why: "more slowly 表示「更慢地」，修飾 speak。" },
    { q: "A cold wind came through the open door, so Bo ___ his coat before going out.", opts: ["put on","took off","put away","sold"], ans: 0, tag: "put on", why: "出門前遇到冷風，Bo 要先把外套穿上。took off 是脫掉，put away 是把外套收好。" },
    { q: "My little sister made this card by ___.", opts: ["herself","hers","her","she"], ans: 0, tag: "反身代名詞", why: "by herself 在這句表示「自己完成」。用她的反身代名詞 herself，前面是 by。" },
    { q: "The baby fell ___ while his mother was singing.", opts: ["asleep", "sleep", "sleepy", "sleeping"], ans: 0, tag: "fall asleep", why: "fall asleep 是「睡著」，asleep 是形容詞。fall 在這裡是連綴動詞，所以不能接動詞 sleep。" },
    { q: "Running every day keeps me ___ .", opts: ["healthy", "health", "healthily", "to health"], ans: 0, tag: "keep + 形容詞", why: "keep someone + 形容詞 表示「使某人保持某狀態」，要用形容詞 healthy。health 是名詞。" },
    { q: "Tim practiced every day before the race. Of the three brothers, he worked the ___.", opts: ["hardest","harder","hard","more hard"], ans: 0, tag: "副詞最高級", why: "the 加上 hard 的最高級 hardest，表示三人中練得最努力。" },
    { q: "Our room was cold. Dad wanted to keep it ___, so he closed the window.", opts: ["warm","warmly","warmth","warming"], ans: 0, tag: "keep + 受詞 + 形容詞", why: "keep it warm 是讓房間保持溫暖。warm 在這裡描述 it 的狀態。" },
    { q: "My grandfather is ___ able to climb stairs easily.", opts: ["no longer", "no more", "not longer", "any more"], ans: 0, tag: "no longer", why: "no longer 表示「不再」。這裡放在 is 後面。也可以寫 My grandfather isn’t able to climb stairs easily anymore." },
    { q: "This phone case is ___ to mine, but the color is different.", opts: ["similar", "same", "alike", "like"], ans: 0, tag: "be similar to", why: "be similar to 是「和…相似」的固定用法。" },
    { q: "This new desk costs $1,000. I have only $800. I need ___ $200 more.", opts: ["at least","no more of","in least","by most"], ans: 0, tag: "at least", why: "還差 200 元才付得出桌子的價格。at least 就是至少，200 元是下限。" },
    { q: "The cup slipped out of Bo’s hand. “It was an accident. I didn’t do it ___,” he said.", opts: ["on purpose","at first","for a living","from then on"], ans: 0, tag: "on purpose", why: "杯子從手裡滑落，是意外，所以說他並非故意。at first 說的是先後，無法表達有沒有故意。" }
  ],
  grammar: [
    { q: "My new phone is ___ than my old one.", opts: ["lighter", "light", "lightest", "more light"], ans: 0, tag: "比較級", why: "有 than 就要用比較級。light 是單音節字，直接加 -er 變 lighter，不加 more。" },
    { q: "This is ___ restaurant in our town.", opts: ["the most popular", "more popular", "popular", "most popularer"], ans: 0, tag: "最高級", why: "in our town 表示範圍，用最高級；popular 是三音節字，要用 the most popular。" },
    { q: "Your idea sounds ___ . Let's try it.", opts: ["great","greatly","to be great","greatness"], ans: 0, tag: "連綴動詞", why: "sound / look / taste / smell / feel 是連綴動詞，後面接形容詞，不接副詞。" },
    { q: "The teacher had us ___ the classroom after the party.", opts: ["clean","to clean","cleans","cleaned"], ans: 0, tag: "使役動詞 have", why: "have someone + 原形動詞 表示「要某人做某事」。記 make / let / have 都接原形。" },
    { q: "I saw him ___ into the convenience store a minute ago.", opts: ["go", "to go", "went", "goes"], ans: 0, tag: "感官動詞", why: "see someone + 原形動詞，表示看到整個動作發生。going 也可以，但 to go 和過去式都不行。" },
    { q: "She hurt ___ when she was cutting the onions.", opts: ["herself", "her", "hers", "she"], ans: 0, tag: "反身代名詞", why: "切洋蔥的是 she，受傷的也是自己，因此用 herself。her 會指另一個女性，或放在名詞前表示「她的」。" },
    { q: "___ of the students in my class likes the new seat plan.", opts: ["None", "No one of", "Any", "Both"], ans: 0, tag: "不定代名詞", why: "none of + 複數名詞 表示「沒有一個」，動詞可用單數 likes。no one 不能接 of。" },
    { q: "If you ___ now, you will catch the last train.", opts: ["leave", "will leave", "left", "leaving"], ans: 0, tag: "if 條件句", why: "if 子句用現在式 leave，主句用 will。兩邊都放 will 是最常見的錯誤。" },
    { q: "I solved problem A in one minute. Problem B took me ten minutes, and I still needed help. For me, problem B was ___.", opts: ["more difficult than problem A","easier than problem A","just as easy as problem A","the only one I could solve alone"], ans: 0, tag: "比較級與語意", why: "兩題都由同一個人作答。A 一分鐘就解決，B 用了十分鐘還要人幫，因此 B 較難。最後一項說能獨立解出 B，也和 still needed help 衝突。" },
    { q: "If she ___ hard, she will pass the exam.", opts: ["studies", "study", "studied", "will study"], ans: 0, tag: "if 條件句", why: "if 子句用現在式，主詞 she 是第三人稱單數，動詞加 s → studies。" },
    { q: "The coffee smells ___ , but it tastes bitter.", opts: ["good", "well", "nicely", "badly"], ans: 0, tag: "連綴動詞", why: "smell 是連綴動詞，後面要接形容詞 good，不能接副詞 well。" },
    { q: "Let the children ___ in the yard for a while.", opts: ["play", "to play", "playing", "played"], ans: 0, tag: "使役動詞 let", why: "let someone + 原形動詞，表示「讓某人做某事」。" },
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
        { opts: ["Many people probably brought their own cups","The stand did not sell many drinks that day","Almost every buyer used a new paper cup","The sign asked students to buy extra cups"], ans: 0, tag: "結果與證據", why: "賣了一百杯，使用過的紙杯卻很少。對照自帶杯的告示，最合理的推論是許多人自備杯子。probably 保留這是推論。" }
      ]
    },
    {
      title: "選社團",
      passage: "Our school has two new clubs this year: the Robot Club and the Baking Club. The Robot Club meets twice a week, and it is __1__ popular than the Baking Club among boys. If you __2__ good with your hands, the Baking Club might suit you better. My friend Amy joined both at first, but she __3__ it hard to do everything, so she chose baking in the end. \"If I __4__ more free time next semester, I will join the Robot Club too,\" she told me, \"but one club is enough for now.\"",
      items: [
        { opts: ["more", "most", "as", "so"], ans: 0, tag: "比較級", why: "後面有 than，用比較級；popular 是多音節字，比較級要加 more。" },
        { opts: ["are","is","be","will be"], ans: 0, tag: "if 條件句", why: "if 子句描述現在的事實，用現在式；主詞 you 用 are。" },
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
        { q: "Which coat is the lightest?", opts: ["Snow Light.", "City Walker.", "Mountain Pro.", "They are the same."], ans: 0, tag: "比較資訊", why: "Snow Light 400 g，比 650 g 和 900 g 都輕。lightest 就是最輕。" },
        { q: "Mia wants a coat for rainy days, but she doesn't want to pay more than $2,000. Which should she buy?", opts: ["City Walker.", "Snow Light.", "Mountain Pro.", "None of them."], ans: 0, tag: "條件篩選", why: "要防水又要兩千以內：A 不防水，C 要三千五，只有 B（$1,800，waterproof）符合兩個條件。" },
        { q: "Why does Ruby think Mountain Pro is worth the price?", opts: ["Because she hikes every month.", "Because it is the lightest.", "Because it is on sale.", "Because it has two pockets."], ans: 0, tag: "理解原因", why: "她說 I hike every month, so it is worth the price。口袋是 B 的特點。" }
      ]
    },
    {
      title: "三張卡片與螞蟻",
      passage: "A science club put a little sugar on three cards. The cards were the same size. The students put the cards near three different ants’ homes and watched for ten minutes.\n\nCard A: Under a tree. 18 ants came.\nCard B: Under a small roof. 16 ants came.\nCard C: In the open sun. 4 ants came.\n\nBo: Ants must like dark places better.\nIvy: We put the cards near different homes. What if there were fewer ants near Card C at the start?\nBo: Good point. Next time let’s use two cards near each home. One card can be in the sun and one can be under a roof.",
      items: [
        { q: "Where did the fewest ants come to the card?", opts: ["In the open sun.","Under a small roof.","Under a tree.","The number was the same in all places."], ans: 0, tag: "比較觀察數字", why: "三個地方分別有 18、16、4 隻。4 隻的卡片在太陽下。" },
        { q: "Why does Ivy mention the ants’ homes?", opts: ["The cards may have started out near different numbers of ants.","The ants moved their homes after the test.","The club did not find all three cards after the test.","The homes kept all of the cards out of the sun."], ans: 0, tag: "理解反問", why: "三張卡靠著不同蟻窩。若其中一個蟻窩原本螞蟻就少，四隻這個結果也可能來自起點不同，不能只歸因於日照。" },
        { q: "What do they plan to change in the next test?", opts: ["Put one card in the sun and one in the shade near each home.","Use one card near each home and put all the cards in the sun.","Put two cards under a roof near the home with the most ants.","Use the same three places but put less sugar on the sunny card."], ans: 0, tag: "理解改良方案", why: "Bo 建議每個蟻窩旁都放兩張卡，一張日照、一張有遮蔽。這樣同一個蟻窩能比較兩種環境。其他做法沒有做到每個蟻窩同時有兩個條件。" }
      ]
    },
    {
      title: "一封道歉信",
      passage: "Dear Mr. Huang,\n\nI am writing to say sorry. Yesterday afternoon, my friends and I were playing baseball behind the school. I hit the ball too hard, and it broke the window of your car. I didn't tell you right away because I was afraid. My mother said that running away makes a small problem bigger, and she was right.\n\nI will pay for the window myself. I have three thousand dollars from Chinese New Year. If it is not enough, I will wash cars on weekends until I pay it all back.\n\nI am also sorry about playing so close to the parking lot. We will move to the far side of the playground from now on.\n\nYours truly,\nChen Wei",
      items: [
        { q: "Why didn't Chen Wei tell Mr. Huang at once?", opts: ["He was afraid.", "He didn't know whose car it was.", "His mother told him not to.", "He didn't see the window break."], ans: 0, tag: "理解原因", why: "信裡寫 I didn't tell you right away because I was afraid。媽媽其實是叫他不要逃避。" },
        { q: "When will Chen Wei start washing cars?", opts: ["Only if his own three thousand dollars does not cover the window.", "Every weekend from now on, whatever the window costs.", "As soon as Mr. Huang asks him to pay for the window.", "After the games move to the far side of the playground."], ans: 0, tag: "if 條件句", why: "信裡是 If it is not enough, I will wash cars on weekends——洗車是「錢不夠才會發生」的備案，不是已經決定要做的事。黃先生沒有要求他，球賽改地點也和賠錢無關。" },
        { q: "What is Chen Wei's main purpose in this letter?", opts: ["To say sorry and offer to pay.", "To ask for money.", "To invite Mr. Huang to a game.", "To explain the rules of baseball."], ans: 0, tag: "主旨", why: "全信兩個重點：道歉與賠錢。問 main purpose 要看整體，不是只看某一句。" }
      ]
    },
    {
      title: "露營意外",
      passage: "Last month, our family went camping in the mountains. It was much colder than our last camping trip. While my father was setting up the tent, my little brother hurt himself on a sharp rock. He cried loudly, and my mother ran over at once. Luckily, the cut was not deep. My father said we could go back to the car. Dad helped him walk there. We also learned that it's smarter to wear shoes, not sandals, around the campsite. The next morning, my brother looked much happier than the night before. He told everyone, \"I will be more careful next time, but I still want to come camping again!\"",
      gloss: "sandals 涼鞋；campsite 營地",
      items: [
        { q: "What happened to the little brother?", opts: ["He hurt himself on a rock.", "He got lost in the mountains.", "He fell into the river.", "He caught a cold."], ans: 0, tag: "找細節", why: "文章寫 my little brother hurt himself on a sharp rock。" },
        { q: "What did the family learn from this trip?", opts: ["It's safer to wear shoes at the campsite.", "It's better to camp in summer.", "Sandals keep feet warmer.", "Tents are too heavy to carry."], ans: 0, tag: "理解原因", why: "文章說 it's smarter to wear shoes, not sandals, around the campsite。" },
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
    "why": "改用舊報紙是因為紙用完了。run out of 後面接用光的東西。",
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
        "why": "最後一句說交到朋友，作者很開心。felt 後面描述心情要用形容詞 happy。"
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
        "why": "看讀對的人數，27 比 24 和 8 都多。字最大的是 C，讀對人數最多的是 B。",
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
        "why": "C 的字是 B 的兩倍大，但 B 多了三人讀對。注意題目是從 B 的角度比較。",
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

module.exports.phrase.push({"q": "Take your wet shoes ___ before you walk on the clean floor.", "opts": ["off", "over", "after", "alongside"], "ans": 0, "tag": "take off", "why": "要保護乾淨地板，先把濕鞋脫掉。take your shoes off 也可以說 take off your shoes。"});
module.exports.phrase.push({"q": "The two pictures look almost the same. This one is very similar ___ that one.", "opts": ["to", "for", "into", "with"], "ans": 0, "tag": "similar to", "why": "similar to 表示跟某物相似。若用 the same，搭配的是 as。"});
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
      "why": "前一句是八人能讀較大張。Only four 補上另一張的結果，所以是四人能讀較小張。"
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
        "The temperature outside was the same on both days.",
        "The room cooled more quickly than on Tuesday."
      ],
      "ans": 0,
      "tag": "區分觀察與推論",
      "why": "週三只開窗，十分鐘後幾乎沒有變化。文章沒有測量兩天的外面氣溫，也沒有說風扇使房間變熱。"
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
      "why": "這裡是下次的計畫。主句用 will keep，if 子句用現在式 want。"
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
        "Helping at the gym.",
        "Both plans.",
        "Neither plan."
      ],
      "ans": 0,
      "tag": "計算符合時限的安排",
      "why": "圖書館 11:30 結束再走五分鐘，11:35 到家。體育館 11:20 可走，再走二十分鐘是 11:40，已過時限。"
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
      "why": "體育館到家需要二十分鐘，從 11:35 倒推，最遲要在 11:15 離開。晚離開、走更久或提早到家，都會讓原本的時間限制更難達成。"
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
        "Sign A had different words from sign B.",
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
