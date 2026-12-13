// 第二冊（七下）現在簡單式與三單、頻率副詞、可數不可數與數量、日期、過去簡單式、交通方式
module.exports = {
  vol: 2,
  label: "第二冊（七下）",
  focus: "現在簡單式與第三人稱單數、頻率副詞、數量表達、日期、過去簡單式",
  phrase: [
    { q: "Lily ___ up at six thirty every morning.", opts: ["gets", "get", "is getting", "got"], ans: 0, tag: "get up", why: "get up 是「起床」。句尾 every morning 是習慣，用現在簡單式；主詞 Lily 是第三人稱單數，動詞加 s。" },
    { q: "How ___ do you go to the movies? — About once a month.", opts: ["often", "long", "many", "much"], ans: 0, tag: "How often", why: "答句是 once a month（頻率），所以問的是 How often（多常）。How long 問多久，How many / much 問數量。" },
    { q: "My father goes to work ___ MRT.", opts: ["by", "on", "with", "in"], ans: 0, tag: "by + 交通工具", why: "by + 交通工具（by MRT / by bus / by bike）中間不加 the 或 a。若要用 on，要說 on the MRT。" },
    { q: "We ___ a lot of fun at the night market last Saturday.", opts: ["had", "have", "did", "made"], ans: 0, tag: "have fun", why: "「玩得開心」是 have fun；last Saturday 是過去，所以用過去式 had。have fun 不說 make fun（make fun of 是「嘲笑」）。" },
    { q: "Don't give ___! You can finish the race.", opts: ["up", "in", "off", "out"], ans: 0, tag: "give up", why: "give up 是「放棄」。give in 是「屈服」，give off 是「散發」，意思都不合鼓勵別人跑完比賽。" },
    { q: "There is ___ milk left. Can you buy some on your way home?", opts: ["a little", "a few", "many", "few"], ans: 0, tag: "數量詞", why: "milk 是不可數名詞，要用 a little。a few / few / many 都接可數複數名詞。" },
    { q: "I take ___ of my little brother after school every day.", opts: ["care", "look", "help", "time"], ans: 0, tag: "take care of", why: "take care of 是「照顧」。look after 也是照顧，但動詞要換成 look，不能跟 take 混用。" },
    { q: "My mother is good at cooking. She ___ dinner for us every night.", opts: ["makes", "make", "made", "is make"], ans: 0, tag: "三單動詞", why: "主詞 She 是第三人稱單數，現在簡單式動詞加 s → makes。every night 說明是習慣，不用過去式。" },
    { q: "What ___ you do last weekend? — I visited my grandma.", opts: ["did", "do", "does", "are"], ans: 0, tag: "過去式問句", why: "last weekend 是過去時間，疑問句用助動詞 did，後面動詞保持原形 do。" },
    { q: "We clean the classroom ___ a week, usually on Friday.", opts: ["once", "one", "first", "one time of"], ans: 0, tag: "頻率表達", why: "「一週一次」是 once a week。two times 要說 twice，three times 以上才用 times。" },
    { q: "My birthday is ___ June 15th.", opts: ["on", "in", "at", "of"], ans: 0, tag: "日期介系詞", why: "具體日期用 on（on June 15th）；只講月份用 in（in June）；鐘點用 at。" },
    { q: "Ken was tired, so he went to bed ___ early last night.", opts: ["very", "much", "too much", "a lot"], ans: 0, tag: "副詞修飾", why: "修飾形容詞或副詞 early 用 very。much 不能直接修飾原級副詞，a lot 要放句尾修飾動詞。" },
    { q: "How ___ water do you drink every day?", opts: ["much", "many", "long", "often"], ans: 0, tag: "How much", why: "water 是不可數名詞，問數量用 How much。可數名詞才用 How many。" },
    { q: "They cleaned ___ the beach and took away ten bags of trash.", opts: ["up", "in", "on", "of"], ans: 0, tag: "clean up", why: "clean up 是「清理乾淨」。這題同時考過去式 cleaned 與片語動詞的介副詞。" },
    { q: "Get ___ at the next stop. Our school is just around the corner.", opts: ["off", "on", "in", "out"], ans: 0, tag: "get off", why: "get off 是「下車」。get on 是「上車」，方向正好相反，不合句意。" },
    { q: "Could I have a piece ___ cake, please?", opts: ["of", "in", "for", "with"], ans: 0, tag: "a piece of", why: "a piece of + 不可數名詞 是固定量詞用法，of 不能換成其他介系詞。" },
    { q: "Jiufen is famous ___ its tea houses and night view.", opts: ["for", "of", "with", "to"], ans: 0, tag: "be famous for", why: "be famous for 是「以…聞名」。be famous to 是「為…所熟知」，意思和用法都不同。" },
    { q: "The plane will arrive ___ Taoyuan Airport at nine tonight.", opts: ["at", "to", "in", "on"], ans: 0, tag: "arrive at", why: "arrive at + 小地點（機場、車站）；arrive in + 大地點（城市、國家）。機場用 at。" },
    { q: "Don't stay ___ too late. You have school tomorrow.", opts: ["up", "on", "out", "in"], ans: 0, tag: "stay up", why: "stay up 是「熬夜不睡」。" }
  ],
  grammar: [
    { q: "My brother ___ watch TV on school nights.", opts: ["doesn't", "don't", "isn't", "didn't"], ans: 0, tag: "三單否定", why: "主詞 My brother 是第三人稱單數，現在式否定用 doesn't + 原形動詞。" },
    { q: "Ted ___ late for school yesterday because he missed the bus.", opts: ["was", "is", "were", "does"], ans: 0, tag: "過去式 be 動詞", why: "yesterday 是過去，主詞 Ted 單數，所以用 was。were 用在 you / we / they 與複數主詞。" },
    { q: "She ___ goes to bed before eleven. She always has homework to do.", opts: ["seldom", "often", "usually", "always"], ans: 0, tag: "頻率副詞", why: "後句說她總是有功課，所以「很少」在十一點前睡，用 seldom。頻率副詞放在一般動詞前面。" },
    { q: "We ___ to Kenting by train last summer.", opts: ["went", "go", "goes", "are going"], ans: 0, tag: "過去簡單式", why: "last summer 是過去時間，go 的過去式是不規則變化 went。" },
    { q: "___ your sister like spicy food? — Yes, she loves it.", opts: ["Does", "Do", "Is", "Did"], ans: 0, tag: "三單問句", why: "主詞 your sister 是第三人稱單數，現在式問句用 Does，後面動詞回原形 like。" },
    { q: "There aren't ___ eggs in the fridge. Let's go shopping.", opts: ["any", "some", "much", "a"], ans: 0, tag: "some / any", why: "否定句與疑問句用 any；肯定句才用 some。eggs 是可數複數，所以也不能用 much。" },
    { q: "What ___ the date today? — It's December 13th.", opts: ["is", "are", "does", "do"], ans: 0, tag: "日期問答", why: "問日期用 What's the date today?，主詞 the date 是單數，用 is。What day 問的才是星期。" },
    { q: "Last night I ___ my homework and then played the guitar for an hour.", opts: ["did", "do", "does", "was doing"], ans: 0, tag: "過去式規則", why: "Last night 是過去，do 的過去式是 did。後面 played 也是過去式，兩個動作時態要一致。" },
    { q: "How many ___ does your sister have?", opts: ["cats", "cat", "a cat", "cats's"], ans: 0, tag: "可數名詞複數", why: "How many 後面要接可數名詞的複數形 cats。" },
    { q: "They ___ hiking last weekend because it rained all day.", opts: ["didn't go", "doesn't go", "don't go", "not went"], ans: 0, tag: "過去式否定", why: "last weekend 是過去時間，否定句用 didn't + 原形動詞 go。" },
    { q: "Does your brother ___ breakfast every morning?", opts: ["eat", "eats", "ate", "eating"], ans: 0, tag: "三單問句還原動詞", why: "助動詞 Does 已經表示第三人稱單數，後面動詞要還原成原形 eat，不能再加 s。" },
    { q: "My parents ___ married in 1998.", opts: ["got", "get", "gets", "were get"], ans: 0, tag: "get married 過去式", why: "get married 是「結婚」，in 1998 是過去時間，用過去式 got married。" }
  ],
  cloze: [
    {
      title: "一週的運動",
      passage: "My sister Judy loves sports. She __1__ swimming twice a week, and she plays badminton on Sundays. She __2__ eats junk food because she wants to stay healthy. Last month, she joined a running race in our town. She __3__ not win, but she finished it with a big smile. \"__4__ often do you practice?\" I asked her. \"Every day after school,\" she said.",
      items: [
        { opts: ["goes", "go", "is going", "went"], ans: 0, tag: "三單動詞", why: "主詞 She 第三人稱單數，twice a week 表示習慣，用現在簡單式 goes。go swimming 是固定說法。" },
        { opts: ["seldom", "always", "usually", "often"], ans: 0, tag: "頻率副詞", why: "後面說她想保持健康，所以是「很少」吃垃圾食物，用 seldom。其他三個都表示常常，與語意相反。" },
        { opts: ["did", "does", "do", "was"], ans: 0, tag: "過去式否定", why: "Last month 是過去，否定用 did not + 原形 win。was not win 是錯的組合。" },
        { opts: ["How", "What", "When", "Why"], ans: 0, tag: "疑問詞", why: "空格後是 often do you practice，而且答句是 Every day（頻率），所以用 How often。" }
      ]
    },
    {
      title: "媽媽的購物清單",
      passage: "Mom left a note on the table: \"I need some things for dinner. Please buy two __1__ of milk, a dozen eggs, and three pounds of beef. We don't have __2__ rice at home, so get one bag, too. I went to the bank at nine, and I __3__ home before six. Take the bus; don't ride your bike in the rain. Call me if the store __4__ have beef.\"",
      items: [
        { opts: ["bottles", "bottle", "piece", "slices"], ans: 0, tag: "量詞", why: "牛奶用 bottle 當量詞，前面有 two 要變複數 bottles。piece 和 slice 不用來裝液體。" },
        { opts: ["any", "some", "many", "a few"], ans: 0, tag: "some / any", why: "否定句 don't have 後面用 any；rice 不可數，也不能用 many 或 a few。" },
        { opts: ["will be", "was", "am", "were"], ans: 0, tag: "時態判斷", why: "before six 指今天還沒到的時間，所以用未來的 will be。前半句 went 是已發生的事，兩者時間點不同。" },
        { opts: ["doesn't", "don't", "isn't", "didn't"], ans: 0, tag: "三單否定", why: "the store 是第三人稱單數，現在式否定用 doesn't + 原形 have。" }
      ]
    },
    {
      title: "上學的路上",
      passage: "I live far from school, so I get up at six every day. First, I walk to the bus stop. It __1__ me about ten minutes. Then I go to school __2__ bus. The ride is thirty minutes long. Yesterday was different. The bus __3__ late, so I ran to school. I __4__ to my seat just before the bell rang. My teacher looked at me and smiled.",
      items: [
        { opts: ["takes", "take", "spends", "costs"], ans: 0, tag: "花費時間", why: "「花某人多少時間」用 It takes + 人 + 時間。spend 的主詞要是人，cost 用在金錢。" },
        { opts: ["by", "on", "with", "in"], ans: 0, tag: "交通方式", why: "by bus 是固定搭配，中間不加 the。若說 on the bus 也可，但空格後沒有 the。" },
        { opts: ["was", "is", "were", "did"], ans: 0, tag: "過去式 be 動詞", why: "Yesterday 是過去，The bus 是單數，所以用 was late。" },
        { opts: ["got", "get", "gets", "was get"], ans: 0, tag: "過去式不規則", why: "整段在講昨天的事，get 的過去式是 got。後面 rang 也是過去式。" }
      ]
    },
    {
      title: "菜市場的星期六",
      passage: "Every Saturday morning, my grandmother __1__ to the traditional market near our house. She never drives; she goes __2__ bike because the market is close. Last Saturday, I went with her for the first time. We bought a dozen eggs, two bottles __3__ soy sauce, and a bag of oranges. On the way home, it started to rain, so we __4__ under a store's roof for ten minutes.",
      items: [
        { opts: ["goes", "go", "is going", "went"], ans: 0, tag: "三單動詞", why: "主詞 my grandmother 第三人稱單數，every Saturday morning 是習慣，現在簡單式動詞加 s → goes。" },
        { opts: ["by", "on", "with", "in"], ans: 0, tag: "by + 交通工具", why: "by bike 是固定搭配，中間不加冠詞。" },
        { opts: ["of", "for", "with", "in"], ans: 0, tag: "量詞 of", why: "two bottles of soy sauce 是「容器 + of + 不可數名詞」的固定句型。" },
        { opts: ["stood", "stand", "stands", "were stand"], ans: 0, tag: "過去式不規則", why: "整段在講上週六的事，stand 的過去式是不規則變化 stood。" }
      ]
    }
  ],
  reading: [
    {
      title: "球隊練習表",
      passage: "Riverside Junior High — Basketball Team Practice (November)\n\nMonday: 4:00-5:30 p.m. — running and basic moves\nWednesday: 4:00-6:00 p.m. — game practice\nFriday: 4:00-5:00 p.m. — free shooting\nSaturday: 9:00-11:00 a.m. — games with other schools (twice a month)\n\nNotes from Coach Wang: Bring your own water. No practice on rainy Saturdays. If you are late three times, you will sit out one game.",
      items: [
        { q: "How long is the Wednesday practice?", opts: ["Two hours.", "One hour.", "One and a half hours.", "Three hours."], ans: 0, tag: "時間計算", why: "4:00 到 6:00 是兩小時。這種題要把時間相減，不要只看數字 4 和 6。" },
        { q: "What happens when it rains on Saturday?", opts: ["There is no practice.", "They practice indoors.", "They practice on Sunday.", "They run for two hours."], ans: 0, tag: "找細節", why: "教練的注意事項寫 No practice on rainy Saturdays。其他三個文章都沒提到。" },
        { q: "Ray was late on Monday, Wednesday, and Friday. What will happen to him?", opts: ["He will miss one game.", "He will leave the team.", "He will run more.", "Nothing will happen."], ans: 0, tag: "推論", why: "遲到三次就要坐板凳看一場比賽（sit out one game）。Ray 剛好遲到三次。" }
      ]
    },
    {
      title: "寄給表姐的信",
      passage: "Dear Cousin Ann,\n\nHow are you? I had a busy week. On Monday, my class visited a farm in Yilan. We fed the goats and picked oranges. I ate five of them on the bus home! On Thursday, I was sick, so I stayed home and slept all day. My mother made me chicken soup. Now I feel fine.\n\nNext month is my birthday. Can you come to Taipei on January 8th? We can go to the zoo together. Please write back soon.\n\nYour cousin,\nWendy",
      items: [
        { q: "What did Wendy do on Monday?", opts: ["She went to a farm.", "She stayed home.", "She went to the zoo.", "She visited Ann."], ans: 0, tag: "找細節", why: "信裡說 On Monday, my class visited a farm in Yilan。待在家是星期四的事。" },
        { q: "Why did Wendy stay home on Thursday?", opts: ["Because she was sick.", "Because it rained.", "Because it was her birthday.", "Because her mother asked her to."], ans: 0, tag: "理解原因", why: "I was sick, so I stayed home，so 前面就是原因。" },
        { q: "What does Wendy want Ann to do?", opts: ["Come to Taipei in January.", "Send her a present.", "Visit the farm with her.", "Make her chicken soup."], ans: 0, tag: "找目的", why: "她問 Can you come to Taipei on January 8th?，重點是請表姐來台北。雞湯是媽媽做的，農場是已經去過的。" }
      ]
    },
    {
      title: "夜市的一晚",
      passage: "Last Friday, Jack and his family went to a night market near their house. It was crowded, and the smell of food was everywhere. Jack's father bought two bowls of beef noodles. Jack wanted bubble tea, but the line was very long, so he chose a glass of juice instead. His little sister played a ring game five times and won nothing. She cried a little. Then their mother bought her a small toy bear, and she was happy again. They walked home at ten o'clock. Everyone was tired but full.",
      items: [
        { q: "Why didn't Jack buy bubble tea?", opts: ["The line was too long.", "It was too expensive.", "The store was closed.", "He didn't like it."], ans: 0, tag: "理解原因", why: "文章說 the line was very long, so he chose a glass of juice instead。so 前面是原因。" },
        { q: "How did Jack's sister feel after her mother bought the toy?", opts: ["Happy.", "Sad.", "Angry.", "Tired."], ans: 0, tag: "情緒判讀", why: "she was happy again 直接寫出來了。前面哭是因為遊戲沒贏。" },
        { q: "Which is NOT true about that night?", opts: ["Jack drank bubble tea.", "The night market was crowded.", "Jack's sister played a game.", "They went home at ten."], ans: 0, tag: "是非判讀", why: "Jack 最後喝的是果汁，不是珍奶。NOT true 的題目要一個一個回原文核對，別看到熟悉的字就選。" }
      ]
    },
    {
      title: "表弟的週末",
      passage: "My cousin Tony lives in Taichung, and he visits us once a month. Last month, he came to Taipei by high-speed rail for the first time. The ride took only forty minutes! On Saturday, we went to the night market and tried stinky tofu. Tony didn't like the smell at first, but he finished the whole plate. On Sunday morning, we rode bikes along the river. Tony falls off his bike almost every time he rides, but this time he didn't fall even once. He was very proud. Before he left, he said, \"I want to come again next month, but I don't want to take the bus. It takes three hours!\"",
      items: [
        { q: "How did Tony come to Taipei last month?", opts: ["By high-speed rail.", "By bus.", "By car.", "By MRT."], ans: 0, tag: "找細節", why: "文章說 he came to Taipei by high-speed rail for the first time。" },
        { q: "What did Tony think about stinky tofu at first?", opts: ["He didn't like the smell.", "He loved it right away.", "He had never heard of it.", "He was afraid to try it."], ans: 0, tag: "理解原因", why: "文章寫 Tony didn't like the smell at first, but he finished the whole plate——一開始不喜歡味道，但後來吃完了整盤。" },
        { q: "Why doesn't Tony want to take the bus next time?", opts: ["Because it takes three hours.", "Because it costs too much.", "Because he gets carsick.", "Because the bus is often late."], ans: 0, tag: "理解原因", why: "他自己說 It takes three hours!，表示覺得搭巴士太花時間。" }
      ]
    }
  ]
};

