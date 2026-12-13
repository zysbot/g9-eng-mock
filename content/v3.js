// 第三冊（八上）授與動詞、because/so、when/before/after、過去進行式、不定詞與動名詞、未來式、花費句型、問路
module.exports = {
  vol: 3,
  label: "第三冊（八上）",
  focus: "從屬連接詞、過去進行式、不定詞與動名詞、未來式、花費句型、問路",
  phrase: [
    { q: "It took me two hours ___ the report last night.", opts: ["to finish", "finishing", "finish", "finished"], ans: 0, tag: "It takes + to V", why: "花費時間句型是 It takes + 人 + 時間 + to + 原形動詞。這個句型只配不定詞，不能接動名詞。" },
    { q: "I spent three hundred dollars ___ this T-shirt.", opts: ["on", "for", "in", "to"], ans: 0, tag: "spend on", why: "spend + 錢 + on + 名詞，或 spend + 錢 + (in) V-ing。主詞必須是人。" },
    { q: "This bike ___ me five thousand dollars.", opts: ["cost", "spent", "paid", "took"], ans: 0, tag: "cost", why: "cost 的主詞是「物」，表示某物花某人多少錢。spend 和 pay 主詞要是人，take 用在時間。" },
    { q: "Excuse me. How do I ___ to the train station?", opts: ["get", "go", "arrive", "take"], ans: 0, tag: "問路", why: "問路固定說 How do I get to...? 或 How can I get to...?，動詞用 get。" },
    { q: "Go straight and ___ right at the second corner.", opts: ["turn", "take", "walk", "go"], ans: 0, tag: "指路", why: "「右轉」是 turn right。take 要跟 the first street 之類的名詞連用，不能直接接 right。" },
    { q: "The post office is ___ the bank and the bookstore.", opts: ["between", "among", "next", "across"], ans: 0, tag: "位置介系詞", why: "兩者之間用 between A and B。among 用在三者以上，next 要加 to，across 要加 from。" },
    { q: "My uncle decided ___ a small coffee shop next year.", opts: ["to open", "opening", "open", "opens"], ans: 0, tag: "decide to V", why: "decide 後面固定接不定詞 to + 原形動詞。enjoy、finish、practice 才接動名詞。" },
    { q: "She is good at drawing, and she enjoys ___ comics on weekends.", opts: ["reading", "to read", "read", "reads"], ans: 0, tag: "enjoy + V-ing", why: "enjoy 後面只能接動名詞 V-ing。注意 be good at 後面也是動名詞（drawing）。" },
    { q: "I was doing the dishes ___ the phone rang.", opts: ["when", "while", "before", "because"], ans: 0, tag: "when / while", why: "長動作（過去進行式）搭配突然發生的短動作，短動作那邊用 when。while 後面通常接進行式的長動作。" },
    { q: "Remember to turn ___ the lights before you leave.", opts: ["off", "on", "up", "into"], ans: 0, tag: "turn off", why: "turn off 是「關掉」電器。turn on 是打開，turn up 是調大聲，意思相反或不合。" },
    { q: "We are looking forward ___ our new classmate next week.", opts: ["to meeting", "to meet", "meeting", "for meeting"], ans: 0, tag: "look forward to", why: "look forward to 的 to 是介系詞，後面接動名詞 meeting，這是最常被寫錯的一題。" },
    { q: "He didn't study hard, ___ he failed the test.", opts: ["so", "because", "but", "or"], ans: 0, tag: "so / because", why: "前面是原因，後面是結果，用 so。如果要用 because，順序要反過來：He failed the test because he didn't study hard." },
    { q: "Please pay ___ to the teacher's instructions.", opts: ["attention", "mind", "eyes", "care"], ans: 0, tag: "pay attention to", why: "「注意」是 pay attention to。take care of 是照顧，never mind 是不要緊，都不是這個意思。" },
    { q: "They are going to ___ a picnic if it doesn't rain this Sunday.", opts: ["have", "has", "having", "had"], ans: 0, tag: "be going to", why: "be going to 後面一定接原形動詞 have。have a picnic 是「去野餐」的固定說法。" },
    { q: "We plan ___ a trip to Hualien this winter vacation.", opts: ["to take", "taking", "take", "took"], ans: 0, tag: "plan to V", why: "plan 後面固定接不定詞 to take，跟 decide、want、hope 是同一類動詞。" },
    { q: "She practices ___ the piano for an hour every day.", opts: ["playing", "to play", "play", "plays"], ans: 0, tag: "practice + V-ing", why: "practice 後面固定接動名詞 V-ing，跟 enjoy、finish 是同一類。" },
    { q: "The drugstore is ___ the right, right after the crosswalk.", opts: ["on", "at", "to", "in"], ans: 0, tag: "on the right / left", why: "「在右邊／左邊」固定用 on the right / on the left，介系詞用 on。" },
    { q: "I got ___ on my way to the museum, so I was late.", opts: ["lost", "losing", "lose", "loses"], ans: 0, tag: "get lost", why: "get lost 是「迷路」，lost 在這裡是過去分詞當形容詞，跟 get 一起用。" },
    { q: "My mother is worried ___ my grades this semester.", opts: ["about", "for", "with", "at"], ans: 0, tag: "be worried about", why: "be worried about 是「擔心…」，about 後面接擔心的對象。" },
    { q: "It's hard to make a ___ when you have too many choices.", opts: ["decision", "decide", "deciding", "decisive"], ans: 0, tag: "make a decision", why: "make a decision 是「做決定」的固定說法，decision 是名詞形式，跟動詞 decide 要分清楚。" }
  ],
  grammar: [
    { q: "My grandmother ___ me a red envelope every Chinese New Year.", opts: ["gives", "gives to", "give", "giving"], ans: 0, tag: "授與動詞", why: "give 可以接雙受詞：give + 人 + 物。若要先寫物，才需要 to：gives a red envelope to me。" },
    { q: "Dad was cooking ___ I came home yesterday.", opts: ["when", "while", "after", "so"], ans: 0, tag: "過去進行式 + when", why: "主句是過去進行式（長動作），插入的短動作用 when 引導。" },
    { q: "I will call you ___ I arrive at the airport.", opts: ["after", "while", "so", "because"], ans: 0, tag: "從屬連接詞", why: "先到機場、再打電話，所以用 after。注意 after 子句用現在式代替未來式。" },
    { q: "___ is good exercise, and it doesn't cost much.", opts: ["Walking", "Walk", "To walking", "Walked"], ans: 0, tag: "動名詞當主詞", why: "動詞當主詞要改成動名詞 Walking（或不定詞 To walk）。動名詞當主詞視為單數，所以動詞是 is。" },
    { q: "What ___ you do this weekend? — I'll stay home and rest.", opts: ["will", "do", "did", "are"], ans: 0, tag: "未來式", why: "this weekend 指未來，答句有 I'll，所以問句用 will。" },
    { q: "She was tired, ___ she went to bed early.", opts: ["so", "because", "and so that", "but"], ans: 0, tag: "so", why: "前因後果用 so。選 because 會變成「她累是因為她早睡」，邏輯顛倒。" },
    { q: "I finished ___ the book you lent me. It was great.", opts: ["reading", "to read", "read", "reads"], ans: 0, tag: "finish + V-ing", why: "finish 後面只接動名詞。常考的同類動詞還有 enjoy、practice、mind、keep。" },
    { q: "They ___ basketball when it started to rain.", opts: ["were playing", "played", "are playing", "play"], ans: 0, tag: "過去進行式", why: "when 引導的短動作是過去式 started，主句的長動作要用過去進行式 were playing。" },
    { q: "I was taking a shower ___ the earthquake happened.", opts: ["when", "while", "so", "because"], ans: 0, tag: "when", why: "長動作（過去進行式 was taking）被突然發生的短動作打斷，短動作那邊用 when。" },
    { q: "___ you finish your homework, you can watch TV.", opts: ["After", "So", "Because", "So that"], ans: 0, tag: "從屬連接詞 after", why: "先寫完功課才能看電視，表示先後順序用 after。" },
    { q: "My father gave a new bike ___ me for my birthday.", opts: ["to", "for", "at", "of"], ans: 0, tag: "授與動詞 + to", why: "先寫物、後寫人時，give 要加 to：give + 物 + to + 人。跟 give + 人 + 物 是同一個動詞的兩種寫法。" },
    { q: "Before you ___ the exam, read the instructions carefully.", opts: ["start", "started", "starts", "starting"], ans: 0, tag: "從屬連接詞 before", why: "before 子句用現在式代替未來式，主詞 you 的現在式動詞不加 s，用原形 start。" }
  ],
  cloze: [
    {
      title: "一場遲到的面試",
      passage: "Last Monday, Mr. Lee had an important meeting at nine. He got up at seven and __1__ the bus at seven thirty. The bus moved slowly __2__ there was a traffic jam. While he __3__ in the bus, he practiced his speech again and again. He finally arrived at ten past nine. His boss was waiting at the door. \"I'm sorry,\" Mr. Lee said. \"Next time I __4__ take the MRT.\"",
      items: [
        { opts: ["took", "take", "takes", "was taking"], ans: 0, tag: "過去式", why: "Last Monday 是過去，take 的過去式是 took。take the bus 是搭公車。" },
        { opts: ["because", "so", "but", "when"], ans: 0, tag: "because", why: "空格後是原因（有交通阻塞），前面是結果（車開得慢），所以用 because。用 so 的話前後要互換。" },
        { opts: ["was sitting", "sat", "sits", "is sitting"], ans: 0, tag: "過去進行式", why: "while 引導的長動作用過去進行式 was sitting，表示他在車上那段時間一直在做某事。" },
        { opts: ["will", "would", "am", "did"], ans: 0, tag: "未來式", why: "Next time 指未來，用 will take。這裡是他當下的決定，不是過去的習慣。" }
      ]
    },
    {
      title: "存錢買相機",
      passage: "Amy wants __1__ a camera. It costs eight thousand dollars, so she needs to save money. Every month, her parents give __2__ one thousand dollars. She also walks dogs for her neighbor on Sundays, and that __3__ her two hours each time. She has saved five thousand dollars so far. \"__4__ money is not easy,\" she says, \"but I will get the camera by summer.\"",
      items: [
        { opts: ["to buy", "buying", "buy", "bought"], ans: 0, tag: "want to V", why: "want 後面接不定詞 to buy。want 不接動名詞，這是必背的一組。" },
        { opts: ["her", "to her", "she", "hers"], ans: 0, tag: "授與動詞", why: "give + 人 + 物 的句型，人要用受格 her，而且因為物在後面，不加 to。" },
        { opts: ["takes", "spends", "costs", "pays"], ans: 0, tag: "花費時間", why: "主詞 that 指遛狗這件事，花掉她兩小時，用 takes。spend 的主詞必須是人。" },
        { opts: ["Saving", "Save", "To saving", "Saved"], ans: 0, tag: "動名詞當主詞", why: "句首當主詞要用動名詞 Saving，後面動詞 is 也符合單數。" }
      ]
    },
    {
      title: "問路",
      passage: "A: Excuse me. How can I __1__ to the city library?\nB: Go straight for two blocks and __2__ left at the traffic light. It's __3__ from the police station. You can't miss it.\nA: Thanks! Is it far? Should I take a bus?\nB: It only __4__ about ten minutes on foot. Walking is faster today because the traffic is bad.",
      items: [
        { opts: ["get", "go", "arrive", "reach"], ans: 0, tag: "問路句型", why: "How can I get to + 地點 是固定問法。go to 不能插在 can I ... to 的結構裡。" },
        { opts: ["turn", "take", "walk", "cross"], ans: 0, tag: "指路動詞", why: "turn left 是左轉。take 後面要接名詞（take the second street）。" },
        { opts: ["across", "between", "next", "in front"], ans: 0, tag: "位置片語", why: "across from 是「在…對面」。between 要接 A and B，next 要加 to，in front 要加 of。" },
        { opts: ["takes", "spends", "costs", "pays"], ans: 0, tag: "花費時間", why: "It takes + 時間 的句型。on foot 是「走路」，不用 by。" }
      ]
    },
    {
      title: "園遊會籌備",
      passage: "Our class is going to run a drink stand at the school fair next Friday. Everyone has a job. Last night, while Tina __1__ the price list, Ben cut lemons in the kitchen. Ben wanted __2__ ten bags of ice, but we only had five, so he went to the convenience store for more. It __3__ him fifteen minutes to walk there and back. Tina says we need to decide the prices __4__ Thursday, or we won't have time to print the list.",
      items: [
        { opts: ["was writing", "wrote", "writes", "is writing"], ans: 0, tag: "過去進行式", why: "while 引導長動作，用過去進行式 was writing，表示她那段時間一直在寫。" },
        { opts: ["to buy", "buying", "buy", "bought"], ans: 0, tag: "want to V", why: "want 後面固定接不定詞 to buy。" },
        { opts: ["took", "spent", "cost", "paid"], ans: 0, tag: "花費時間", why: "It took him... 是「花某人多少時間」的句型，主詞是 it，不是人，所以不能選 spent（spend 主詞要是人）。" },
        { opts: ["before", "after", "when", "because"], ans: 0, tag: "從屬連接詞 before", why: "要在星期四「之前」決定好價格，用 before。" }
      ]
    }
  ],
  reading: [
    {
      title: "打工度假的公告",
      passage: "Working Holiday in Australia — Information Meeting\n\nDate: Saturday, March 9\nTime: 2:00-4:00 p.m.\nPlace: Room 501, Youth Center\nCost: Free, but you must sign up online before March 5.\n\nWhat you will learn:\n- How to find a farm job and how much you can make\n- What to bring and how much money to save first\n- Stories from three young people who worked in Australia last year\n\nNote: Bring your own notebook. We will not print any papers. The meeting is in Chinese, but one speaker will talk in English for twenty minutes.",
      items: [
        { q: "What must you do before March 5?", opts: ["Sign up online.", "Pay the fee.", "Print the papers.", "Call Room 501."], ans: 0, tag: "找細節", why: "公告寫 you must sign up online before March 5。費用是免費的，紙本不印。" },
        { q: "How long is the meeting?", opts: ["Two hours.", "Twenty minutes.", "Four hours.", "One hour."], ans: 0, tag: "時間計算", why: "2:00 到 4:00 共兩小時。twenty minutes 是其中一位講者講英文的時間，不是全場長度。" },
        { q: "Which will NOT be talked about at the meeting?", opts: ["How to learn English quickly.", "How to find a farm job.", "What to bring to Australia.", "Other people's working holiday stories."], ans: 0, tag: "是非判讀", why: "三個 What you will learn 的項目裡沒有「快速學英文」。注意題目問的是沒有提到的那一個。" }
      ]
    },
    {
      title: "便利商店的一天",
      passage: "Kevin works at a convenience store near a high school. He starts at six in the morning. \"The first hour is the busiest,\" he says. \"Students come in and buy breakfast before class. Many of them are in a hurry, so I must move fast.\"\n\nAt about ten, the store becomes quiet. Kevin cleans the floor and puts new drinks in the fridge. In the afternoon, office workers come for coffee. \"Some of them come three times a day,\" Kevin laughs.\n\nKevin says the job is tiring, but he likes it. \"I meet many kinds of people. Last week, a little girl lost her money and started crying. I gave her a rice ball. She gave me a drawing the next day. I put it on the wall behind me.\"",
      items: [
        { q: "When is the store the busiest?", opts: ["Between six and seven in the morning.", "At ten in the morning.", "In the afternoon.", "Late at night."], ans: 0, tag: "找細節", why: "他六點開始上班，說 The first hour is the busiest，也就是六到七點。" },
        { q: "What does Kevin do when the store is quiet?", opts: ["He cleans and puts drinks in the fridge.", "He makes coffee for workers.", "He goes home to rest.", "He draws pictures."], ans: 0, tag: "找細節", why: "第二段寫他清地板、補飲料。畫畫是那個小女孩做的。" },
        { q: "Why did the girl give Kevin a drawing?", opts: ["To thank him for the rice ball.", "To ask him for money.", "Because she wanted a job.", "Because he asked her to."], ans: 0, tag: "推論", why: "她弄丟錢在哭，Kevin 給她飯糰，隔天她送畫，合理推論是道謝。文章沒直接寫原因，要從前後事件推。" }
      ]
    },
    {
      title: "暑假計畫比較",
      passage: "Three students talked about their summer plans.\n\nMei: I'm going to visit my aunt in Tokyo for ten days. The air ticket cost me fifteen thousand dollars, so I will not spend much money on shopping there.\n\nSam: I'm not going anywhere. I will take a cooking class every Tuesday and Thursday morning. It takes me only twenty minutes to get there by bike. The class is free because my mother's friend is the teacher.\n\nJill: My family is going to drive to Taitung. We will stay there for a week. My father says driving takes eight hours, but it is cheaper than flying for five people.",
      items: [
        { q: "Who will spend the most money on the trip?", opts: ["Mei.", "Sam.", "Jill.", "They will spend the same."], ans: 0, tag: "比較資訊", why: "Mei 的機票花了一萬五；Sam 沒出門而且課程免費；Jill 一家開車，說比搭飛機便宜。所以 Mei 花最多。" },
        { q: "How does Sam go to the cooking class?", opts: ["By bike.", "By bus.", "By car.", "On foot."], ans: 0, tag: "找細節", why: "It takes me only twenty minutes to get there by bike。注意是 by bike，不是走路。" },
        { q: "Why will Jill's family drive instead of fly?", opts: ["Driving is cheaper for five people.", "Driving is faster.", "There is no airport in Taitung.", "Her father likes driving."], ans: 0, tag: "理解原因", why: "文章寫 it is cheaper than flying for five people。八小時說明開車比較慢，所以不是因為快。" }
      ]
    },
    {
      title: "一份遲到的禮物",
      passage: "Last Saturday was my best friend Lulu's birthday, but I didn't have her present ready. I spent two hours looking for a bookstore that sold her favorite comic. A man on the street told me, \"Go straight and turn left at the bank. The bookstore is across from a flower shop.\" I found it after twenty minutes. While I was choosing a comic, the clerk said, \"If you take this edition, it comes with a small poster.\" I bought it and ran straight to Lulu's house. When I arrived, she and her family were just finishing dinner. She didn't mind that I was late. \"The best part is that you came,\" she said. I gave her the comic, and we talked about it for an hour.",
      items: [
        { q: "How did the writer find the bookstore?", opts: ["A man on the street gave directions.", "Lulu told the writer where it was.", "The writer had been there before.", "The clerk called the writer."], ans: 0, tag: "找細節", why: "文章寫 A man on the street told me，接著給了轉彎的方向指示。" },
        { q: "What did the writer get for buying that edition of the comic?", opts: ["A small poster.", "A discount.", "A free drink.", "A gift card."], ans: 0, tag: "找細節", why: "店員說 it comes with a small poster。" },
        { q: "How did Lulu feel about the writer being late?", opts: ["She didn't mind.", "She was very angry.", "She didn't notice.", "She left before the writer arrived."], ans: 0, tag: "情緒判讀", why: "文章直接寫 She didn't mind that I was late，還說最重要的是朋友來了。" }
      ]
    }
  ]
};

