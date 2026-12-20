// 第二冊（七下）現在簡單式與三單、頻率副詞、可數不可數與數量、日期、過去簡單式、交通方式
module.exports = {
  vol: 2,
  label: "第二冊（七下）",
  focus: "現在簡單式與第三人稱單數、頻率副詞、數量表達、日期、過去簡單式",
  phrase: [
    { practiceKind: "grammar", q: "Lily ___ up at six thirty every morning.", opts: ["gets", "get", "is getting", "got"], ans: 0, tag: "get up", why: "get up 是「起床」。句尾 every morning 是習慣，用現在簡單式；主詞 Lily 是第三人稱單數，動詞加 s。" },
    { q: "How ___ do you go to the movies? — About once a month.", opts: ["often", "long", "many", "much"], ans: 0, tag: "How often", why: "答句是 once a month（頻率），所以問的是 How often（多常）。How long 問多久，How many / much 問數量。" },
    { q: "My father goes to work ___ MRT.", opts: ["by", "on", "with", "in"], ans: 0, tag: "by + 交通工具", why: "by + 交通工具（by MRT / by bus / by bike）中間不加 the 或 a。若要用 on，要說 on the MRT。" },
    { q: "We ___ a lot of fun at the night market last Saturday.", opts: ["had", "have", "did", "made"], ans: 0, tag: "have fun", why: "「玩得開心」是 have fun；last Saturday 是過去，所以用過去式 had。have fun 不說 make fun（make fun of 是「嘲笑」）。" },
    { q: "Don't give ___! You can finish the race.", opts: ["up", "in", "off", "out"], ans: 0, tag: "give up", why: "give up 是「放棄」。give in 是「屈服」，give off 是「散發」，意思都不合鼓勵別人跑完比賽。" },
    { practiceKind: "grammar", q: "There is ___ milk left. Can you buy some on your way home?", opts: ["a little", "a few", "many", "few"], ans: 0, tag: "數量詞", why: "milk 是不可數名詞，要用 a little。a few / few / many 都接可數複數名詞。" },
    { q: "I take ___ of my little brother after school every day.", opts: ["care", "look", "help", "time"], ans: 0, tag: "take care of", why: "take care of 是「照顧」。look after 也是照顧，但動詞要換成 look，不能跟 take 混用。" },
    { practiceKind: "grammar", q: "My mother is good at cooking. She ___ dinner for us every night.", opts: ["makes", "make", "made", "is make"], ans: 0, tag: "三單動詞", why: "主詞 She 是第三人稱單數，現在簡單式動詞加 s → makes。every night 說明是習慣，不用過去式。" },
    { practiceKind: "grammar", q: "What ___ you do last weekend? — I visited my grandma.", opts: ["did", "do", "does", "are"], ans: 0, tag: "過去式問句", why: "last weekend 是過去時間，疑問句用助動詞 did，後面動詞保持原形 do。" },
    { q: "We clean our classroom on Fridays. Friday is our only cleaning day, so we clean it ___ a week.", opts: ["once","twice","three times","four times"], ans: 0, tag: "once a week", why: "Friday is our only cleaning day 表示每週只打掃一天，所以是 once a week。" },
    { q: "My birthday is ___ June 15th.", opts: ["on", "in", "at", "of"], ans: 0, tag: "日期介系詞", why: "具體日期用 on（on June 15th）；只講月份用 in（in June）；鐘點用 at。" },
    { practiceKind: "grammar", q: "Ken was tired, so he went to bed ___ early last night.", opts: ["very", "much", "too much", "a lot"], ans: 0, tag: "副詞修飾", why: "修飾形容詞或副詞 early 用 very。much 不能直接修飾原級副詞，a lot 要放句尾修飾動詞。" },
    { practiceKind: "grammar", q: "How ___ water do you drink every day?", opts: ["much", "many", "long", "often"], ans: 0, tag: "How much", why: "water 是不可數名詞，問數量用 How much。可數名詞才用 How many。" },
    { q: "They cleaned ___ the beach and took away ten bags of trash.", opts: ["up", "in", "on", "of"], ans: 0, tag: "clean up", why: "clean up 是「清理乾淨」。這題同時考過去式 cleaned 與片語動詞的介副詞。clean in、clean on、clean of 都不是「清理乾淨」的說法。" },
    { q: "Get ___ at the next stop. Our school is just around the corner.", opts: ["off","on","in","up"], ans: 0, tag: "get off", why: "get off 是「下車」。get on 是「上車」，方向正好相反，不合句意。" },
    { q: "Could I have a piece ___ cake, please?", opts: ["of", "in", "for", "with"], ans: 0, tag: "a piece of", why: "a piece of cake 是「一塊蛋糕」。piece 是用來數一塊、兩塊的量詞，of 後面接東西的名稱。in、for 和 with 都不表示「一塊什麼」。" },
    { q: "Our town is famous ___ its tea shops. People come from far away for tea.", opts: ["for","of","with","to"], ans: 0, tag: "be famous for", why: "遠道而來是為了喝茶。be famous for 後面接出名的原因。of、with、to 都不能帶出出名的原因。" },
    { q: "The plane arrives ___ Taoyuan Airport at nine tonight.", opts: ["at", "to", "in", "on"], ans: 0, tag: "arrive at", why: "arrive at + 小地點（機場、車站）；arrive in + 大地點（城市、國家）。機場用 at。" },
    { q: "A: Can I read one more story? B: Yes, but don’t ___ too late tonight. You have school tomorrow.", opts: ["stay up","get up","wake up","go out"], ans: 0, tag: "stay up", why: "A 睡前還想讀一本故事，B 提醒明天要上學，所以別太晚睡。get up 和 wake up 都和起床有關。" }
  ],
  grammar: [
    { q: "My brother ___ watch TV on school nights.", opts: ["doesn't","don't","isn't","aren't"], ans: 0, tag: "三單否定", why: "主詞 My brother 是第三人稱單數，現在式否定用 doesn't + 原形動詞。don't 配 I、you 或複數主詞；isn't、aren't 是 be 動詞，不能直接接原形動詞 watch。" },
    { q: "Ted missed the bus yesterday. He ___ ten minutes late for school.", opts: ["was","were","is","are"], ans: 0, tag: "be 動詞過去式", why: "yesterday 和 missed 交代昨天的情況。He 指 Ted，是單數，be 動詞的過去式用 was。" },
    { q: "Last month Nina went to bed before eleven only once. She ___ went to bed that early.", opts: ["seldom","often","usually","always"], ans: 0, tag: "頻率副詞", why: "一個月只有一次，表示很少發生。seldom 放在一般動詞 went 前面。" },
    { q: "We ___ to Kenting by train last summer.", opts: ["went", "go", "goes", "are going"], ans: 0, tag: "過去簡單式", why: "last summer 是過去時間，go 的過去式是不規則變化 went。" },
    { q: "___ your sister like hot food? — Yes, she loves it.", opts: ["Does","Do","Is","Are"], ans: 0, tag: "三單問句", why: "主詞 your sister 是第三人稱單數，現在式問句用 Does，後面動詞回原形 like。" },
    { q: "There aren't ___ eggs in the fridge. Let's go shopping.", opts: ["any", "some", "much", "a"], ans: 0, tag: "some / any", why: "這個否定句是在說一顆蛋也沒有。any 可接可數複數 eggs，much 接不可數名詞。" },
    { q: "What ___ the date today? — It's December 13th.", opts: ["is", "are", "does", "do"], ans: 0, tag: "日期問答", why: "問日期用 What's the date today?，主詞 the date 是單數，用 is。What day 問的才是星期。are 不配單數的 the date；does、do 是助動詞，句中沒有可搭配的原形動詞。" },
    { q: "Last night I ___ my homework and then played the guitar for an hour.", opts: ["did","do","does","doing"], ans: 0, tag: "過去式規則", why: "Last night 是過去，do 的過去式是 did。後面 played 也是過去式，兩個動作時態要一致。" },
    { q: "How many ___ does your sister have?", opts: ["cats", "cat", "a cat", "cats's"], ans: 0, tag: "可數名詞複數", why: "How many 後面要接可數名詞的複數形 cats。" },
    { q: "They ___ hiking last weekend because it rained all day.", opts: ["didn't go", "doesn't go", "don't go", "not went"], ans: 0, tag: "過去式否定", why: "last weekend 是過去時間，否定句用 didn't + 原形動詞 go。doesn't go、don't go 是現在式，不合 last weekend；not went 少了助動詞，否定句不能這樣寫。" },
    { q: "Does your brother ___ breakfast every morning?", opts: ["eat", "eats", "ate", "eating"], ans: 0, tag: "三單問句還原動詞", why: "助動詞 Does 已經表示第三人稱單數，後面動詞要還原成原形 eat，不能再加 s。" },
    { q: "My parents ___ married in 1998.", opts: ["got", "get", "gets", "were get"], ans: 0, tag: "get married 過去式", why: "get married 是「結婚」，in 1998 是過去時間，用過去式 got married。" },
    { q: "My sister bought two dresses, but she returned ___ because they were too small.", opts: ["them", "it", "one", "her"], ans: 0, tag: "代名詞指涉", why: "後面寫 they were too small，表示退掉的是兩件，受格複數用 them。it 是單數，one 只指其中一件。" },
    { q: "Nick usually walks to school, but yesterday it rained, so he ___ the bus.", opts: ["took", "takes", "is taking", "will take"], ans: 0, tag: "時態判斷", why: "yesterday 指明是昨天的事，用過去式 took。前半句的 usually walks 講的是平常習慣，同一句裡兩個時態不同是正常的。" },
  ],
  cloze: [
    {
      title: "一週的運動",
      passage: "My sister Judy loves sports. She __1__ swimming twice a week, and she plays badminton on Sundays. She __2__ eats junk food — only once a month. Last month, she joined a running race in our town. She __3__ not win, but she finished it with a big smile. \"__4__ often do you practice?\" I asked her. \"Every day after school,\" she said.",
      gloss: "junk food 垃圾食物",
      items: [
        { opts: ["goes", "go", "is going", "went"], ans: 0, tag: "三單動詞", why: "主詞 She 第三人稱單數，twice a week 表示習慣，用現在簡單式 goes。go swimming 是固定說法。" },
        { opts: ["seldom","usually","often","always"], ans: 0, tag: "用例子判斷頻率", why: "every month 只有一次，表示垃圾食物吃得很少。seldom 是「很少」。" },
        { opts: ["did", "does", "do", "was"], ans: 0, tag: "過去式否定", why: "Last month 是過去，否定用 did not + 原形 win。was not win 是錯的組合。" },
        { opts: ["How", "What", "When", "Why"], ans: 0, tag: "疑問詞", why: "空格後是 often do you practice，而且答句是 Every day（頻率），所以用 How often。What、When、Why 都不能和 often 連用，也問不出 Every day 這種頻率。" }
      ]
    },
    {
      title: "媽媽的購物清單",
      passage: "I went to the market with Mom yesterday. First, we got two __1__ of milk and some eggs. Mom looked in her bag. “We don't have __2__ money left for dinner,” she said. I looked in my bag, too. I __3__ one hundred dollars. Mom put my money in her bag. Then we got a bag of rice and some fish. “Now we have __4__ for dinner,” Mom said.",
      items: [
        { opts: ["bottles","bottle","piece","slices"], ans: 0, tag: "容器量詞", why: "two 後要用複數。牛奶以瓶計量，說 two bottles of milk。" },
        { opts: ["any","many","a few","one"], ans: 0, tag: "否定句數量", why: "money 是不可數名詞。這句說沒有錢可買晚餐，空格用 any。" },
        { opts: ["found","find","finds","finding"], ans: 0, tag: "過去式", why: "前面是昨天發生的事。她在包包裡找到一百元，find 的過去式是 found。" },
        { opts: ["enough food","no money for food","only milk","no fish"], ans: 0, tag: "整合結果", why: "前面先說錢不夠，再寫找到一百元，最後買到米和魚。媽媽現在有足夠食物做晚餐。only milk 和 no fish 都和買到的東西衝突。" }
      ]
    },
    {
      title: "上學的路上",
      passage: "I get up at six every day. First, I walk to the bus stop. I usually get there at six ten. The bus __1__ at six fifteen. Then I go to school __2__ bus. Yesterday was different. The bus __3__ late, so I ran to school. I __4__ to my seat just before the bell rang. My teacher looked at me and smiled.",
      items: [
        { opts: ["comes","come","came","coming"], ans: 0, tag: "三單", why: "這裡仍在交代平常的班車時間。主詞 the bus 是單數，現在式用 comes。" },
        { opts: ["by", "on", "with", "in"], ans: 0, tag: "交通方式", why: "by bus 是固定搭配，中間不加 the。若說 on the bus 也可，但空格後沒有 the。" },
        { opts: ["was", "is", "were", "did"], ans: 0, tag: "過去式 be 動詞", why: "Yesterday 是過去，The bus 是單數，所以用 was late。is 是現在式，were 配複數主詞，did 後面要接原形動詞，不能直接接 late。" },
        { opts: ["got", "get", "gets", "was get"], ans: 0, tag: "過去式不規則", why: "整段在講昨天的事，get 的過去式是 got。後面 rang 也是過去式。" }
      ]
    },
    {
      title: "菜市場的星期六",
      passage: "Every Saturday morning, my grandmother __1__ to the traditional market near our house. She never drives; she goes __2__ bike because the market is close. Last Saturday, I went with her for the first time. We bought a dozen eggs, two bottles __3__ soy sauce, and a bag of oranges. On the way home, it started to rain, so we __4__ under a store's roof for ten minutes.",
      gloss: "soy sauce 醬油；roof 屋頂",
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
      passage: "Riverside Junior High — Basketball Team Practice (November)\n\nMonday: 4:00-5:30 p.m. — running and basic moves\nWednesday: 4:00-6:00 p.m. — game practice\nFriday: 4:00-5:00 p.m. — free shooting\nSaturday: 9:00-11:00 a.m. — games with other schools (twice a month)\n\nNotes from Coach Wang: Bring your own water. No practice on rainy Saturdays. Three late days = no game for you on Saturday.",
      gloss: "shooting 投籃；coach 教練",
      items: [
        { q: "How long is the Wednesday practice?", opts: ["Two hours.", "One hour.", "One and a half hours.", "Three hours."], ans: 0, tag: "時間計算", why: "4:00 到 6:00 是兩小時。這種題要把時間相減，不要只看數字 4 和 6。" },
        { q: "What happens when it rains on Saturday?", opts: ["There is no practice.", "They practice indoors.", "They practice on Sunday.", "They run for two hours."], ans: 0, tag: "找細節", why: "教練的注意事項寫 No practice on rainy Saturdays。其他三個文章都沒提到。" },
        { q: "Ray was late on Monday, Wednesday, and Friday. Can he play in the Saturday game?", opts: ["No. He was late three times.","Yes. Friday is a free day.","Yes. He was late two times.","No. The game is on Monday."], ans: 0, tag: "套用公告規則", why: "Ray 週一、週三、週五各遲到一次，一共三次。公告的 Three late days = no game for you on Saturday 正好適用。" }
      ]
    },
    {
      title: "寄給表姐的信",
      passage: "Dear Cousin Ann,\n\nHow are you? I had a busy week. On Monday, my class visited a farm in Yilan. We fed the goats and picked oranges. I ate five of them on the bus home! On Thursday, I was sick. I stayed home and slept all day. My mother made me chicken soup. Now I feel fine.\n\nNext month is my birthday. Can you come to Taipei on January 8th? We can go to the zoo together. Please write back soon.\n\nYour cousin,\nWendy",
      gloss: "fed 是 feed（餵）的過去式",
      items: [
        { q: "What did Wendy do on Monday?", opts: ["She went to a farm.", "She stayed home.", "She went to the zoo.", "She visited Ann."], ans: 0, tag: "找細節", why: "信裡說 On Monday, my class visited a farm in Yilan。待在家是星期四的事。" },
        { q: "Why did Wendy stay home on Thursday?", opts: ["Because she was sick.", "Because it rained.", "Because it was her birthday.", "Because her mother asked her to."], ans: 0, tag: "理解原因", why: "星期四先說 I was sick，接著說待在家裡睡了一整天。兩句連起來就知道是因為生病。文中沒提到下雨；生日在下個月；媽媽只是煮了雞湯，沒有叫她待在家。" },
        { q: "What does Wendy want Ann to do?", opts: ["Come to Taipei in January.", "Send her a present.", "Visit the farm with her.", "Make her chicken soup."], ans: 0, tag: "找目的", why: "她問 Can you come to Taipei on January 8th?，重點是請表姐來台北。雞湯是媽媽做的，農場是已經去過的。信中也沒有請表姐送禮物，所以 Send her a present 不對。" }
      ]
    },
    {
      title: "夜市的一晚",
      passage: "Last Friday, Jack and his family went to a night market near their house. It was crowded, and the smell of food was everywhere. Jack's father bought two bowls of beef noodles. Jack wanted bubble tea, but the line was very long, so he chose a glass of juice instead. His little sister played a ring game five times and won nothing. She cried a little. Then their mother bought her a small toy bear, and she was happy again. They walked home at ten o'clock. Everyone was tired but full.",
      gloss: "bubble tea 珍珠奶茶",
      items: [
        { q: "Why didn't Jack buy bubble tea?", opts: ["The line was too long.", "It was too expensive.", "The store was closed.", "He didn't like it."], ans: 0, tag: "理解原因", why: "文章說 the line was very long, so he chose a glass of juice instead。so 前面是原因。文中沒提到價錢或店沒開；他本來就想喝，所以也不是不喜歡。" },
        { q: "How did Jack's sister feel after her mother bought the toy?", opts: ["Happy.", "Sad.", "Angry.", "Tired."], ans: 0, tag: "情緒判讀", why: "she was happy again 直接寫出來了。前面哭是因為遊戲沒贏。Sad 是拿到小熊之前的心情；Angry 文中沒提到；Tired 是回家時全家的感受。" },
        { q: "Which is NOT true about that night?", opts: ["Jack chose bubble tea.","The night market was full of people.","Jack’s sister played a game.","They went home at ten."], ans: 0, tag: "核對敘述", why: "長隊讓 Jack 改果汁，沒有選珍奶。其他三項都在文中有線索。" }
      ]
    },
    {
      title: "表弟的週末",
      passage: "My cousin Tony lives in Taichung. Last month, he came to Taipei by train for the first time. He usually takes a bus. The train ride was only forty minutes, and the bus ride is usually three hours.\n\nOn Saturday we tried stinky tofu at the night market. Tony did not like the smell at first, but he ate it all. On Sunday we rode bikes by the river. Tony often falls off his bike, but this time he did not fall. “Can I come back by train next month?” he asked.",
      gloss: "stinky tofu 臭豆腐",
      items: [
        { q: "How did Tony come to Taipei last month?", opts: ["By train.","By bus, for three hours.","By car.","By MRT."], ans: 0, tag: "比較平時與這次", why: "搭火車是上個月這次的事。巴士要坐三小時，是 Tony 平常搭的交通工具。文中沒有提到開車或搭捷運，所以 By car、By MRT 也不對。" },
        { q: "What did Tony think about stinky tofu at first?", opts: ["He didn't like the smell.","He loved it right away.","He thought it smelled good.","He was afraid to try it."], ans: 0, tag: "理解原因", why: "文章寫 Tony did not like the smell at first, but he ate it all——一開始不喜歡味道，但後來整份吃完。at first 指的就是最初的反應。" },
        { q: "Why does Tony probably want to come back by train?", opts: ["The train ride is much shorter.","The bus is often late.","The train ticket is free.","There is no bus from Taichung."], ans: 0, tag: "用兩項資訊推論", why: "四十分鐘與三小時是文章提供的線索。票價和誤點都沒有提到。他平常就搭巴士來，可見台中有巴士，There is no bus from Taichung 也不成立。" }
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
    "why": "牌玩完了，要放回原來的盒子。back 帶出「回到原處」的意思。put off 是延後，put up 是張貼或舉起，put through 是接通電話，都沒有「放回去」的意思。",
    "q": "The game is over. Please put the cards ___ in their box."
  }
]);

module.exports.cloze.push(...[
  {
    "title": "早餐小店",
    "passage": "My uncle __1__ a breakfast shop near our school. He opens it at six every morning. Yesterday I __2__ him there for the first time. At seven, a girl asked for two sandwiches and a little __3__. I gave her two sandwiches and a big cup of milk. “That is the right drink, but it's too __4__!” she said. “Can I have a small cup?”",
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
        "opts": ["milk","water","tea","juice"],
        "ans": 0,
        "tag": "數量與語境",
        "why": "這四種飲料都可以用 a little 表示一點。下一句寫店員端來 a big cup of milk，女孩說飲料種類對，只要求換小杯，因此她點的就是牛奶。"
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
        "why": "下一句 Can I have a small cup? 表示嫌杯裡的牛奶太多。這裡用 too much 描述杯裡的牛奶太多。many 和 few 用於可數複數。下一句要小杯，說的是份量，short 不合。"
      }
    ]
  }
]);