module.exports.phrase.push(...[
  {
    "opts": [
      "with",
      "on",
      "in",
      "by"
    ],
    "ans": 1,
    "tag": "on foot",
    "why": "走路上學說 on foot。別把 by bus 的 by 搬過來。",
    "q": "My sister goes to school ___ foot every day."
  },
  {
    "opts": [
      "back",
      "through",
      "off",
      "up"
    ],
    "ans": 0,
    "tag": "put back",
    "why": "牌玩完了，要放回原來的盒子。back 帶出「回到原處」的意思。",
    "q": "The game is over. Please put the cards ___ in their box."
  }
]);

module.exports.cloze.push(...[
  {
    "title": "早餐小店",
    "passage": "My uncle __1__ a breakfast shop near our school. He opens it at six every morning. Yesterday I __2__ him there for the first time. At seven, a girl asked for two sandwiches and a little __3__. I gave her two sandwiches and a big cup of milk. “Oh, that's too __4__!” she said. “Can I have a small cup?”",
    "items": [
      {
        "opts": [
          "to have",
          "having",
          "has",
          "have"
        ],
        "ans": 2,
        "tag": "現在簡單式",
        "why": "舅舅平常經營這家店。My uncle 是一個人，have 要變成 has。"
      },
      {
        "opts": [
          "helped",
          "help",
          "helping",
          "helps"
        ],
        "ans": 0,
        "tag": "過去式",
        "why": "Yesterday 把故事拉到昨天，help 要加 ed。"
      },
      {
        "opts": [
          "apples",
          "cookies",
          "milk",
          "eggs"
        ],
        "ans": 2,
        "tag": "數量與語境",
        "why": "a little 接不可數名詞。再看下一句端來一杯牛奶，就能確認。"
      },
      {
        "opts": [
          "short",
          "many",
          "few",
          "much"
        ],
        "ans": 3,
        "tag": "不可數名詞",
        "why": "女孩要換小杯，嫌牛奶太多。牛奶用 much，數杯子才用 many。"
      }
    ]
  }
]);