module.exports.phrase.push(...[
  {
    "opts": [
      "into",
      "up",
      "off",
      "along"
    ],
    "ans": 2,
    "tag": "get off",
    "why": "接著走路回家，可見在市政府站下車。公車下車用 get off。",
    "q": "We got ___ the bus at City Hall and walked home from there."
  },
  {
    "opts": [
      "on",
      "at",
      "in",
      "to"
    ],
    "ans": 3,
    "tag": "get to",
    "why": "到車站說 get to the station。arrive 才會搭配 at the station。",
    "q": "It took us ten minutes to get ___ the station from school."
  }
]);

module.exports.cloze.push(...[
  {
    "title": "消失的聲音",
    "passage": "We decided __1__ a short video about our street. While I __2__ the camera, my sister talked to a fruit seller. At home, we could see his mouth moving, __3__ we could hear only buses. We went back the next day. This time we asked him to come inside the shop __4__ the street was too noisy.",
    "items": [
      {
        "opts": [
          "making",
          "to make",
          "made",
          "make"
        ],
        "ans": 1,
        "tag": "decide to",
        "why": "決定要做某件事，用 decide to 加原形動詞。拍影片用 make a video。"
      },
      {
        "opts": [
          "will hold",
          "am holding",
          "hold",
          "was holding"
        ],
        "ans": 3,
        "tag": "過去進行式",
        "why": "妹妹訪問時，我一直拿著攝影機。過去持續進行的動作用 was holding。"
      },
      {
        "opts": [
          "or",
          "but",
          "so",
          "if"
        ],
        "ans": 1,
        "tag": "轉折",
        "why": "看見嘴巴在動，照理說會聽見人聲，結果只有車聲。這個落差用 but。"
      },
      {
        "opts": [
          "because",
          "until",
          "so",
          "although"
        ],
        "ans": 0,
        "tag": "原因",
        "why": "街上太吵是請他進店裡的原因。若用 so，要先講街上太吵，再講怎麼做。"
      }
    ]
  }
]);