module.exports.reading.push(...[
  {
    "title": "班級點餐單",
    "passage": "FRIDAY LUNCH • Class 702\nRice box $60 / Sandwich $40 / Tea $15\nFree tea with every rice box.\n\n10:00 Ben: Two sandwiches and two teas, please.\n10:05 Ben: Sorry! One rice box and one sandwich for us, please. We still want two teas in all.\n10:06 Lily: OK. I have your new order.",
      gloss: "in all 總共",
    "items": [
      {
        "opts": [
          "A rice box and a sandwich.",
          "Two sandwiches and no rice box.",
          "Two rice boxes and no sandwich.",
          "A rice box and two sandwiches."
        ],
        "ans": 0,
        "tag": "更新資訊",
        "why": "10:05 的訊息把餐點整個換掉，改成一個飯盒加一份三明治。兩份三明治是 10:00 那則舊訊息，已經作廢；把兩則加起來就會變成一個飯盒配兩份三明治。Two rice boxes and no sandwich 則多算了一個飯盒、少了三明治。",
        "q": "What food did Ben order in his last message?"
      },
      {
        "opts": [
          "Three.",
          "One.",
          "Four.",
          "Two."
        ],
        "ans": 1,
        "tag": "優惠條件",
        "why": "10:05 的訊息說茶仍要兩杯。優惠寫每個飯盒送一杯，Ben 只點了一個飯盒，所以兩杯中只要付一杯。",
        "q": "How many teas does Ben need to pay for?"
      },
      {
        "opts": ["$115.","$100.","$110.","$130."],
        "ans": 0,
        "tag": "整合計算",
        "why": "10:05 的新訂單是飯盒 60 元、三明治 40 元和兩杯茶。飯盒送一杯茶，只需付另一杯 15 元，共 115 元。100 元漏了付費茶，130 元把免費的茶也算進去，110 元是原先的兩份三明治和兩杯茶。",
        "q": "How much is Ben's new order?"
      }
    ]
  }
]);