module.exports.reading.push(...[
  {
    "title": "班級點餐單",
    "passage": "FRIDAY LUNCH • Class 702\nRice box $60 / Sandwich $40 / Tea $15\nFree tea with every rice box.\n\n10:00 Ben: Two sandwiches and two teas, please.\n10:05 Ben: Sorry! One rice box and one sandwich for us, please. We still want two teas in all.\n10:06 Lily: OK. I have your new order.",
    "items": [
      {
        "opts": [
          "A rice box and a sandwich.",
          "Two rice boxes.",
          "Two sandwiches.",
          "A sandwich only."
        ],
        "ans": 0,
        "tag": "更新資訊",
        "why": "10:05 的訊息修改了餐點，不能把兩次的餐點加起來。",
        "q": "What food did Ben order in his last message?"
      },
      {
        "opts": [
          "Three.",
          "One.",
          "None.",
          "Two."
        ],
        "ans": 1,
        "tag": "優惠條件",
        "why": "兩杯是總數。飯盒送一杯，剩下一杯要付錢。",
        "q": "How many teas does Ben need to pay for?"
      },
      {
        "opts": [
          "$100.",
          "$110.",
          "$130.",
          "$115."
        ],
        "ans": 3,
        "tag": "整合計算",
        "why": "飯盒 60 元、三明治 40 元，另付一杯茶 15 元。130 元會多算免費的那杯。",
        "q": "How much is Ben's new order?"
      }
    ]
  }
]);

module.exports.phrase.push({"q": "We have a music class twice ___ week, on Tuesdays and Fridays.", "opts": ["a", "an", "at", "by"], "ans": 0, "tag": "twice a week", "why": "一週兩次說 twice a week，a 在這裡有「每一」的意思。"});
module.exports.phrase.push({"q": "My little brother is afraid ___ the dark. He sleeps with a light on.", "opts": ["of", "by", "to", "for"], "ans": 0, "tag": "be afraid of", "why": "怕的是黑暗，the dark 是名詞，前面用 of。若後面接動作才可用 to 加原形。"});
module.exports.grammar.push({"q": "How ___ bread is there in the bag?", "opts": ["much", "many", "often", "long"], "ans": 0, "tag": "不可數名詞", "why": "這裡問麵包的量。若改問幾片麵包，才用 How many slices of bread。"});
module.exports.grammar.push({"q": "My cousin and I ___ at the park yesterday morning.", "opts": ["were", "was", "are", "is"], "ans": 0, "tag": "過去式", "why": "昨天早上用過去式，表哥和我合起來是兩人，所以選 were。"});