module.exports.reading.push(...[
  {
    "title": "校刊小記者",
    "passage": "Two ways to get to the museum from school\nBus 6 leaves at 8:20 and 8:50. The ride takes 25 minutes. The stop is right at the museum door.\nBus 9 leaves at 8:30 and 8:45. The ride takes 15 minutes. From the stop, walk for 10 minutes to the museum.\n\n8:25 Amy: I'm at school now. Can I get there before nine?\nJay: Yes. I'll meet you at the bus stop near the museum and walk there with you.",
    "items": [
      {
        "opts": [
          "Bus 9 at 8:30.",
          "Bus 6 at 8:50.",
          "Bus 6 at 8:20.",
          "Bus 9 at 8:45."
        ],
        "ans": 0,
        "tag": "時間限制",
        "why": "8:20 的車已經走了。8:30 搭九號，車程加步行共 25 分鐘，8:55 到。",
        "q": "Which bus can Amy take to get there before nine?"
      },
      {
        "opts": [
          "8:30.",
          "8:55.",
          "8:45.",
          "9:00."
        ],
        "ans": 2,
        "tag": "區分終點",
        "why": "Jay 在站牌等，從 8:30 只加車程 15 分鐘。再走十分鐘才到博物館。",
        "q": "What time should Jay be at the stop for the 8:30 bus?"
      },
      {
        "opts": [
          "Bus 9 stops at the door.",
          "Bus 6 takes ten minutes less in all.",
          "Both take 25 minutes after the bus leaves.",
          "Both end with a ten-minute walk."
        ],
        "ans": 2,
        "tag": "比較行程",
        "why": "六號坐 25 分鐘，九號坐 15 分鐘再走 10 分鐘。比全程要把走路也算進去。",
        "q": "What is true about the two trips from school to the museum door?"
      }
    ]
  }
]);