module.exports.phrase.push({"q": "We have a music class twice ___ week, on Tuesdays and Fridays.", "opts": ["a", "an", "at", "by"], "ans": 0, "tag": "twice a week", "why": "一週兩次說 twice a week，a 在這裡有「每一」的意思。week 以子音開頭，不用 an；at、by 不能放在 twice 和 week 之間表示頻率。"});
module.exports.phrase.push({"q": "My little brother is afraid ___ the dark. He sleeps with a light on.", "opts": ["of", "by", "to", "for"], "ans": 0, "tag": "be afraid of", "why": "怕的是黑暗，the dark 是名詞，前面用 of。若後面接動作才可用 to 加原形。"});
module.exports.grammar.push({"q": "How ___ bread is there in the bag?", "opts": ["much", "many", "often", "long"], "ans": 0, "tag": "不可數名詞", "why": "bread 在這裡指麵包的量，本身不可數，所以用 How much。改問幾片才說 How many slices of bread。"});
module.exports.grammar.push({"q": "My cousin and I ___ at the park yesterday morning.", "opts": ["were", "was", "are", "is"], "ans": 0, "tag": "過去式", "why": "昨天早上用過去式，表哥和我合起來是兩人，所以選 were。was 只配單數主詞；are、is 是現在式，不合 yesterday morning。"});

module.exports.cloze.push({
  "title": "週五那袋麵包",
  "passage": "I help at my aunt’s bread shop on Fridays. We usually __1__ all the bread before seven. Last Friday, it rained all afternoon. At seven, three bags of bread were still on the table.\n\nMy aunt pointed to the bags. “There is a bus stop next to our shop. __2__.” I put the bags in a box by the door. Three people at the bus stop saw the box and came in. They each took one bag.\n\nNothing was left in the box. The next day I __3__ my aunt about the three people. She smiled. “We can do it again next Friday. __4__.”",
  "items": [
    {
      "opts": [
        "sell",
        "sells",
        "sold yesterday",
        "are sell"
      ],
      "ans": 0,
      "tag": "現在式與習慣",
      "why": "前面用 on Fridays 說平常習慣，usually 也是線索。主詞是 We，現在式用 sell。"
    },
    {
      "opts": [
        "The people there can have the bread",
        "The bread in these bags is all gone",
        "Put the bags under our table again",
        "Only people in the shop can see the bus stop"
      ],
      "ans": 0,
      "tag": "用行動推斷提議",
      "why": "下一段的人從站牌走進店裡，每人拿一袋。阿姨先提站牌，就是想到等車的人可以拿麵包。麵包還在桌上沒被拿完，阿姨也沒說要放回桌下，站牌更不是只有店內的人看得到。"
    },
    {
      "opts": [
        "told",
        "tell",
        "tells",
        "telling"
      ],
      "ans": 0,
      "tag": "過去簡單式",
      "why": "敘事交代隔天已發生的事，後面 She smiled 也是過去式。tell 的過去式是 told。"
    },
    {
      "opts": [
        "Let’s put a sign on the box",
        "Let’s put the bread back in the bags now",
        "Let’s close the door at six every Friday",
        "Let’s take the bus with the three people"
      ],
      "ans": 0,
      "tag": "前後文中的下一步",
      "why": "阿姨說下週五可以再做一次，指再用箱子送出剩麵包。在箱子上放紙牌能讓等車的人知道用途。阿姨沒說要把麵包裝回袋子、每週六點關門，或陪三個人去搭車。"
    }
  ]
});

