// 第四冊（八下）比較級與最高級、as...as、連綴動詞、感官動詞、使役動詞、情態副詞、反身代名詞、不定代名詞、if 條件句、not only...but also
module.exports = {
  vol: 4,
  label: "第四冊（八下）",
  focus: "比較級與最高級、連綴動詞、感官與使役動詞、反身代名詞、if 條件句",
  phrase: [
    { q: "This bag is not as ___ as that one. I'll take the cheaper one.", opts: ["expensive", "more expensive", "most expensive", "expensiver"], ans: 0, tag: "as...as", why: "as...as 中間一定放原級形容詞。not as expensive as 就是「沒有…那麼貴」。" },
    { q: "Of all the dishes on the table, the fish soup smells ___.", opts: ["the best", "better", "good", "well"], ans: 0, tag: "最高級", why: "Of all... 表示三者以上比較，用最高級 the best。smell 是連綴動詞，後面本來該接形容詞，但 best 是 good 的最高級，形容詞用法成立。" },
    { q: "My father used ___ in the park every morning, but now he swims instead.", opts: ["to run", "to running", "running", "run"], ans: 0, tag: "used to V", why: "used to + 原形動詞 是「過去習慣（現在已不再）」。be used to + V-ing 才是「習慣於」，意思不同。" },
    { q: "The movie made me ___ . I couldn't stop my tears.", opts: ["cry", "to cry", "crying", "cried"], ans: 0, tag: "使役動詞 make", why: "使役動詞 make / let / have 後面接原形動詞。只有 get 用 get someone to V。" },
    { q: "I heard someone ___ my name, so I turned around.", opts: ["call", "to call", "called", "calls"], ans: 0, tag: "感官動詞", why: "感官動詞 hear / see / feel / watch 後面接原形動詞（看到完整動作）或 V-ing（正在進行）。to call 不行。" },
    { q: "Help ___ to some fruit. There's plenty.", opts: ["yourself", "you", "yours", "myself"], ans: 0, tag: "反身代名詞", why: "Help yourself (to) 是請人自己取用的固定說法。對方是 you，反身代名詞用 yourself。" },
    { q: "She is not only a singer ___ also a writer.", opts: ["but", "and", "or", "so"], ans: 0, tag: "not only...but also", why: "固定句型 not only A but also B，中間只能是 but。" },
    { q: "If it ___ tomorrow, we will put off the game.", opts: ["rains", "will rain", "rained", "is raining"], ans: 0, tag: "if 條件句", why: "if 條件句講未來，if 子句用現在簡單式，主句才用 will。這是最常考的時態陷阱。" },
    { q: "Please speak more ___ . I can't follow you.", opts: ["slowly", "slow", "slower", "slowest"], ans: 0, tag: "情態副詞", why: "修飾動詞 speak 要用副詞 slowly；比較的 more 放在 slowly 前面。slow 是形容詞。" },
    { q: "He put ___ his coat because the wind was strong.", opts: ["on", "off", "out", "away"], ans: 0, tag: "put on", why: "put on 是「穿上」。take off 才是脫下，put out 是撲滅，put away 是收起來。" },
    { q: "I have two pens. One is blue, and the ___ is black.", opts: ["other", "another", "others", "else"], ans: 0, tag: "不定代名詞", why: "只有兩個，一個是 one，另一個特定的那個用 the other。another 用在三者以上的「再一個」。" },
    { q: "The baby fell ___ while his mother was singing.", opts: ["asleep", "sleep", "sleepy", "sleeping"], ans: 0, tag: "fall asleep", why: "fall asleep 是「睡著」，asleep 是形容詞。fall 在這裡是連綴動詞，所以不能接動詞 sleep。" },
    { q: "Running every day keeps me ___ .", opts: ["healthy", "health", "healthily", "to health"], ans: 0, tag: "keep + 形容詞", why: "keep someone + 形容詞 表示「使某人保持某狀態」，要用形容詞 healthy。health 是名詞。" },
    { q: "Of the three brothers, Tim works ___ .", opts: ["the hardest", "harder", "hard", "more hard"], ans: 0, tag: "副詞最高級", why: "三人以上比較用最高級；hard 當副詞的最高級是 the hardest，不是 most hard。" },
    { q: "It took me a while to get used ___ wearing glasses.", opts: ["to", "for", "with", "at"], ans: 0, tag: "get used to", why: "get used to + 名詞或動名詞 是「漸漸習慣於」，跟 used to + 原形動詞（過去習慣）意思不同，要分清楚。" },
    { q: "My grandfather is ___ able to climb stairs easily.", opts: ["no longer", "no more", "not longer", "any more"], ans: 0, tag: "no longer", why: "no longer 放在 be 動詞後面，表示「不再」。not...any more 則是把 not 放在一般動詞前、any more 放句尾。" },
    { q: "This phone case is ___ to mine, but the color is different.", opts: ["similar", "same", "alike", "like"], ans: 0, tag: "be similar to", why: "be similar to 是「和…相似」的固定用法。" },
    { q: "You should sleep ___ eight hours a night.", opts: ["at least", "at most", "at all", "in least"], ans: 0, tag: "at least", why: "at least 是「至少」。at most 是「至多」，意思相反。" },
    { q: "He didn't break the vase ___ ; it was an accident.", opts: ["on purpose", "in purpose", "with purpose", "by purpose"], ans: 0, tag: "on purpose", why: "on purpose 是「故意地」。" }
  ],
  grammar: [
    { q: "My new phone is ___ than my old one.", opts: ["lighter", "light", "lightest", "more light"], ans: 0, tag: "比較級", why: "有 than 就要用比較級。light 是單音節字，直接加 -er 變 lighter，不加 more。" },
    { q: "This is ___ restaurant in our town.", opts: ["the most popular", "more popular", "popular", "most popularer"], ans: 0, tag: "最高級", why: "in our town 表示範圍，用最高級；popular 是三音節字，要用 the most popular。" },
    { q: "Your idea sounds ___ . Let's try it.", opts: ["great", "greatly", "to be great", "greater"], ans: 0, tag: "連綴動詞", why: "sound / look / taste / smell / feel 是連綴動詞，後面接形容詞，不接副詞。" },
    { q: "The teacher had us ___ the classroom after the party.", opts: ["clean", "to clean", "cleaning", "cleaned"], ans: 0, tag: "使役動詞 have", why: "have someone + 原形動詞 表示「要某人做某事」。記 make / let / have 都接原形。" },
    { q: "I saw him ___ into the convenience store a minute ago.", opts: ["go", "to go", "went", "goes"], ans: 0, tag: "感官動詞", why: "see someone + 原形動詞，表示看到整個動作發生。going 也可以，但 to go 和過去式都不行。" },
    { q: "She hurt ___ when she was cutting the onions.", opts: ["herself", "her", "hers", "she"], ans: 0, tag: "反身代名詞", why: "主詞和受詞是同一人時，受詞用反身代名詞 herself。" },
    { q: "___ of the students in my class likes the new seat plan.", opts: ["None", "No one of", "Any", "Both"], ans: 0, tag: "不定代名詞", why: "none of + 複數名詞 表示「沒有一個」，動詞可用單數 likes。no one 不能接 of。" },
    { q: "If you ___ now, you will catch the last train.", opts: ["leave", "will leave", "left", "leaving"], ans: 0, tag: "if 條件句", why: "if 子句用現在式 leave，主句用 will。兩邊都放 will 是最常見的錯誤。" },
    { q: "This math problem is ___ than that one.", opts: ["more difficult", "difficulter", "most difficult", "more difficulter"], ans: 0, tag: "多音節比較級", why: "difficult 是三音節以上的形容詞，比較級要加 more，不能直接加 -er。" },
    { q: "If she ___ hard, she will pass the exam.", opts: ["studies", "study", "studied", "will study"], ans: 0, tag: "if 條件句", why: "if 子句用現在式，主詞 she 是第三人稱單數，動詞加 s → studies。" },
    { q: "The coffee smells ___ , but it tastes bitter.", opts: ["good", "well", "nicely", "badly"], ans: 0, tag: "連綴動詞", why: "smell 是連綴動詞，後面要接形容詞 good，不能接副詞 well。" },
    { q: "Let the children ___ in the yard for a while.", opts: ["play", "to play", "playing", "played"], ans: 0, tag: "使役動詞 let", why: "let someone + 原形動詞，表示「讓某人做某事」。" }
  ],
  cloze: [
    {
      title: "兩家飲料店",
      passage: "There are two drink stores near my school. The one on the left is __1__ than the other, but its bubble tea tastes __2__ . Most students go there after class. The other store is cheaper, and it never makes you __3__ more than five minutes. Last week I tried both. If you ask me which one is better, I will say the busy one. Good drinks are worth the wait, __4__ the line is long.",
      items: [
        { opts: ["smaller", "small", "smallest", "more small"], ans: 0, tag: "比較級", why: "有 than 用比較級；small 是單音節，加 -er 變 smaller。" },
        { opts: ["better", "well", "best", "more good"], ans: 0, tag: "連綴動詞 + 比較級", why: "taste 是連綴動詞接形容詞，而此處有隱含的比較（跟另一家比），用 good 的比較級 better。" },
        { opts: ["wait", "to wait", "waiting", "waited"], ans: 0, tag: "使役動詞 make", why: "make you + 原形動詞 wait。make 後面不接 to V。" },
        { opts: ["even if", "so", "because", "but"], ans: 0, tag: "連接詞", why: "「就算排很長也值得」用 even if。because 會變成因為排隊才值得，邏輯不通。" }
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
      title: "少用塑膠",
      passage: "Plastic bags are cheap and light, so people use __1__ every day. But they do not break down easily. Scientists say if we __2__ using so much plastic, there will be more plastic than fish in the ocean by 2050. The good news is that small changes help. Bring your own bag, and it will keep you __3__ money, too. Not only stores __4__ also schools in Taiwan now ask people to bring their own cups.",
      items: [
        { opts: ["them", "it", "they", "themselves"], ans: 0, tag: "代名詞", why: "指前面的 plastic bags（複數），當動詞 use 的受詞，所以用受格 them。" },
        { opts: ["keep", "will keep", "kept", "keeping"], ans: 0, tag: "if 條件句", why: "if 子句用現在簡單式 keep，主句才用 will。另外 keep 後面接動名詞 using。" },
        { opts: ["saving", "save", "to save", "saved"], ans: 0, tag: "keep + V-ing", why: "keep someone + V-ing 表示「讓某人持續做某事」，這裡是持續省錢。" },
        { opts: ["but", "and", "or", "so"], ans: 0, tag: "not only...but also", why: "固定句型 not only A but also B。注意這裡 A 和 B 是兩個名詞（stores / schools）。" }
      ]
    },
    {
      title: "選社團",
      passage: "Our school has two new clubs this year: the Robot Club and the Baking Club. The Robot Club meets twice a week, and it is __1__ popular than the Baking Club among boys. If you __2__ good with your hands, the Baking Club might suit you better. My friend Amy joined both at first, but she __3__ it hard to do everything, so she chose baking in the end. \"If I __4__ more free time next semester, I will join the Robot Club too,\" she told me, \"but one club is enough for now.\"",
      items: [
        { opts: ["more", "most", "as", "so"], ans: 0, tag: "比較級", why: "後面有 than，用比較級；popular 是多音節字，比較級要加 more。" },
        { opts: ["are", "is", "were", "will be"], ans: 0, tag: "if 條件句", why: "if 子句描述現在的事實，用現在式；主詞 you 用 are。" },
        { opts: ["found", "finds", "was found", "finding"], ans: 0, tag: "過去式不規則", why: "整段在講過去的事，find 的過去式是不規則變化 found。" },
        { opts: ["have", "has", "had", "having"], ans: 0, tag: "if 條件句", why: "if 子句用現在式，主詞 I 用原形 have；主句 will join 才用未來式 will。" }
      ]
    }
  ],
  reading: [
    {
      title: "三款外套比較",
      passage: "Winter Sale — Three Coats\n\nA. Snow Light — $1,200. Weight: 400 g. Warm enough for Taipei winter. Not for rain.\nB. City Walker — $1,800. Weight: 650 g. Waterproof. Two big pockets.\nC. Mountain Pro — $3,500. Weight: 900 g. Waterproof and the warmest of the three. Good for high mountains.\n\nCustomer notes:\n\"B is heavier than A, but I don't mind. The pockets are useful.\" — Ming\n\"C is the most expensive one, but I hike every month, so it is worth the price.\" — Ruby\n\"A looks the best, and it is also the cheapest. I only walk to the MRT.\" — Jack",
      items: [
        { q: "Which coat is the lightest?", opts: ["Snow Light.", "City Walker.", "Mountain Pro.", "They are the same."], ans: 0, tag: "比較資訊", why: "Snow Light 400 g，比 650 g 和 900 g 都輕。lightest 就是最輕。" },
        { q: "Mia wants a coat for rainy days, but she doesn't want to pay more than $2,000. Which should she buy?", opts: ["City Walker.", "Snow Light.", "Mountain Pro.", "None of them."], ans: 0, tag: "條件篩選", why: "要防水又要兩千以內：A 不防水，C 要三千五，只有 B（$1,800，waterproof）符合兩個條件。" },
        { q: "Why does Ruby think Mountain Pro is worth the price?", opts: ["Because she hikes every month.", "Because it is the lightest.", "Because it is on sale.", "Because it has two pockets."], ans: 0, tag: "理解原因", why: "她說 I hike every month, so it is worth the price。口袋是 B 的特點。" }
      ]
    },
    {
      title: "紅火蟻",
      passage: "Red fire ants are small, but they are among the most dangerous ants in the world. They came to Taiwan about twenty years ago, probably in boxes from other countries. Now they live in parks, farms, and even school playgrounds.\n\nIf you touch their nest, hundreds of ants will come out at once. Their bite feels like fire, and your skin may swell for days. Some people feel dizzy or sick after many bites.\n\nWhat should you do? First, don't step on the nest. It looks like a small hill of soft soil. If an ant bites you, wash the place with water and keep it clean. Don't break the skin, or it may get worse. If you feel dizzy, see a doctor right away.\n\nFarmers in the south say fire ants are harder to kill than other ants, because one nest can have more than one queen.",
      items: [
        { q: "How did red fire ants come to Taiwan?", opts: ["Probably in boxes from other countries.", "They have always lived here.", "Farmers brought them in.", "They flew from the south."], ans: 0, tag: "找細節", why: "第一段寫 probably in boxes from other countries。probably 表示是推測，但那就是文章給的答案。" },
        { q: "What does a fire ant nest look like?", opts: ["A small hill of soft soil.", "A hole in a tree.", "A pile of leaves.", "A hard black ball."], ans: 0, tag: "找細節", why: "第三段寫 It looks like a small hill of soft soil。這類細節題答案通常就在 looks like 後面。" },
        { q: "Why are fire ants hard to kill?", opts: ["One nest may have several queens.", "They can fly very fast.", "They live under water.", "They only come out at night."], ans: 0, tag: "理解原因", why: "最後一段說 one nest can have more than one queen，所以殺不完。" }
      ]
    },
    {
      title: "一封道歉信",
      passage: "Dear Mr. Huang,\n\nI am writing to say sorry. Yesterday afternoon, my friends and I were playing baseball behind the school. I hit the ball too hard, and it broke the window of your car. I didn't tell you right away because I was afraid. My mother said that running away makes a small problem bigger, and she was right.\n\nI will pay for the window myself. I have saved three thousand dollars from my Chinese New Year money. If it is not enough, I will wash cars on weekends until I pay it all back.\n\nI am also sorry that we played so close to the parking lot. We will move to the far side of the playground from now on.\n\nYours truly,\nChen Wei",
      items: [
        { q: "Why didn't Chen Wei tell Mr. Huang at once?", opts: ["He was afraid.", "He didn't know whose car it was.", "His mother told him not to.", "He didn't see the window break."], ans: 0, tag: "理解原因", why: "信裡寫 I didn't tell you right away because I was afraid。媽媽其實是叫他不要逃避。" },
        { q: "What will Chen Wei do if his money is not enough?", opts: ["Wash cars on weekends.", "Ask his mother to pay.", "Sell his baseball glove.", "Move to another school."], ans: 0, tag: "找細節", why: "If it is not enough, I will wash cars on weekends。注意 if 條件句後面才是他的做法。" },
        { q: "What is Chen Wei's main purpose in this letter?", opts: ["To say sorry and offer to pay.", "To ask for money.", "To invite Mr. Huang to a game.", "To explain the rules of baseball."], ans: 0, tag: "主旨", why: "全信兩個重點：道歉與賠錢。問 main purpose 要看整體，不是只看某一句。" }
      ]
    },
    {
      title: "露營意外",
      passage: "Last month, our family went camping in the mountains. It was the coldest night we had ever had outside. While my father was setting up the tent, my little brother hurt himself on a sharp rock. He cried loudly, and my mother ran over at once. Luckily, the cut was not deep. My father said the best thing to do was to clean it and cover it with a bandage. We also learned that it's smarter to wear shoes, not sandals, around the campsite. The next morning, my brother looked much happier than the night before. He told everyone, \"I will be more careful next time, but I still want to come camping again!\"",
      items: [
        { q: "What happened to the little brother?", opts: ["He hurt himself on a rock.", "He got lost in the mountains.", "He fell into the river.", "He caught a cold."], ans: 0, tag: "找細節", why: "文章寫 my little brother hurt himself on a sharp rock。" },
        { q: "What did the family learn from this trip?", opts: ["It's safer to wear shoes at the campsite.", "It's better to camp in summer.", "Sandals keep feet warmer.", "Tents are too heavy to carry."], ans: 0, tag: "理解原因", why: "文章說 it's smarter to wear shoes, not sandals, around the campsite。" },
        { q: "How did the little brother feel the next morning?", opts: ["Much happier than the night before.", "Still in pain.", "Angry at his father.", "Afraid to go camping again."], ans: 0, tag: "情緒判讀", why: "文章直接寫 my brother looked much happier than the night before，而且他說還想再去露營。" }
      ]
    }
  ]
};

module.exports.phrase.push(...[
  {
    "opts": [
      "up",
      "on",
      "down",
      "off"
    ],
    "ans": 2,
    "tag": "turn down",
    "why": "還想聽，所以只調小音量。turn off 會把音樂關掉。",
    "q": "Please turn ___ the music. I still want to hear it, but it's too loud."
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
    "passage": "We put three posters at the end of the hall. Each poster had the same words. We asked 30 students to read each poster from five meters away.\n\nPoster / Colors / Students who read every word correctly\nA / yellow on white / 8\nB / black on white / 27\nC / white on black / 24\n\nThe letters on A and B were the same size. The letters on C were twice as big as those on B.\n\nNina: Let's try a fourth poster before we decide.",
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
        "why": "只想測字體大小，就得保留 B 的白底黑字。若連顏色也換了，就分不出是哪個改動造成差異。",
        "q": "Nina wants to test only the size of the letters against B. What should she try?"
      }
    ]
  }
]);

module.exports.phrase.push({"q": "Take your wet shoes ___ before you walk on the clean floor.", "opts": ["off", "over", "after", "alongside"], "ans": 0, "tag": "take off", "why": "要保護乾淨地板，先把濕鞋脫掉。take your shoes off 也可以說 take off your shoes。"});
module.exports.phrase.push({"q": "The two pictures look almost the same. This one is very similar ___ that one.", "opts": ["to", "for", "into", "with"], "ans": 0, "tag": "similar to", "why": "similar to 表示跟某物相似。若用 the same，搭配的是 as。"});
module.exports.grammar.push({"q": "Of the three bags, the blue one is the ___. It weighs only 100 grams.", "opts": ["lightest", "lighter", "light", "most lightest"], "ans": 0, "tag": "最高級", "why": "三個一起比，選最輕的。light 加 est 就好，不再加 most。"});
module.exports.grammar.push({"q": "The soup smells ___. Can I have some?", "opts": ["wonderful", "wonderfully", "wonder", "wondering"], "ans": 0, "tag": "連綴動詞", "why": "這裡描述湯聞起來如何。用形容詞 wonderful 描述湯的特質。"});