module.exports.phrase.push({"q": "My bike broke down, so I had to go to school ___ bus.", "opts": ["by", "on", "with", "at"], "ans": 0, "tag": "by bus", "why": "bus 前面沒有 a 或 the，說搭公車用 by bus。若說在那班車上，才是 on the bus。"});
module.exports.phrase.push({"q": "Dad paid $200 ___ these two tickets.", "opts": ["for", "on", "at", "with"], "ans": 0, "tag": "pay for", "why": "錢是付出去的金額，for 後面接買到的東西。比較 spend $200 on tickets。"});
module.exports.grammar.push({"q": "I finished ___ the dishes before the movie started.", "opts": ["washing", "wash", "to wash", "washed"], "ans": 0, "tag": "finish + V-ing", "why": "finish 後面接做完的事，用 washing。別受後面的過去式 started 影響。"});
module.exports.grammar.push({"q": "While we ___ for the bus yesterday, it began to rain.", "opts": ["were waiting", "are waiting", "wait", "will wait"], "ans": 0, "tag": "過去進行式", "why": "昨天雨開始下的那一刻，我們正在等車。we 要配 were waiting。"});
module.exports.cloze.push({
 title:"最後一張照片",
 passage:"Last Saturday we went to the beach. Dad wanted __1__ a family picture. He put his phone on a rock and ran back to us. Just then a dog picked up the phone and ran away. We all ran __2__ the dog. A minute later, it stopped by a little boy. The boy gave the phone back to us. We didn't get a picture of our family, __3__ we got a great video. In it, all six of us were __4__ straight at the camera!",
 items:[
 {opts:["to take","taking","took","take"],ans:0,tag:"want to",why:"想做某件事用 want to 加原形。拍照是 take a picture。"},
 {opts:["after","through","between","inside"],ans:0,tag:"run after",why:"狗把手機叼走，大家追在後面。run after 就是追著跑。"},
 {opts:["but","because","if","before"],ans:0,tag:"轉折",why:"沒拍到全家福，卻意外錄到精彩畫面。兩個結果形成反差。"},
 {opts:["running","ran","runs","run"],ans:0,tag:"畫面中的動作",why:"把影片停格，畫面裡有六個人正朝鏡頭跑來。were 加 running 表示當時正在跑。"}
 ]});