module.exports.reading.push({
  "title": "週五要買幾張票？",
  "passage": "SCHOOL FILM DAY · This Friday\n\nOne ticket: NT$30.\nThree tickets together: NT$75.\nRoom 3 opens at 4:00 p.m. The film starts at 4:20.\nNo food in Room 3. Water is OK.\n\nTina: My sister and I want to see the film. We have NT$80 in all.\nBen: I want to see it, too. Can I come with you?\nTina: Sure. Let’s buy our tickets together.",
  "items": [
    {
      "q": "How much do the three students need to pay in all?",
      "opts": [
        "NT$75.",
        "NT$30.",
        "NT$80.",
        "NT$90."
      ],
      "ans": 0,
      "tag": "依條件選擇價目",
      "why": "Tina、她妹妹和 Ben 共三人，一起買符合三張 75 元的方案。90 元是把三張都當成單張買。"
    },
    {
      "q": "Tina comes to Room 3 at 4:10. What is true then?",
      "opts": [
        "The room is open, but the film is not on yet.",
        "The room is still closed. The door opens at 4:20 p.m.",
        "The film starts at that time.",
        "The film is already on. It started at 4:00."
      ],
      "ans": 0,
      "tag": "區分開始時間",
      "why": "門在 4:00 開，4:20 是電影開始的時間，不是開門時間。4:10 時門已開、電影還沒開始。"
    },
    {
      "q": "What can Ben bring into Room 3?",
      "opts": [
        "A bottle of water.",
        "A bag of bread from home.",
        "A box of rice.",
        "An apple."
      ],
      "ans": 0,
      "tag": "把公告規則用在情境",
      "why": "公告說食物不可帶進去，水可以。bread、rice、apple 都是食物。"
    }
  ]
});

module.exports.cloze.push({
  "title": "不是我的袋子",
  "passage": "I help at my father’s fruit shop every Sunday. I usually __1__ the fruit on the table before we open. Last Sunday, Dad put two orders in white bags. One customer took the wrong bag. The other bag was still in the shop.\n\nA woman came back at ten. “This bag has two pears and __2__ grapes,” she said. “But I bought three apples.” Dad opened the white bag by the door. __3__.\n\nThe woman took the apples. At noon, a man came back to get his order. “Two pears and some grapes?” Dad asked. The man smiled. “Yes. __4__.”",
  "items": [
    {
      "opts": [
        "put",
        "puts",
        "putting",
        "am put"
      ],
      "ans": 0,
      "tag": "現在簡單式",
      "why": "every Sunday 和 usually 說的是例行工作，主詞 I 用原形 put。"
    },
    {
      "opts": [
        "some",
        "much",
        "a little",
        "a"
      ],
      "ans": 0,
      "tag": "可數複數量詞",
      "why": "grapes 是可數複數，some grapes 表示一些葡萄。a little 和 much 接不可數的量。"
    },
    {
      "opts": [
        "There were three apples inside",
        "The woman’s pears were in it",
        "The bag was full of grapes",
        "There was nothing in it"
      ],
      "ans": 0,
      "tag": "跨句核對內容",
      "why": "女士買了三顆蘋果，卻拿到梨與葡萄。下一句說她拿走蘋果，所以爸爸打開的另一袋裡有三顆蘋果。梨與葡萄已經在女士手上，下一句又說她拿走蘋果，所以這袋不會是女士的梨、滿袋葡萄或空袋。"
    },
    {
      "opts": [
        "That is my bag",
        "I bought three apples",
        "I work at this shop on Sundays",
        "The shop is not open now"
      ],
      "ans": 0,
      "tag": "人物與物件",
      "why": "爸爸問的是兩顆梨加葡萄。男子回答 Yes，表示這袋正是他的。三顆蘋果是上一位顧客的。週日在店裡幫忙的是「我」，文中也沒說店沒開，所以 I work at this shop on Sundays、The shop is not open now 都不合。"
    }
  ]
});

module.exports.reading.push({
  "title": "便當晚到十分鐘",
  "passage": "LUNCH BOX ORDER · Room 706\n\nOrders on the board at 11:00\nLin: rice and chicken\nBo: noodles\nYi: rice and fish\n\n11:15 · Bo: Sorry. Rice and fish for me, please. No noodles.\n11:20 · Shop: Fish is all gone. We have chicken or eggs with rice.\n11:22 · Yi: Eggs, please.\n11:23 · Bo: Chicken for me, then.\n11:30 · Shop: We are ten minutes late. Free tea for everyone who ordered a box.",
  "gloss": "order 點餐；free 免費的",
  "items": [
    {
      "q": "Who finally ordered the same lunch as Lin?",
      "opts": [
        "Bo.",
        "Yi.",
        "No one.",
        "Both Bo and Yi."
      ],
      "ans": 0,
      "tag": "合併變動訊息",
      "why": "Lin 原先點雞肉飯且沒有更改。Bo 最後選雞肉，Yi 選蛋，只有 Bo 和 Lin 一樣。"
    },
    {
      "q": "Why didn’t Bo get rice and fish?",
      "opts": [
        "The shop had no fish left.",
        "He kept his first order.",
        "He did not want rice.",
        "The shop did not see his messages."
      ],
      "ans": 0,
      "tag": "讀取更新原因",
      "why": "Bo 11:15 確實要魚飯，但店家 11:20 說魚賣完了。他才改選雞肉。他 11:15 已改單，沒有維持原本的麵；他要的就是飯；店家有回覆，表示看到了訊息。"
    },
    {
      "q": "Who gets free tea?",
      "opts": [
        "All three students.",
        "Only the students with chicken.",
        "Only the students with fish.",
        "Only Bo, because he changed his order."
      ],
      "ans": 0,
      "tag": "套用補償規則",
      "why": "11:30 的條件是有訂餐盒就送茶。三人都有訂，和有沒有改單、點什麼都無關。"
    }
  ]
});

module.exports.reading.push({
  "title": "跑鞋的兩個價錢",
  "passage": "BLUE SHOES · School Sale\n\nPair A: NT$500, size 22 only\nPair B: NT$650, sizes 22 and 24\nPair C: NT$800, size 24 only\nFriday: NT$100 off Pair B only, with a school card.\n\nNora wears size 24. She went to the sale on Friday. She had NT$600 and her school card. Her sister wears size 22 but went on Thursday with NT$550.",
  "gloss": "NT$100 off 打折少 100 元",
  "items": [
    {
      "q": "Which pair is Nora’s size and costs no more than NT$600?",
      "opts": [
        "Pair B.",
        "Pair A.",
        "Pair C.",
        "Both Pair B and Pair C."
      ],
      "ans": 0,
      "tag": "同時核對價格和尺寸",
      "why": "Nora 需要 24 號。B 原價 650 元，週五出示學生證後是 550 元，符合預算。A 尺寸不合，C 太貴。"
    },
    {
      "q": "How much is Pair B for Nora’s sister on Thursday?",
      "opts": [
        "NT$650.",
        "NT$550.",
        "NT$500.",
        "NT$800."
      ],
      "ans": 0,
      "tag": "分辨折扣日期",
      "why": "折扣只在週五，姐姐週四去，B 是 650 元。550 元是週五出示證件後的價格。"
    },
    {
      "q": "Which pair fits Nora’s sister and is within her NT$550 budget?",
      "opts": [
        "Pair A.",
        "Pair B.",
        "Pair C.",
        "Any pair at the sale."
      ],
      "ans": 0,
      "tag": "套用兩個條件",
      "why": "A 是 22 號、500 元，兩條件都符合。B 週四仍是 650 元；C 尺寸與預算都不合。"
    }
  ]
});

module.exports.phrase.push({
  "q": "Jay ___ two stops too early. He had to wait for another bus.",
  "opts": [
    "got off",
    "got up",
    "stayed up",
    "took off"
  ],
  "ans": 0,
  "tag": "get off",
  "why": "他提早兩站下車，所以得等下一班公車。get off 是下車，get up 是起床。"
});

module.exports.grammar.push({
  "q": "I know the library is open now. I ___ there an hour ago.",
  "opts": [
    "was",
    "am",
    "were",
    "are"
  ],
  "ans": 0,
  "tag": "be 動詞過去式",
  "why": "第一句談現在，第二句 an hour ago 改談一小時前。主詞 I 要用 was。am、are 是現在式，不合 an hour ago；were 不配主詞 I。"
});

module.exports.phrase.push({
  "q": "Mia usually sleeps until seven, but her train leaves at six tomorrow. Before bed, she sets her alarm for five in the morning. That is when she needs to ___.",
  "opts": [
    "get up",
    "get off",
    "get back",
    "get in"
  ],
  "ans": 0,
  "tag": "get up",
  "why": "火車六點開，她要在五點從床上起來。get off 是下車；get back 是返回；get in 是進入。"
});

module.exports.phrase.push({
  "q": "Hank plays tennis on Tuesdays and Saturdays. He plays ___.",
  "opts": [
    "twice a week",
    "once a month",
    "twice a day",
    "every other Saturday"
  ],
  "ans": 0,
  "tag": "twice a week",
  "why": "同一星期有週二與週六兩次，選 twice a week。其他分別是每月一次、每天兩次、隔週六一次。"
});

module.exports.phrase.push({
  "q": "I can’t hear my little brother from the back of the room. Can you ask him to read the words more ___?",
  "opts": [
    "loudly",
    "quickly",
    "slowly",
    "quietly"
  ],
  "ans": 0,
  "tag": "副詞修飾",
  "why": "說話者聽不到，需要更大的音量，用 more loudly。quickly 和 slowly 都是速度；more quietly 反而要求更小聲。"
});

module.exports.phrase.push({
  "q": "Can you cut the cake into eight pieces? There are eight children, and each child needs one ___.",
  "opts": [
    "piece of cake",
    "bowl of soup",
    "glass of milk",
    "bag of candy"
  ],
  "ans": 0,
  "tag": "a piece of",
  "why": "前面把蛋糕切成八塊，每人一塊用 one piece of cake。其他三個是湯、牛奶和糖果，並非前面的蛋糕。"
});

module.exports.phrase.push({
  "q": "The library is only a two-minute walk from my home. I don’t need a ride. I can go there ___.",
  "opts": [
    "on foot",
    "by train",
    "by plane",
    "by boat"
  ],
  "ans": 0,
  "tag": "on foot",
  "why": "離家兩分鐘步行即可到，on foot 表走路。其他是火車、飛機和船，和步行路程不符。"
});

module.exports.phrase.push({
  "q": "The room gets dark at night. Please ___ the books ___ on the shelf before it gets dark.",
  "opts": [
    "put / back",
    "take / off",
    "turn / on",
    "get / up"
  ],
  "ans": 0,
  "tag": "put back",
  "why": "書要回到書架，用 put the books back。take off 表移開而且接 on 不合；turn on 通常開啟電器；get up 表起身。"
});

module.exports.phrase.push({
  "q": "Tourists come from many places to see the purple flowers. This small town is famous ___ them.",
  "opts": [
    "for",
    "at",
    "under",
    "from"
  ],
  "ans": 0,
  "tag": "be famous for",
  "why": "花是城鎮出名的原因，用 for。at、under、from 都不能表這個固定搭配。"
});

module.exports.phrase.push({
  "q": "A: ___ does the school team practice? B: On Monday, Wednesday, and Friday every week.",
  "opts": [
    "How often",
    "How much",
    "How old",
    "How far"
  ],
  "ans": 0,
  "tag": "How often",
  "why": "列出每週三天是頻率答案。How much 問量或價格；How old 問年齡；How far 問距離。"
});

module.exports.phrase.push({
  "q": "We had a test the next morning. Bo tried to fall asleep early, but the rain was so loud that he had to ___ until midnight.",
  "opts": [
    "stay up",
    "give up",
    "get on",
    "look up"
  ],
  "ans": 0,
  "tag": "stay up",
  "why": "原要早睡卻到半夜還醒著，stay up 表保持清醒。give up 要看放棄什麼；get on 是上車等；look up 是查找或抬頭。"
});

module.exports.grammar.push({
  "q": "The kitchen is empty this morning. We don’t have ___ eggs to make the cake.",
  "opts": [
    "any",
    "a little",
    "much",
    "one of"
  ],
  "ans": 0,
  "tag": "some / any",
  "why": "否定句缺乏任一顆蛋，用 any。a little 和 much 接不可數名詞；one of 通常接 the 加複數名詞。"
});

module.exports.grammar.push({
  "q": "Nina rides her bike to school every weekday. She ___ take the bus to school.",
  "opts": [
    "doesn’t",
    "don’t",
    "isn’t",
    "aren’t"
  ],
  "ans": 0,
  "tag": "三單否定",
  "why": "主詞 She 是第三人稱單數，take 是一般動詞，用 doesn’t。don’t 不合主詞，isn’t 和 aren’t 不能直接接原形 take。"
});

module.exports.grammar.push({
  "q": "A: ___ your uncle sell fruit here every Saturday? B: Yes, he does.",
  "opts": [
    "Does",
    "Do",
    "Is",
    "Did"
  ],
  "ans": 0,
  "tag": "三單問句",
  "why": "every Saturday 和 does 表現在習慣，問單數 uncle 用 Does。Do 不配單數，Is 後不能接原形 sell，Did 問過去。"
});

module.exports.grammar.push({
  "q": "The club met for the first time on July 3. A year later, it met again on the same date. When was the second meeting? It was on ___.",
  "opts": [
    "July 3",
    "June 3",
    "July 13",
    "March 7"
  ],
  "ans": 0,
  "tag": "日期問答",
  "why": "date 一樣就保留 7 月 3 日，只改年份。June、July 13 和 March 7 都改掉了月或日。"
});

module.exports.grammar.push({
  "q": "We found four little ___ by the window. Their mother came back soon.",
  "opts": [
    "birds",
    "bird",
    "a bird",
    "the bird"
  ],
  "ans": 0,
  "tag": "可數名詞複數",
  "why": "four 後用可數名詞複數 birds。其他選項都只有一隻，且不能直接放在 four 後。"
});

module.exports.grammar.push({
  "q": "I do not use the swimming pool every week. I go about once every two months, so I ___ go there.",
  "opts": [
    "seldom",
    "always",
    "usually",
    "often"
  ],
  "ans": 0,
  "tag": "頻率副詞",
  "why": "每兩個月約一次是很不常，seldom 符合。always、usually、often 都表示較高頻率。"
});

module.exports.grammar.push({
  "q": "Why did Jay ___ the door this morning? It is cold outside.",
  "opts": [
    "open",
    "opens",
    "opened",
    "opening"
  ],
  "ans": 0,
  "tag": "過去式問句",
  "why": "助動詞 did 已標明過去，主要動詞用原形 open。opens 是現在三單；opened 又標一次過去；opening 是 V-ing。"
});

module.exports.cloze.push({
  "title": "可以先去哪一攤？",
  "passage": "At the school fair, each team got one small card to try two games. On the card, one circle was for the ring game and one was for the ball game. I usually __1__ the ring game first, but its line was long today.\n\nA boy at the ball game said, “You can play here first. __2__.” He marked only the circle next to the ball. I kept the card.\n\nAfter lunch I went back to the ring game. There were no people in line. The girl at the table looked at my card. The ring circle __3__. “You still have one game,” she said. I played and missed all three times. I got no prize, but I was happy. __4__.",
  "gloss": "school fair 園遊會；mark 做記號",
  "items": [
    {
      "opts": [
        "play",
        "plays",
        "playing",
        "am play"
      ],
      "ans": 0,
      "tag": "現在式與習慣",
      "why": "usually 表例行選擇，主詞 I 用原形。plays 是三單；playing 需要搭配助動詞；am play 無法組成時態。"
    },
    {
      "opts": [
        "You can use the other circle later",
        "You must give me both circles now",
        "You need to buy a new card for the ring game",
        "We use the ring circle for every game today"
      ],
      "ans": 0,
      "tag": "用行動推斷提議",
      "why": "男生只在球類的圓圈做記號，作者保留卡片且能再玩。兩圈一次用掉、新買卡或每場都畫套圈的位置均與他的做法衝突。"
    },
    {
      "opts": [
        "was still empty",
        "was already marked twice",
        "showed my name",
        "had the same mark as the ball circle"
      ],
      "ans": 0,
      "tag": "跨句核對內容",
      "why": "前面只畫球類那格，女生才說還有一場。雙記號或跟球格相同會讓它已用掉；沒有填名字。"
    },
    {
      "opts": [
        "I got to try both games before the fair ended",
        "We lost the card before the first game",
        "I still needed to go back to the ball game",
        "The girl gave me the biggest prize at the fair"
      ],
      "ans": 0,
      "tag": "整合結果",
      "why": "作者先玩球再玩套圈，沒得獎也完成兩場。卡片一直保留；球類早已玩過；沒有拿獎。"
    }
  ]
});

module.exports.cloze.push({
  "title": "第一張車票去哪了？",
  "passage": "I went to the town library with Aunt Lin last Thursday. We took a bus and bought two tickets. “Show me your tickets before you get off,” the driver said. I first put mine in my right pocket. Aunt Lin put hers in her bag.\n\nWhen the bus stopped, I __1__ my ticket, but my right pocket was empty. I looked under my seat. There were a few papers, but there was __2__ ticket there.\n\nAunt Lin said, “Did you have anything in your right pocket before the ride?” I remembered a hole in that pocket, so I __3__ my hand into the pocket on the other side. I found the ticket next to my keys. “Now I remember,” I said. “__4__.”",
  "gloss": "pocket 口袋",
  "items": [
    {
      "opts": [
        "looked for",
        "look for",
        "looks for",
        "looking for"
      ],
      "ans": 0,
      "tag": "過去簡單式",
      "why": "故事明示 last Thursday，找票是已完成的過去動作用 looked for。look for 說現在，looks for 也不合主詞，looking for 缺助動詞。"
    },
    {
      "opts": [
        "no",
        "any",
        "many",
        "some"
      ],
      "ans": 0,
      "tag": "否定句數量",
      "why": "找到紙張卻沒找到票，後面是單數 ticket，there was no ticket 合適。any 不能在這個肯定語序表無；many 要接複數；some 會說有一張。"
    },
    {
      "opts": [
        "put",
        "puts",
        "putting",
        "was put"
      ],
      "ans": 0,
      "tag": "過去式",
      "why": "接著我把手伸到另一邊口袋，put 的過去式和原形同形。puts 不合主詞；putting 缺助動詞；was put 會變被動且後接 my hand 不通。"
    },
    {
      "opts": [
        "I moved the ticket to the safer pocket",
        "The driver kept my ticket at the front",
        "My aunt gave her ticket to someone else",
        "I bought another ticket under the seat"
      ],
      "ans": 0,
      "tag": "用兩項資訊推論",
      "why": "右口袋有洞，票在另一邊，合理重建是票移到更安全處。司機未代保管；阿姨票未轉送；座位底下沒有新買票的線索。"
    }
  ]
});

module.exports.reading.push({
  "title": "誰還要再看一次通知？",
  "passage": "SATURDAY SCHOOL CLEANUP\n\n8:30 · Meet by the gym.\n8:45 · Team One starts in the hall. Team Two starts in the garden.\n9:15 · Team One moves to the garden. Team Two moves to the hall.\n10:00 · Everyone puts the bags by the gate.\n\nAt 9:05, Ivy from Team Two sees a friend walk toward the hall. She says, “Come with me first. In ten minutes we can both go there.”",
  "items": [
    {
      "q": "Where should Ivy and her friend be at 9:05 if both are in Team Two?",
      "opts": [
        "In the garden.",
        "In the hall with Team One.",
        "By the gym.",
        "By the gate."
      ],
      "ans": 0,
      "tag": "把公告規則用在情境",
      "why": "9:05 在開始到換區之間，二隊先在花園。大廳這時是一隊在用，體育館只是集合點，門口是最後放垃圾袋處。"
    },
    {
      "q": "Why does Ivy ask the friend to wait ten minutes before going to the hall?",
      "opts": [
        "Team Two changes places at 9:15.",
        "The hall opens at 10:00.",
        "The gym is ten minutes past the gate.",
        "The friend needs a new bag by 9:05."
      ],
      "ans": 0,
      "tag": "時間計算",
      "why": "9:05 再過十分鐘是換區時間，大廳才輪到二隊。10:00 指放袋；沒說路程；也沒要求新袋。"
    },
    {
      "q": "Where do both teams take their bags when they finish?",
      "opts": [
        "To the gate.",
        "To the garden.",
        "To the hall.",
        "To the gym."
      ],
      "ans": 0,
      "tag": "核對敘述",
      "why": "10 點 everybody 共同行動是在門口放袋。其他地點分別是作業地點或早上集合地點。"
    }
  ]
});

module.exports.reading.push({
  "title": "杯裡的刻度和兩張紙條",
  "passage": "Before leaving home, Kai wrote on the kitchen board: “I put 500 ml of water in the plant cup. Do not add more today.” At noon, Aunt Sue wrote below it: “I used 200 ml from the cup for the plant. There is still some water in the cup.” At three o’clock, Dad saw both notes. He used another 100 ml from the cup for the plant. He wrote down how much was left.",
  "gloss": "ml 毫升",
  "items": [
    {
      "q": "How much water was left after Dad used some?",
      "opts": [
        "200 ml.",
        "300 ml.",
        "400 ml.",
        "500 ml."
      ],
      "ans": 0,
      "tag": "整合計算",
      "why": "最早 500，午間用 200，下午用 100，剩 200。300 是第一次使用後，400 漏了第一次，500 是起始量。"
    },
    {
      "q": "Why was Dad able to use water from the cup without adding more?",
      "opts": [
        "Aunt Sue used only part of the water.",
        "Kai put more water into it at noon.",
        "The cup was empty before Dad came home.",
        "Dad got his water from a different cup."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "Sue 只用 200，還說杯有水，所以 Dad 可照舊用。Kai 沒有午間補水；杯未空；Dad 也是從 the cup 取用。"
    },
    {
      "q": "What did Kai want people to do about the cup that day?",
      "opts": [
        "Use it without putting in more water.",
        "Put another 500 ml in the cup.",
        "Fill it to 500 ml at three o’clock.",
        "Take the cup away from the plant."
      ],
      "ans": 0,
      "tag": "套用公告規則",
      "why": "不再加水仍可取出，兩人就是這樣做。Kai 沒有要人再加 500 ml、在三點補滿或移走杯子。"
    }
  ]
});

module.exports.reading.push({
  "title": "桌遊要在哪一天歸還？",
  "passage": "GAME TABLE · Class 703\n\nTake a game on Monday → bring it back Wednesday.\nTake a game on Wednesday → bring it back Friday.\nThere are no game loans on Friday.\n\nBo took Card Race on Monday. On Wednesday he put it back and took Five Towers. Lee came on Friday and asked to take Card Race. The teacher pointed to the last line of the notice.",
  "gloss": "game loan 遊戲外借",
  "items": [
    {
      "q": "When does Bo need to return Five Towers?",
      "opts": [
        "Friday.",
        "Wednesday.",
        "Monday.",
        "The next time he plays Card Race."
      ],
      "ans": 0,
      "tag": "套用兩個條件",
      "why": "Five Towers 週三借，所以週五還。週三是還 Card Race 的日期，週一是最早借第一款的日期。"
    },
    {
      "q": "Why did the teacher point to the notice?",
      "opts": [
        "Lee chose a day when games cannot go out.",
        "Card Race had no cards when it came back.",
        "Lee had to return Five Towers first.",
        "The class lends one game each week."
      ],
      "ans": 0,
      "tag": "套用公告規則",
      "why": "最後一條說週五不外借，即使 Card Race 已還也不能借。沒有卡片缺件或 Lee 借過 Five Towers 的資訊；Bo 一週借了兩款。"
    },
    {
      "q": "What can be learned about Bo on Wednesday?",
      "opts": [
        "He returned one game and borrowed another.",
        "He could not take a game because it was Friday.",
        "He kept Card Race for the rest of the week.",
        "He put both games back on the table."
      ],
      "ans": 0,
      "tag": "整合結果",
      "why": "週三先還 Card Race，再借 Five Towers。不是週五、沒留著第一款、也沒還兩款。"
    }
  ]
});

module.exports.reading.push({
  "title": "名字卡該放在哪一幅畫前？",
  "passage": "At the art show, each student had a painting on a table. A card with the student’s name went in front of every painting. After lunch, three cards fell on the floor. Kim put back the card with “Lia” next to a picture of a boat. “Not there,” said Lia. “My picture has no boat. The biggest thing in it is a yellow house.” Kim looked at the other two paintings. One showed a house in the snow. The other showed a yellow house close to the sea.",
  "items": [
    {
      "q": "Which painting should have Lia’s card?",
      "opts": [
        "A yellow house near the water.",
        "A boat at the art show.",
        "A house in the snow.",
        "Any of the three paintings."
      ],
      "ans": 0,
      "tag": "人物與物件",
      "why": "Lia 說沒有船、最大物件是黃房子。海邊黃房子符合；船圖、雪中房屋或任一張均不符合已給的線索。"
    },
    {
      "q": "Who first put Lia’s card in the wrong place?",
      "opts": [
        "Kim.",
        "Lia.",
        "The person who painted the snow.",
        "A student who came after the show."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "Kim 把 Lia 的卡先放在船圖旁；Lia 是指出錯誤的人。沒說另外兩類的人移動卡片。"
    },
    {
      "q": "What did “it” in Lia’s words refer to?",
      "opts": [
        "Her own painting.",
        "Her name card.",
        "The floor.",
        "The picture with a boat."
      ],
      "ans": 0,
      "tag": "代名詞指涉",
      "why": "Lia 說自己的畫沒有船，再描述畫裡最大的東西，所以 it 指她自己的畫，不是有船的那幅。"
    }
  ]
});

module.exports.cloze.push({
  "title": "公車來了兩次",
  "passage": "Last Sunday, Jo and her dad went to a park. They __1__ a bus at Main Street. Jo sat by the door and put her yellow hat on the seat next to her. At the park they got off. Jo looked in her bag and found __2__ hat in it. “I put it beside me on the bus,” she said.\n\nHer dad looked at the bus sign. Dad found their bus number on the schedule. It showed that the bus went from Main Street to the park and then came back the same way. “__3__,” Dad said. “Our driver can be here again at noon.”\n\nAt noon, Jo saw their bus. The driver opened the door. He had Jo's hat in his hand. “I saw it on the seat,” he said. Jo thanked him. “__4__,” she told her dad.",
  "gloss": "stop 公車站；driver 司機",
  "items": [
    {
      "opts": [
        "took",
        "take",
        "takes",
        "taking"
      ],
      "ans": 0,
      "tag": "過去式不規則",
      "why": "last Sunday 表過去，搭車用 take a bus 的過去式 took。take、takes 表現在，taking 缺助動詞。"
    },
    {
      "opts": [
        "no",
        "many",
        "any",
        "few"
      ],
      "ans": 0,
      "tag": "否定句數量",
      "why": "Jo 在包裡沒找到帽子，found no hat 表一頂也沒有。many、few 接複數；any 不能在這句肯定形式直接表「沒有」。"
    },
    {
      "opts": [
        "The same bus can come back here",
        "We need to walk home right away",
        "Your hat is already in my bag",
        "The bus stops here only at night"
      ],
      "ans": 0,
      "tag": "前後文中的下一步",
      "why": "看站牌知道同一輛車走原路，接著爸爸指明中午可能回來。沒要立刻走、帽子未找到、也不是只在夜間停。"
    },
    {
      "opts": [
        "Next time I will check my seat first",
        "We should always leave our hats on the bus",
        "I think my hat is still at Main Street",
        "The driver did not know where the hat was"
      ],
      "ans": 0,
      "tag": "整合結果",
      "why": "帽子遺在座位，下次下車前先檢查可避免再發生。不是該把帽子留車上，帽已找回，司機也知道位置。"
    }
  ]
});

module.exports.cloze.push({
  "title": "多做的一份早餐",
  "passage": "The cooking club meets every Saturday. Last week each pair made two cups of fruit salad, one for each student. Jen opened the box. “There aren't __1__ apples,” she said. The club had only bananas and oranges. Their teacher showed them a recipe for those two fruits. “First cut one banana into small pieces. Then add two __2__ of orange.”\n\nA new student, Ari, came in late. Every pair already had two people. Jen looked at her big bowl. There was enough for another cup. “__3__,” she told Ari. Ari got a clean cup from the teacher and joined them.\n\nAfter the meal, the teacher changed the note for the next meeting. “Every pair can make a little extra if there is enough fruit.” Jen said, “__4__.”",
  "gloss": "recipe 食譜；serve 供應",
  "items": [
    {
      "opts": [
        "any",
        "much",
        "a little",
        "one"
      ],
      "ans": 0,
      "tag": "some / any",
      "why": "apples 是複數，否定句用 any 表沒有。much 和 a little 配不可數名詞；one 不能直接修飾複數。"
    },
    {
      "opts": [
        "pieces",
        "piece",
        "a piece",
        "piece's"
      ],
      "ans": 0,
      "tag": "可數名詞複數",
      "why": "two 後用 pieces 複數，pieces of orange 是兩小塊橘子。piece 是單數，a piece 又多一個數量，piece's 是所有格。"
    },
    {
      "opts": [
        "We can fill one more cup for you",
        "You need to find another kind of fruit first",
        "Only the teacher can have what is in this bowl",
        "Everyone should leave their cups at home today"
      ],
      "ans": 0,
      "tag": "用行動推斷提議",
      "why": "Jen 看見碗裡還能裝一杯，Ari 拿乾淨杯加入。無須找水果，沙拉並非教師專用，也沒有不帶杯的要求。"
    },
    {
      "opts": [
        "That can help when another person joins in",
        "That will stop anyone from coming to the next meal",
        "We should use less fruit for every pair from now on",
        "We can make extra food even when there is no fruit"
      ],
      "ans": 0,
      "tag": "整合結果",
      "why": "有多餘水果才多做，便可分給後加入的人。未要阻止加入或減量；沒水果也做不出。"
    }
  ]
});

module.exports.cloze.push({
  "title": "兩次敲門",
  "passage": "Our classroom has two doors. We usually __1__ the door by the stairs. A sign on that door says “Knock twice.” Today we used the other door because the first one had a new coat of paint.\n\nAt noon, Lo came to bring us our class books. She knocked twice at the door by the stairs. We __2__ in the room, but we could not hear her over the music. Then she saw a note: “Use the other door today.” She went there and rang the bell. “__3__,” Ni said, and he opened it.\n\nLo gave us the books. “You can put a copy of the note at the bottom of the stairs,” she said. “__4__.”",
  "gloss": "sign 標示；bell 鈴",
  "items": [
    {
      "opts": [
        "use",
        "uses",
        "using",
        "to use"
      ],
      "ans": 0,
      "tag": "現在式與習慣",
      "why": "usually 表平常習慣，主詞 We 接原形 use。uses 配第三人稱單數；using 和 to use 都缺少能作為本句謂語的動詞。"
    },
    {
      "opts": [
        "were",
        "was",
        "are",
        "be"
      ],
      "ans": 0,
      "tag": "過去式 be 動詞",
      "why": "當時已是過去，We 用 were。was 配單數，are 說現在，be 原形不能單獨當這句謂語。"
    },
    {
      "opts": [
        "Someone is at the other door now",
        "The music is coming from the stairs",
        "No one can bring the books to us",
        "The door by the stairs is open again"
      ],
      "ans": 0,
      "tag": "跨句核對內容",
      "why": "Lo 改到另一扇門按鈴，Ni 才開門。音樂在教室，Lo 已送書來，樓梯門仍停用。"
    },
    {
      "opts": [
        "People can read it before they go upstairs",
        "That will make the books easier to carry",
        "The books will be ready before we hear the bell",
        "We can play our music outside from now on"
      ],
      "ans": 0,
      "tag": "找目的",
      "why": "將同一告示放樓梯底，來客不用先上樓到停用的門才發現。所提做法與書重、備書或移放音樂無關。"
    }
  ]
});

module.exports.reading.push({
  "title": "怎樣拿到四人份的熱茶？",
  "passage": "TEA SHOP\nOne cup: NT$30\nOne pot: NT$90. It makes four cups.\nThe evening offer starts at six. From six until closing, a pot is NT$80. The price for one cup stays the same.\n\nAnnie and three friends get there at 5:45. Each friend wants one cup, and Annie does too. They have NT$100 together. “I don't want to wait,” says Annie. “We can drink tea now and still have some money.”",
  "gloss": "pot 壺；order 點餐",
  "items": [
    {
      "q": "Which order follows Annie's plan?",
      "opts": [
        "One pot at 5:45.",
        "Four single cups at 5:45.",
        "One pot after six.",
        "Two single cups and one pot at 5:45."
      ],
      "ans": 0,
      "tag": "同時核對價格和尺寸",
      "why": "一壺可倒四杯，5:45 買 90 元，毋須等且有找。四杯 120；晚間才買要等；兩杯加一壺要 150。"
    },
    {
      "q": "How much would they save by waiting until six to buy a pot?",
      "opts": [
        "NT$10.",
        "NT$20.",
        "NT$30.",
        "NT$80."
      ],
      "ans": 0,
      "tag": "整合計算",
      "why": "同一壺原價 90，六點後 80，差 10。80 是晚間售價，不是省下的金額。"
    },
    {
      "q": "What does Annie care about when she makes the plan?",
      "opts": [
        "Drinking before the evening price starts.",
        "Getting the lowest price even if it takes time.",
        "Making sure each person buys a pot.",
        "Having exactly enough to buy four separate cups."
      ],
      "ans": 0,
      "tag": "找目的",
      "why": "她說不想等，方案需當下能喝且不超支。她沒要各買一壺或堅持四杯分開買。"
    }
  ]
});

module.exports.reading.push({
  "title": "週末少拍的一張照片",
  "passage": "On Saturday, the school photo group went to Lake Town. In the morning, Max took many pictures of ducks from a boat. After lunch, their teacher asked everyone to take a picture of a place they wanted to remember. Ana took one of the small train station. Max left his camera in his lunch bag. He only watched the people get on the train.\n\nOn Monday, the group chose pictures for a book. Ana gave Max a copy of her station photo. Max put it next to his duck photos. “This was my favorite part of the day,” he said, pointing to the station.",
  "gloss": "cover 封面；boat ride 搭船行程",
  "items": [
    {
      "q": "When did Ana take the station photo?",
      "opts": [
        "During the afternoon part of the trip.",
        "On the boat that morning.",
        "When the class chose the book photos.",
        "Before the group went to Lake Town."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "午餐後才請大家拍想記得的地方，Ana 當時拍車站。船上是早上，選書圖在週一，出發前尚未到車站。"
    },
    {
      "q": "Why did Max use Ana's photo in the book?",
      "opts": [
        "He did not take his own picture of the station.",
        "His own picture of the station was too dark.",
        "The teacher said duck photos could not be used.",
        "Ana could not put her picture into the book."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "Max 的相機放在午餐袋，下午只看人上車，沒有拍到車站。無照片太暗、禁用鴨照或 Ana 不能用的規定。"
    },
    {
      "q": "What can we tell about Max's favorite part?",
      "opts": [
        "He enjoyed it even though he did not take a photo then.",
        "He could remember it because he took many pictures there.",
        "It was the morning boat ride with the ducks.",
        "He liked it because he took the photo himself."
      ],
      "ans": 0,
      "tag": "用兩項資訊推論",
      "why": "他指向車站說最喜歡，而當時他沒拍照。最喜歡的不是早上的船；車站照片是 Ana 拍的，不是他自己拍。"
    }
  ]
});

module.exports.reading.push({
  "title": "早餐攤的兩欄紀錄",
  "passage": "At the school fair, Class 702 had a toast stand. There was only one tray of each kind. The class wrote down when each kind went on sale and when it sold out.\n\nFOOD / ON SALE FROM / SOLD OUT AT\nCheese toast / 8:00 / 8:40\nEgg toast / 8:20 / 8:55\nApple toast / 8:30 / 9:10\n\nSam came at nine. He wanted cheese toast. “We sold it all before you got here,” said Jen.",
  "gloss": "tray 托盤；sell out 賣完",
  "items": [
    {
      "q": "What was the first kind to go on sale?",
      "opts": [
        "Cheese toast.",
        "Egg toast.",
        "Apple toast.",
        "Egg toast and apple toast."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "首盤時間依序 8:00、8:20、8:30，起司最早，蛋和蘋果吐司都比較晚。所以 Egg toast、Apple toast 和兩者合起來的答案都不對。"
    },
    {
      "q": "Which toast was still on sale at nine?",
      "opts": [
        "Apple toast.",
        "Egg toast.",
        "Cheese toast.",
        "Cheese and egg toast."
      ],
      "ans": 0,
      "tag": "套用兩個條件",
      "why": "9:00 已過蘋果吐司的開賣時間 8:30，還沒到售完時間 9:10。起司和蛋吐司分別在 8:40 和 8:55 賣完。所以 Egg toast、Cheese toast、Cheese and egg toast 九點時都已賣完。"
    },
    {
      "q": "In Jen’s words, what does “it all” mean?",
      "opts": [
        "All the cheese toast they made to sell.",
        "All the food at the whole school fair.",
        "Every kind of toast on the list.",
        "Every tray that Sam brought to school."
      ],
      "ans": 0,
      "tag": "代名詞指涉",
      "why": "Sam 問的是起司吐司，Jen 針對這種口味回答。九點還有蘋果吐司，不能指全部餐點或全部口味；Sam 沒帶托盤。"
    }
  ]
});

module.exports.reading.push({
  "title": "兩句 free，兩種意思",
  "passage": "Tai and Mo visited a model train show last Saturday. “It’s free after two,” Tai said before they left. They got there at one o’clock. A sign said the ticket was NT$50 until two. Tai sat on a bench.\n\nMo looked at his watch. “I’m free now, but I have to work at three. We can wait until two. Then we have only thirty minutes inside. The bus to work leaves at two thirty.” Tai looked at the first room. It had only a few trains, but it was the room he wanted to see. “Let's pay and go in now,” he said.",
  "gloss": "free 有空的／免費的；display 展示",
  "items": [
    {
      "q": "How much was a ticket when they arrived?",
      "opts": [
        "NT$50.",
        "NT$25.",
        "NT$0.",
        "NT$100."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "兩人一點到，兩點前每張 50。不要把兩張合計當一張或套到兩點後，也沒有 25 元售價。"
    },
    {
      "q": "What does “free” mean when Mo says it?",
      "opts": [
        "He has time before his next plan.",
        "He can get a ticket without paying.",
        "He can stay at the show through the night.",
        "He has a free bus ticket from the train show."
      ],
      "ans": 0,
      "tag": "用兩項資訊推論",
      "why": "Mo 說現在有空，但三點上班，談的是自己的時間。免費門票是 Tai 的另一個 free；沒有通宵或免費公車票。"
    },
    {
      "q": "Why does Tai decide to pay for a ticket?",
      "opts": [
        "They can start their visit one hour earlier.",
        "Paying helps them take a later bus to Mo’s job.",
        "He learns that the first room opens only after two.",
        "He wants to see every train before any other visitor does."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "兩人一點到，買票可立即進場；等免費入場要到兩點。提前一小時可多用一些參觀時間，公車班次不變。文中也未說第一間較晚開放或要比別人先看完。"
    }
  ]
});

module.exports.reading.push({
  "title": "怎麼找回沒有人認得的照片？",
  "passage": "In February, our class made a small book about the school. We put a photo on each page. At first, we wrote only the date below each photo. When we showed the book to the other classes, most readers knew the month but many could not tell where we took the pictures.\n\nJin brought an old envelope to class. It had a picture of a tree on it. Under the picture were a date, the name of a park, and the names of two people. “I don't know these people,” she said, “but I know where they were.” On the next day, we put the name of each place under its photo. We kept all the old dates. Two students from Class 703 read the book again. This time they could find the places without asking us.",
  "gloss": "envelope 信封；date 日期",
  "items": [
    {
      "q": "What did the class change after seeing Jin’s envelope?",
      "opts": [
        "They added a place to each photo.",
        "They put the photos in new envelopes.",
        "They used just the names of two people.",
        "They took the old dates out of the book."
      ],
      "ans": 0,
      "tag": "更新資訊",
      "why": "次日補拍攝地，原日期保留。沒改成裝信封，也沒只留人名。"
    },
    {
      "q": "How does Jin’s envelope help the class?",
      "opts": [
        "It shows what a name of a place can tell a reader.",
        "It proves the pictures were taken near the school.",
        "It shows that readers need to know the two people first.",
        "It tells the class how many pages to put in the book."
      ],
      "ans": 0,
      "tag": "找目的",
      "why": "即使不認識照片人物，地名也能交代他們在哪裡，正好補班書缺少的資訊。信封不能證明照片在學校附近、讀者須先認識那兩人，或書需多少頁。"
    },
    {
      "q": "What would the class most likely put under a new photo?",
      "opts": [
        "The day they took it and the place in it.",
        "The month when readers first looked at the book.",
        "The names of the students who read the book.",
        "The picture number without any other information."
      ],
      "ans": 0,
      "tag": "套用公告規則",
      "why": "新版把原日期與拍攝地並列，新照片應沿用這兩種資訊。讀者、閱讀月份或只有編號都沒解決拍攝地不明。"
    }
  ]
});

module.exports.reading.push({
  "title": "同一天的兩封留言",
  "passage": "NOTE FROM TEACHER, 8:10 A.M.\nThe gym is wet today. No ball practice there. We can use the open space behind the library. Bring water, and be there at four.\n\nTEXT FROM HANA, 12:30 P.M.\nI went behind the library at lunch. The workers are fixing the back door. Please use the gate next to the office. Your team can still use the same space at four.\n\nAt three thirty, Leo reads both notes. He has his water bottle. He tells his friend the time and the way in.",
  "gloss": "gym 體育館；practice 練習",
  "items": [
    {
      "q": "What is the place for practice?",
      "opts": [
        "The space behind the library.",
        "The gym they usually use.",
        "The room next to the office.",
        "The gate behind the gym."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "老師改用圖書館後方空地，Hana 說 same space 所以地點仍在那。體育館停用，辦公室旁是入口參照，不是練習地。"
    },
    {
      "q": "What does the second message change?",
      "opts": [
        "The gate that the team should use.",
        "The hour when the practice will start.",
        "The place where the team will play.",
        "The thing that the team should bring."
      ],
      "ans": 0,
      "tag": "合併變動訊息",
      "why": "因後門維修改走辦公室旁的門。Hana 明說時間、場地照舊，未改帶水要求。"
    },
    {
      "q": "Which message should Leo send to his friend?",
      "opts": [
        "Use the gate by the office and meet us at four.",
        "Come to the gym at half past three with some water.",
        "Meet the workers by the back door at four today.",
        "Use the library door at lunch and wait for the team."
      ],
      "ans": 0,
      "tag": "套用兩個條件",
      "why": "訊息須同時保留四點並採新入口。三點半是 Leo 讀訊時間，體育館不開；圖書館後門維修；午餐不是開練時間。"
    }
  ]
});
