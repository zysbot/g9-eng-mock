// 第三冊（八上）授與動詞、because/so、when/before/after、過去進行式、不定詞與動名詞、未來式、花費句型、問路
module.exports = {
  vol: 3,
  label: "第三冊（八上）",
  focus: "從屬連接詞、過去進行式、不定詞與動名詞、未來式、花費句型、問路",
  phrase: [
    { practiceKind: "grammar", q: "It took me two hours ___ the report last night.", opts: ["to finish", "finishing", "finish", "finished"], ans: 0, tag: "It takes + to V", why: "花費時間句型是 It takes + 人 + 時間 + to + 原形動詞。這個句型只配不定詞，不能接動名詞。" },
    { q: "I spent three hundred dollars ___ this T-shirt.", opts: ["on", "for", "in", "to"], ans: 0, tag: "spend on", why: "spend + 錢 + on + 名詞，或 spend + 錢 + (in) V-ing。主詞必須是人。" },
    { q: "This bike ___ me five thousand dollars.", opts: ["cost", "spent", "paid", "took"], ans: 0, tag: "cost", why: "cost 的主詞是「物」，表示某物花某人多少錢。spend 和 pay 主詞要是人，take 用在時間。因此 spent、paid 不能以 This bike 當主詞，took 也不能接金額。" },
    { q: "First I went to the station. Then I took a train ___ Hualien.", opts: ["to","at","on","by"], ans: 0, tag: "交通目的地", why: "句子說明火車的目的地。to Hualien 是「前往花蓮」。at Hualien 只說在哪裡搭車，表達不出要去哪裡；on 不用在城市名前；by 表示「在旁邊」或交通方式。" },
    { practiceKind: "grammar", q: "We took the bus, but Dad decided ___ home on foot.", opts: ["to go","going","goes","went"], ans: 0, tag: "decide to", why: "decide 表示做了選擇。後面要用 to 加原形，選 to go。" },
    { q: "The post office is ___ the bank and the bookstore.", opts: ["between", "among", "next", "across"], ans: 0, tag: "位置介系詞", why: "between A and B 表示位於這兩個店家之間。next 要加 to，across 要加 from。" },
    { practiceKind: "grammar", q: "My uncle decided ___ a small coffee shop next year.", opts: ["to open", "opening", "open", "opens"], ans: 0, tag: "decide to V", why: "decide 後面固定接不定詞 to + 原形動詞。enjoy、finish、practice 才接動名詞。" },
    { practiceKind: "grammar", q: "She is good at drawing, and she enjoys ___ comics on weekends.", opts: ["reading", "to read", "read", "reads"], ans: 0, tag: "enjoy + V-ing", why: "enjoy 後面只能接動名詞 V-ing。注意 be good at 後面也是動名詞（drawing）。" },
    { practiceKind: "grammar", q: "I was only halfway through washing the dishes. ___ I was washing a plate, the phone rang.", opts: ["While","Unless","So","Although"], ans: 0, tag: "while 表同步", why: "halfway through 表示盤子還沒洗完。電話響時我正在洗盤子，While 接上同時進行的背景。Unless 表條件，不能表達這個時間關係。" },
    { q: "The last student is leaving the classroom. Please ___ the lights to save power.", opts: ["turn off","turn on","look at","wait for"], ans: 0, tag: "turn off", why: "最後一位學生要離開，目的是省電，所以要關燈。turn on 會把燈打開，和目的相反。" },
    { q: "We are looking forward ___ our new classmate next week.", opts: ["to meeting", "to meet", "meeting", "for meeting"], ans: 0, tag: "look forward to", why: "look forward to 的 to 是介系詞，後面接動名詞 meeting，這是最常被寫錯的一題。" },
    { practiceKind: "grammar", q: "He didn't study hard, ___ he failed the test.", opts: ["so", "because", "but", "or"], ans: 0, tag: "so / because", why: "前面是原因，後面是結果，用 so。如果要用 because，順序要反過來：He failed the test because he didn't study hard." },
    { q: "Please pay ___ to the teacher's instructions.", opts: ["attention", "mind", "eyes", "care"], ans: 0, tag: "pay attention to", why: "「注意」是 pay attention to。take care of 是照顧，never mind 是不要緊，都不是這個意思。" },
    { practiceKind: "grammar", q: "They are going to ___ a picnic this Sunday.", opts: ["have", "has", "having", "had"], ans: 0, tag: "be going to", why: "be going to 後面一定接原形動詞 have。have a picnic 是「去野餐」的固定說法。" },
    { practiceKind: "grammar", q: "We plan ___ a trip to Hualien this winter vacation.", opts: ["to take", "taking", "take", "took"], ans: 0, tag: "plan to V", why: "plan 後面固定接不定詞 to take，跟 decide、want、hope 是同一類動詞。" },
    { practiceKind: "grammar", q: "She practices ___ the piano for an hour every day.", opts: ["playing", "to play", "play", "plays"], ans: 0, tag: "practice + V-ing", why: "practice 後面固定接動名詞 V-ing，跟 enjoy、finish 是同一類。to play、play、plays 都不能接在 practice 後面當受詞。" },
    { q: "I’m going to wait for you ___ the library door.", opts: ["at","of","into","by of"], ans: 0, tag: "地點介系詞", why: "at 可以指出等候的確切地點。這裡說的是圖書館門口。of 不能單獨表示地點，into 表示進入的動作，by of 不是正確的英文。" },
    { q: "I got ___ on my way to the museum, so I was late.", opts: ["lost", "losing", "lose", "loses"], ans: 0, tag: "get lost", why: "get lost 是「迷路」，lost 在這裡是過去分詞當形容詞，跟 get 一起用。" },
    { q: "My mother is worried ___ my grades this semester.", opts: ["about", "for", "with", "at"], ans: 0, tag: "be worried about", why: "be worried about 是「擔心…」，about 後面接擔心的對象。with、at 不和 worried 搭配；worried for 多用在替某人擔心，接成績不自然。" },
    { q: "It's hard to make a ___ when you have too many choices.", opts: ["decision", "decide", "deciding", "decisive"], ans: 0, tag: "make a decision", why: "make a decision 是「做決定」的固定說法，decision 是名詞形式，跟動詞 decide 要分清楚。" }
  ],
  grammar: [
    { q: "My grandmother ___ me a red envelope every Chinese New Year.", opts: ["gives", "gives to", "give", "giving"], ans: 0, tag: "授與動詞", why: "give 可以接雙受詞：give + 人 + 物。若要先寫物，才需要 to：gives a red envelope to me。" },
    { q: "Dad was cooking ___ I came home yesterday.", opts: ["when","by","during","so"], ans: 0, tag: "過去進行式 + when", why: "主句是過去進行式（長動作），插入的短動作用 when 引導。by、during 是介系詞，後面不能接 I came home 這種子句；so 表結果，句意說不通。" },
    { q: "I will call you ___ I arrive at the airport.", opts: ["after", "while", "so", "because"], ans: 0, tag: "從屬連接詞", why: "先到機場、再打電話，所以用 after。注意 after 子句用現在式代替未來式。" },
    { q: "___ is good exercise, and it doesn't cost much.", opts: ["Walking", "Walk", "To walking", "Walked"], ans: 0, tag: "動名詞當主詞", why: "動詞當主詞要改成動名詞 Walking（或不定詞 To walk）。動名詞當主詞視為單數，所以動詞是 is。" },
    { q: "What ___ you do this weekend? — I'll stay home and rest.", opts: ["will", "do", "did", "are"], ans: 0, tag: "未來式", why: "this weekend 指未來，答句有 I'll，所以問句用 will。" },
    { q: "Nora went to bed early ___ she had to catch a six o’clock train the next morning.", opts: ["because","but","or","so"], ans: 0, tag: "because 表原因", why: "空格後是她早睡的理由：隔天清晨要搭六點的車。because 引出原因；so 接的是前面那件事造成的結果。" },
    { q: "I finished ___ the book you lent me. It was great.", opts: ["reading", "to read", "read", "reads"], ans: 0, tag: "finish + V-ing", why: "finish 後面只接動名詞。常考的同類動詞還有 enjoy、practice、mind、keep。" },
    { q: "They ___ basketball when it started to rain.", opts: ["were playing","playing","are playing","play"], ans: 0, tag: "過去進行式", why: "開始下雨是時間點，打球是當時已在進行的活動。主詞 They 用 were，接 playing。are playing 則把時間搬到現在。" },
    { q: "I was taking a shower ___ the earthquake happened.", opts: ["when","during","so","because"], ans: 0, tag: "when", why: "長動作（過去進行式 was taking）被突然發生的短動作打斷，短動作那邊用 when。during 是介系詞，不能接子句；so 表結果、because 表原因，都不合「洗澡時地震發生」的時間關係。" },
    { q: "I always finish my homework first. ___ I finish it, I watch TV.", opts: ["After","Before","While","Although"], ans: 0, tag: "時間順序", why: "first 告訴你先寫功課。after 子句把寫完功課放在看電視之前。Before 會變成先看電視，和 first 矛盾；While 表同時進行，Although 表讓步，都不合這個先後順序。" },
    { q: "My father gave a new bike ___ me for my birthday.", opts: ["to", "for", "at", "of"], ans: 0, tag: "授與動詞 + to", why: "先寫物、後寫人時，give 要加 to：give + 物 + to + 人。跟 give + 人 + 物 是同一個動詞的兩種寫法。for 用在 buy、make 這類動詞；at、of 都不能帶出接受禮物的人。" },
    { q: "Before you ___ the exam, read the instructions carefully.", opts: ["start", "started", "starts", "starting"], ans: 0, tag: "從屬連接詞 before", why: "before 子句用現在式代替未來式，主詞 you 的現在式動詞不加 s，用原形 start。" },
    { q: "A: Did you finish your homework? B: Not yet. I ___ it after dinner.", opts: ["will do", "did", "do", "was doing"], ans: 0, tag: "時態判斷", why: "Not yet 表示還沒做，而且是晚餐後才要做，指向未來，用 will do。did 和 was doing 都是過去。" },
    { q: "When Mom came home, I ___ the dishes, so I did not hear her.", opts: ["was washing", "washed", "wash", "have washed"], ans: 0, tag: "時態判斷", why: "媽媽回家是一瞬間的短動作，洗碗是當時正在持續的長動作，用過去進行式 was washing，才解釋得了為什麼沒聽到。" },
    { q: "___ you leave, please turn off the lights and lock the door.", opts: ["Before", "After", "Because", "So"], ans: 0, tag: "副詞子句 before", why: "關燈鎖門是離開之前要做的事，用 Before。選 After 會變成人走了以後才關燈，不合理。" },
    { q: "I borrowed a book and a magazine. I read ___ on the bus.", opts: ["them", "it", "they", "that"], ans: 0, tag: "代名詞指涉", why: "一本書加一本雜誌共兩樣，當 read 的受詞要用受格複數 them。they 是主格，it 和 that 是單數。" },
  ],
  cloze: [
    {
      title: "一場遲到的面試",
      passage: "Last Monday, Mr. Lee had an important meeting at nine. He got up at seven and __1__ the bus at seven thirty. The bus moved slowly __2__ there was a traffic jam. While he __3__ on the bus, he practiced his speech again and again. He finally arrived at ten past nine. His boss was waiting at the door. \"I'm sorry,\" Mr. Lee said. \"Next time I __4__ take the MRT.\"",
      gloss: "traffic jam 塞車；speech 演說",
      items: [
        { opts: ["took", "take", "takes", "was taking"], ans: 0, tag: "過去式", why: "Last Monday 是過去，take 的過去式是 took。take the bus 是搭公車。" },
        { opts: ["because","so","but","during"], ans: 0, tag: "because", why: "空格後是原因（有交通阻塞），前面是結果（車開得慢），所以用 because。用 so 的話前後要互換。" },
        { opts: ["was sitting","sitting","sits","is sitting"], ans: 0, tag: "過去進行式", why: "while 引導的長動作用過去進行式 was sitting，表示他在車上那段時間一直在做某事。" },
        { opts: ["will", "would", "am", "did"], ans: 0, tag: "未來式", why: "Next time 指未來，用 will take。這裡是他當下的決定，不是過去的習慣。" }
      ]
    },
    {
      title: "存錢買相機",
      passage: "Amy wants __1__ a camera. It costs eight thousand dollars, so she needs to save money. Every month, her parents give __2__ one thousand dollars. She also walks dogs for her neighbor on Sundays, and that __3__ her two hours each time. She has five thousand dollars in her bag now. \"__4__ money is not easy,\" she says, \"but I will get the camera by summer.\"",
      items: [
        { opts: ["to buy", "buying", "buy", "bought"], ans: 0, tag: "want to V", why: "want 後面接不定詞 to buy。want 不接動名詞，這是必背的一組。" },
        { opts: ["her", "to her", "she", "hers"], ans: 0, tag: "授與動詞", why: "give + 人 + 物 的句型，人要用受格 her，而且因為物在後面，不加 to。" },
        { opts: ["takes","spends","uses","pays"], ans: 0, tag: "花費時間", why: "主詞 that 指遛狗這件事，花掉她兩小時，用 takes。spend 的主詞必須是人。" },
        { opts: ["Saving", "Save", "To saving", "Saved"], ans: 0, tag: "動名詞當主詞", why: "句首當主詞要用動名詞 Saving，後面動詞 is 也符合單數。" }
      ]
    },
    {
      title: "野餐的四個杯子",
      passage: "Kaya and her dad are getting ready for a picnic. Kaya puts four cups on the kitchen table. “We need only two,” says Dad. “It’s just you and me today.” Kaya __1__. When Dad comes back, there are still four cups on the table. Two are full of water. The other two are empty.\n\n“Why four?” Dad asks. “Two are for us,” Kaya says. “The other two are for the dogs. They __2__ a drink after the long walk.” Dad smiles. He pours water __3__ a bottle for the dogs. “Good idea,” he says. “__4__.”",
      items: [
        { opts: ["leaves all four cups there","puts two cups away","goes out with the dogs","fills every cup with water"], ans: 0, tag: "用後文排除", why: "爸爸回來時桌上 still four cups，表示 Kaya 沒把杯子收掉。下一句只說兩杯裝了水，排除 fills every cup；爸爸回來時 Kaya 就在旁邊回答問題，也排除她帶狗出門。" },
        { opts: ["will need","were needing","needs","needed yesterday"], ans: 0, tag: "未來式", why: "野餐還沒出發，散步後才會口渴。用 will need 表示預期的需要。" },
        { opts: ["into","off","beside","under"], ans: 0, tag: "方向介系詞", why: "Dad 把水倒進瓶子裡，into 帶出由外到內的方向。off 表示離開表面，beside 是「在旁邊」，under 是「在下面」，都不能表示把水倒進瓶裡。" },
        { opts: ["I’ll carry the bottle for the dogs","I’ll leave all the water on the table","We chose two cups because the dogs are staying home","The bottle is empty, so let’s buy a drink for ourselves"], ans: 0, tag: "對話意圖", why: "爸爸已把水倒進專給狗的瓶子，又說 Good idea，支持他願意帶水。最後沒有提到把狗留在家或去買飲料。I’ll leave all the water on the table 也和他把水裝瓶給狗的做法相反。" }
      ]
    },
    {
      title: "園遊會籌備",
      passage: "Our class is going to run a drink stand at the school fair next Friday. Everyone has a job. Last night, while Tina __1__ the price list, Ben cut lemons in the kitchen. Ben wanted __2__ five more lemons, so he went to the convenience store for more. It __3__ him fifteen minutes to walk there and back. Tina says we need to decide the prices __4__ Thursday, or we won't have time to print the list.",
      gloss: "school fair 園遊會；stand 攤位",
      items: [
        { opts: ["was writing","writing","writes","is writing"], ans: 0, tag: "過去進行式", why: "while 引導長動作，用過去進行式 was writing，表示她那段時間一直在寫。" },
        { opts: ["to buy", "buying", "buy", "bought"], ans: 0, tag: "want to V", why: "want 後面固定接不定詞 to buy。" },
        { opts: ["took", "spent", "cost", "paid"], ans: 0, tag: "花費時間", why: "It took him... 是「花某人多少時間」的句型，主詞是 it，不是人，所以不能選 spent（spend 主詞要是人）。" },
        { opts: ["before", "after", "when", "because"], ans: 0, tag: "從屬連接詞 before", why: "要在星期四「之前」決定好價格，用 before。after 會來不及印價目表；when、because 是連接詞，後面不能只接 Thursday。" }
      ]
    }
  ],
  reading: [
    {
      title: "打工度假的公告",
      passage: "Working Holiday in Australia — Information Meeting\n\nDate: Saturday, March 9\nTime: 2:00-4:00 p.m.\nPlace: Room 501, Youth Center\nCost: Free, but you must sign up online before March 5.\n\nWhat you will learn:\n- How to find a farm job and how much you can make\n- What to bring and how much money to save first\n- Three young people’s stories about their farm jobs last year\n\nNote: Bring your own notebook. We will not print any papers. The meeting is in Chinese, but one speaker will talk in English for twenty minutes.",
      gloss: "working holiday 打工度假；sign up 報名",
      items: [
        { q: "What must you do before March 5?", opts: ["Sign up online.", "Pay the fee.", "Print the papers.", "Call Room 501."], ans: 0, tag: "找細節", why: "公告寫 you must sign up online before March 5。費用是免費的，紙本不印。" },
        { q: "How long is the meeting?", opts: ["Two hours.", "Twenty minutes.", "Four hours.", "One hour."], ans: 0, tag: "時間計算", why: "2:00 到 4:00 共兩小時。twenty minutes 是其中一位講者講英文的時間，不是全場長度。" },
        { q: "Which will NOT be talked about at the meeting?", opts: ["How to learn English quickly.", "How to find a farm job.", "What to bring to Australia.", "Other people's working holiday stories."], ans: 0, tag: "是非判讀", why: "三個 What you will learn 的項目裡沒有「快速學英文」。注意題目問的是沒有提到的那一個。" }
      ]
    },
    {
      title: "便利商店的一天",
      passage: "Kevin works at a convenience store near a high school. He starts at six in the morning. \"I am very busy in the first hour,\" he says. \"Students come in and buy breakfast before class. Many of them are in a hurry, so I must move fast.\"\n\nAt about ten, the store becomes quiet. Kevin cleans the floor and puts new drinks in the fridge. In the afternoon, office workers come for coffee. \"Some of them come three times a day,\" Kevin laughs.\n\nKevin says he gets tired at work, but he likes it. \"I meet many kinds of people. Last week, a little girl lost her money and started crying. I gave her a rice ball. She gave me a drawing the next day. I put it on the wall behind me.\"",
      gloss: "convenience store 便利商店；rice ball 飯糰",
      items: [
        { q: "In which hour does Kevin need to move fast to help students?", opts: ["From six to seven in the morning.","From five to six in the morning.","From nine to ten in the morning.","From one to two in the afternoon."], ans: 0, tag: "整合時間與人物", why: "他六點開始工作，說第一個小時忙著幫趕上課的學生。五點他還沒上班；文中沒提九點到十點要趕，下午來的是買咖啡的上班族，也不是趕上課的學生。" },
        { q: "What does Kevin do when the store is quiet?", opts: ["He cleans and puts drinks in the fridge.","He makes coffee for workers.","He sells breakfast to students before their class.","He draws pictures."], ans: 0, tag: "找細節", why: "第二段寫他清地板、補飲料。賣早餐是開店第一小時的事，畫畫是那個小女孩做的。上班族下午才來買咖啡，文中也沒說他煮咖啡，所以 He makes coffee for workers 也不對。" },
        { q: "Why did the girl give Kevin a drawing?", opts: ["To thank him for the rice ball.","To ask him for money.","Because she wanted to work at his store.","Because he asked her to."], ans: 0, tag: "推論", why: "她弄丟錢在哭，Kevin 給她飯糰，隔天她送畫，合理推論是道謝。文章沒直接寫原因，要從前後事件推。文中沒有她要錢、想來店裡工作或 Kevin 叫她畫畫的內容。" }
      ]
    },
    {
      title: "暑假計畫比較",
      passage: "Three students talked about their summer plans.\n\nMei: I'm going to visit my aunt in Tokyo for ten days. The air ticket cost me fifteen thousand dollars, so I will not spend much money on shopping there.\n\nSam: I'm not going anywhere. I will take a cooking class every Tuesday and Thursday morning. It takes me only twenty minutes to get there by bike. The class is free because my mother's friend is the teacher.\n\nJill: My family is going to drive to Taitung. We will stay there for a week. My father says driving takes eight hours, but it is cheaper than flying for five people.",
      items: [
        { q: "Who says the cost of getting there will change what they do during the trip?", opts: ["Mei.","Sam.","Jill.","Sam and Jill."], ans: 0, tag: "辨識理由與結果", why: "Mei 花了一萬五買機票，因此到東京後少購物。Jill 比的是開車和搭飛機的費用；文中沒有說她會因此更改到台東後的活動。" },
        { q: "How does Sam go to the cooking class?", opts: ["By bike.", "By bus.", "By car.", "On foot."], ans: 0, tag: "找細節", why: "It takes me only twenty minutes to get there by bike。注意是 by bike，不是走路。" },
        { q: "Why will Jill's family drive instead of fly?", opts: ["Driving is cheaper for five people.","Driving is faster than flying to Taitung.","There is no airport in Taitung.","Her father likes driving."], ans: 0, tag: "理解原因", why: "文章寫 it is cheaper than flying for five people。八小時說明開車比較慢，所以不是因為快。" }
      ]
    },
    {
      title: "一份遲到的禮物",
      passage: "Last Saturday was my best friend Lulu's birthday, but I didn't have her present ready. I spent two hours looking for her favorite comic. A man on the street told me, \"Go straight and turn left at the bank. The bookstore is across from a flower shop.\" I found it after twenty minutes. While I was choosing a comic, the clerk said, \"This book comes with a small poster.\" I bought it and ran straight to Lulu's house. When I arrived, she and her family were just finishing dinner. She was happy to see me. \"The best part is that you came,\" she said. I gave her the comic, and we talked about it for an hour.",
      items: [
        { q: "How did the writer find the bookstore?", opts: ["A man on the street gave directions.", "Lulu told the writer where it was.", "The writer had been there before.", "The clerk called the writer."], ans: 0, tag: "找細節", why: "文章寫 A man on the street told me，接著給了轉彎的方向指示。" },
        { q: "What did the writer get for buying that edition of the comic?", opts: ["A small poster.","A discount.","A flower from the flower shop.","A gift card."], ans: 0, tag: "找細節", why: "店員說 it comes with a small poster。花店只是用來找書店的地標。" },
        { q: "How did Lulu feel about the writer being late?", opts: ["She didn't mind.", "She was very angry.", "She didn't notice.", "She left before the writer arrived."], ans: 0, tag: "情緒判讀", why: "她很高興看見朋友，並說最重要的是朋友來了。這兩點都支持她並不介意遲到。" }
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
    "why": "接著走路回家，可見在市政府站下車。公車下車用 get off。get into 是上車，get up 是起床或站起來，get along 是相處融洽，都不合「下車後走回家」。",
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
    "passage": "We decided __1__ a short video about our street. While I __2__ the camera, my sister talked to a fruit seller. At home, his mouth was moving on the screen, __3__ we could hear only buses. We went back the next day. This time we asked him to come inside the shop __4__ the street was too noisy.",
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
        "why": "畫面看得到人在說話，錄音卻只有車聲。這個落差用 but。"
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
        "why": "8:25 才到校，先排除 8:20 的公車。九號車 8:30 出發，坐 15 分鐘再走 10 分鐘，8:55 到。其餘可搭的班次都過九點。",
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
        "opts": ["It is 25 minutes for both routes.","Bus 6 is ten minutes faster to the door.","Bus 9 is ten minutes faster to the door.","The walk from Bus 9 takes 25 minutes."],
        "ans": 0,
        "tag": "比較行程",
        "why": "六號直接到門口要 25 分鐘。九號搭車 15 分鐘再走 10 分鐘，也是 25 分鐘。只比較搭車時間才會覺得九號快 10 分鐘。",
        "q": "What is true about the time from departure to arrival at the museum door?"
      }
    ]
  }
]);

module.exports.phrase.push({"q": "My bike broke down, so I had to go to school ___ bus.", "opts": ["by", "on", "with", "at"], "ans": 0, "tag": "by bus", "why": "bus 前面沒有 a 或 the，說搭公車用 by bus。若說在那班車上，才是 on the bus。"});
module.exports.phrase.push({"q": "Dad paid $200 ___ these two tickets.", "opts": ["for", "on", "at", "with"], "ans": 0, "tag": "pay for", "why": "錢是付出去的金額，for 後面接買到的東西。比較 spend $200 on tickets。"});
module.exports.grammar.push({"q": "I finished ___ the dishes before the movie started.", "opts": ["washing", "wash", "to wash", "washed"], "ans": 0, "tag": "finish + V-ing", "why": "finish 後面接做完的事，用 washing。別受後面的過去式 started 影響。"});
module.exports.grammar.push({"q": "While we ___ for the bus yesterday, it began to rain.", "opts": ["were waiting", "are waiting", "wait", "will wait"], "ans": 0, "tag": "過去進行式", "why": "yesterday 指過去，下雨是等車途中發生的事。While we were waiting 表示當時正在等車。are waiting 指現在，will wait 指將來，兩者都對不上昨天。"});
module.exports.cloze.push({
 title:"最後一張照片",
 passage:"Last Saturday we went to the beach. Dad wanted __1__ a family picture. He put his phone on a rock and ran back to us. The camera was on. Just then a dog picked up the phone and ran away. We all ran __2__ the dog. A minute later, it stopped by a little boy. The boy gave the phone back to us. We didn't get a picture of our family, __3__ we got a great video. In it, all six of us were __4__ straight at the camera!",
 items:[
 {opts:["to take","taking","took","take"],ans:0,tag:"want to",why:"想做某件事用 want to 加原形。拍照是 take a picture。"},
 {opts:["after","through","between","inside"],ans:0,tag:"run after",why:"狗把手機叼走，大家追在後面。run after 就是追著跑。run through 是「穿過」，between 要有兩個對象，inside 是「在…裡面」，都不能表示追狗。"},
 {opts:["but","because","if","before"],ans:0,tag:"轉折",why:"沒拍到全家福，卻意外錄到精彩畫面。兩個結果形成反差。"},
 {opts:["running","ran","runs","run"],ans:0,tag:"過去進行式",why:"影片裡的六個人當時正在跑。were 後面用 running，組成過去進行式。"}
 ]});

module.exports.cloze.push({
  "title": "錄錯班級了",
  "passage": "Our class decided __1__ short messages for the school radio show. I made a message about our book sale. While I __2__ it on my phone, my friend Eva came in and said, “Class 803 is giving a show at noon tomorrow!” I did not stop the phone. It kept recording.\n\nThat afternoon, I sent the recording to the radio team. Just before the show, the team called me. “Your message has two different parts. We need to know what to play. __3__?”\n\nI listened to the recording. They were right. The last part was Eva’s news, not mine. I called Eva first. __4__. Later, the team played two short messages, one for my book sale and one for Eva’s class show.",
  "items": [
    {
      "opts": [
        "to record",
        "recording",
        "recorded",
        "records"
      ],
      "ans": 0,
      "tag": "decide to",
      "why": "decided 後用 to 加原形，表示決定錄製訊息。後句交代第一份錄音是售書消息。decide 不接動名詞 recording，也不能直接接 recorded、records。"
    },
    {
      "opts": [
        "was recording",
        "am recording",
        "will record",
        "am going to record"
      ],
      "ans": 0,
      "tag": "過去進行式",
      "why": "Eva 走進來是過去的一個時間點。當時我正在錄，While 子句用 was recording。"
    },
    {
      "opts": [
        "Are both parts for the radio show",
        "Can Eva buy your book at noon",
        "What time did you go home",
        "Did you bring your phone to Class 803"
      ],
      "ans": 0,
      "tag": "解決段落中的疑問",
      "why": "廣播組碰到的是同一檔裡兩段不同消息。廣播組說要確認播什麼，後面主角也重聽，發現有一則是 Eva 的消息。買書、回家時間和帶手機去 803 都無法釐清兩段是否該播。"
    },
    {
      "opts": [
        "She said we could use her news in a second message",
        "I told her to turn off the radio for the rest of the week",
        "We decided to give our books away instead of selling them",
        "She said her class show was over and asked us to cut her part"
      ],
      "ans": 0,
      "tag": "跨段結果",
      "why": "後面播出了兩則消息，其中一則就是 Eva 班級的消息。這支持她同意分成第二則播出。若要求剪掉，就無法交代結尾。"
    }
  ]
});

module.exports.reading.push({
  "title": "市集工坊怎麼選？",
  "passage": "SATURDAY MAKERS' MARKET\n\nPottery: 10:00–10:45, NT$80. Bring a box for your cup.\nPaper flowers: 10:20–10:50, NT$40. Scissors and paper are ready at the table.\nPrint a bag: 10:40–11:20, NT$60. Bring an old cloth bag.\n\nYi: I can arrive at 10:15. I need to be at the front gate at 11:00. I have NT$70 and did not bring anything.\nChen: We can meet at the gate at 11:00. Before that, I can join you at the workshop. I brought nothing, either.",
  "gloss": "pottery 陶藝；scissors 剪刀；workshop 工坊",
  "items": [
    {
      "q": "Which workshop can Yi join and finish before 11:00?",
      "opts": [
        "Paper flowers.",
        "Pottery.",
        "Print a bag with Chen.",
        "Flowers and pottery."
      ],
      "ans": 0,
      "tag": "整合時間、費用與材料",
      "why": "Yi 10:15 才到且只有 70 元，陶藝太早也太貴。印袋要到 11:20，還須帶袋子。紙花 10:20 至 10:50，40 元，材料已備。"
    },
    {
      "q": "What does the market provide for the paper flower workshop?",
      "opts": [
        "Scissors and paper.",
        "A box for a cup.",
        "An old cloth bag.",
        "A free paper cup."
      ],
      "ans": 0,
      "tag": "比對課程條件",
      "why": "紙花那列寫桌上備好剪刀和紙。盒子與布袋是其他課程要自行帶的東西。"
    },
    {
      "q": "What does Chen offer to do before meeting at the gate?",
      "opts": [
        "Join Yi at the workshop.",
        "Go home to find a box.",
        "Pay for Yi’s ticket.",
        "Bring a cloth bag for Yi."
      ],
      "ans": 0,
      "tag": "理解對話中的提議",
      "why": "Chen 說 Before that, I can join you at the workshop。that 指 11:00 在門口會合，他提議先一起上工坊。Chen 說 I brought nothing, either，也沒提回家拿盒子或替 Yi 付錢，其餘三項都沒根據。"
    }
  ]
});

module.exports.cloze.push({
  "title": "收音機裡的校名",
  "passage": "Our school wanted __1__ a short message for new students. Ava read it in a quiet room. While she __2__ the message, a cleaner came in to close the window. Ava did not stop.\n\nWhen we played the message, its first part was clear. As Ava said the school name, we heard a loud bang. The sound of the window covered her last words. __3__.\n\n“We don’t need to read it all again,” said Ava. “I can read the last line one more time.” We put the new last line after the good part. We listened again, and could hear the school name this time. __4__.",
  "items": [
    {
      "opts": [
        "to make",
        "making",
        "made",
        "makes"
      ],
      "ans": 0,
      "tag": "不定詞",
      "why": "want 後用 to 加原形動詞。這裡是學校想做一則給新生的訊息。這裡 want 後面不接 making，也不接 made、makes。"
    },
    {
      "opts": [
        "was reading",
        "reads",
        "will read",
        "is reading"
      ],
      "ans": 0,
      "tag": "過去進行式",
      "why": "清潔人員走進來時她正在念稿。while 引導背景動作，使用 was reading。"
    },
    {
      "opts": ["We could not hear the name clearly","The room became too warm to sit in","Ava read the first line twice","The cleaner asked Ava to open the window"],
      "ans": 0,
      "tag": "由前後句確認問題",
      "why": "作者聽見關窗的聲響蓋過最後幾個字，而校名正好在那裡。後來只重錄最後一句，也顯示問題在當時聽不到校名。"
    },
    {
      "opts": [
        "Now the whole message was clear",
        "Now we heard only the window again",
        "Now the first part was gone",
        "Now Ava had to make a new message about a different school"
      ],
      "ans": 0,
      "tag": "結果與段落連貫",
      "why": "初段本來就清楚，最後一句重錄後也確定聽得出校名，所以整段訊息現在可聽懂。重錄後窗戶聲已不在最後一句，前段也沒有消失，校名沒變，不必另寫一則訊息。"
    }
  ]
});

module.exports.reading.push({
  "title": "展板先送去哪一間？",
  "passage": "ART FAIR · SATURDAY\n\n9:00–9:15: Get your name card in Room 2.\n9:15–9:40: Put up your work in Room 4. Show your name card at the door.\n9:45: Visitors can come in.\n\n8:50 · Kai: My big picture is in the car. I will bring it straight to Room 4.\n8:52 · Lee: You need the card first. I can wait with your picture outside Room 4 while you get it.\n9:10 · Kai: I have the card. I’ll be at Room 4 in five minutes.",
  "gloss": "name card 名牌；put up 掛起、張貼",
  "items": [
    {
      "q": "Which room does Kai need to visit to get what he must show at Room 4?",
      "opts": [
        "Room 2.",
        "Room 4.",
        "The front gate.",
        "The car park."
      ],
      "ans": 0,
      "tag": "規則的先後順序",
      "why": "Room 4 門口要看名牌，名牌在 Room 2 領。所以就算畫已拿好，還是要先去二號教室。"
    },
    {
      "q": "When will Kai reach Room 4, according to his last message?",
      "opts": [
        "At 9:15.",
        "At 9:05.",
        "At 9:40.",
        "At 9:45."
      ],
      "ans": 0,
      "tag": "從訊息計算抵達時間",
      "why": "9:10 再過五分鐘即 9:15。9:40 是佈展截止，9:45 是觀眾入場。"
    },
    {
      "q": "What does Lee offer to do?",
      "opts": [
        "Wait with Kai’s picture while Kai gets the card.",
        "Get Kai’s name card in Room 2 while Kai waits outside.",
        "Show visitors the picture at 9:00.",
        "Drive the picture back to Kai’s home."
      ],
      "ans": 0,
      "tag": "理解代辦任務",
      "why": "Lee 提議帶著畫在 Room 4 外等，由 Kai 自己去 Room 2 領名牌，不是 Lee 代領、Kai 等。"
    }
  ]
});

module.exports.reading.push({
  "title": "兩個採訪時間",
  "passage": "The school newspaper wants to talk to a baker and a bus driver. Tina can leave school from 3:30 on. Ben cannot leave before 4:00. They want to go together.\n\nBaker: I can meet you at 4:20. It takes 10 minutes to walk here from school.\nBus driver: I can meet you at 5:00. The bus station is 15 minutes on foot from the bake shop.\n\nLater the baker sends a new message: “I can still start at 4:20, but I need to stop at 4:35. I have to put bread in the oven then.”\n\nTina: Let’s talk to the baker for fifteen minutes. Then we can walk to the station.",
  "gloss": "baker 麵包師；oven 烤箱",
  "items": [
    {
      "q": "When is the earliest time both students can leave school together?",
      "opts": [
        "4:00.",
        "3:30.",
        "4:20.",
        "4:35."
      ],
      "ans": 0,
      "tag": "同步限制",
      "why": "兩人要一起出發，須等到能較晚離開的 Ben 在 4:00 離校。3:30 只有 Tina 可以。"
    },
    {
      "q": "Why will their first interview be only fifteen minutes?",
      "opts": [
        "The baker needs to work again at 4:35.",
        "It takes fifteen minutes to walk to the bake shop.",
        "The bus driver can meet them at 4:35.",
        "Tina has to return to school after fifteen minutes."
      ],
      "ans": 0,
      "tag": "套用後續通知",
      "why": "新的訊息指出仍從 4:20 開始，但 4:35 要去烤麵包，所以只剩十五分鐘。"
    },
    {
      "q": "If they leave the shop at 4:35, how early can they reach the station?",
      "opts": [
        "Ten minutes before the meeting.",
        "Five minutes before the meeting.",
        "At the meeting time.",
        "Five minutes after the meeting."
      ],
      "ans": 0,
      "tag": "連結兩段行程",
      "why": "從店走十五分鐘到站，抵達 4:50。離約好的 5:00 還有十分鐘。Five minutes before 少算了五分鐘；At the meeting time、Five minutes after 都把路程算得太長。"
    }
  ]
});

module.exports.phrase.push({
  "q": "I paid NT$80 ___ the notebook, and the shop gave me a free pen.",
  "opts": [
    "for",
    "at",
    "to",
    "by"
  ],
  "ans": 0,
  "tag": "pay for",
  "why": "notebook 是付錢買到的東西，放在 for 後面。NT$80 是付出的金額。to 接收錢的人或店家，by 接付款方式（如 by card），at 不和 pay 這樣搭配，都帶不出買到的東西。"
});

module.exports.grammar.push({
  "q": "The trees were moving in the wind when the light went out. At that moment, we ___ dinner by the window.",
  "opts": [
    "were eating",
    "eat",
    "will eat",
    "are eating"
  ],
  "ans": 0,
  "tag": "過去進行式",
  "why": "at that moment 回到停電發生的過去時間，晚餐正在進行。主詞 we 用 were eating。"
});

module.exports.phrase.push({
  "practiceKind": "grammar",
  "q": "Nia wants to get better at music, but she has only ten free minutes each morning. She uses those minutes to practice ___ the guitar.",
  "opts": [
    "playing",
    "to play",
    "play",
    "played"
  ],
  "ans": 0,
  "tag": "practice + V-ing",
  "why": "每天練習演奏，用 practice 加 V-ing。to play 可跟 want；play 是原形，played 是過去式，都不能接在此處的 practice 後。"
});

module.exports.phrase.push({
  "q": "I forgot the place of our meeting. The message says, “Wait ___ the west door,” so I will stand right there.",
  "opts": [
    "at",
    "during",
    "from",
    "for"
  ],
  "ans": 0,
  "tag": "地點介系詞",
  "why": "門是明確等候地點，用 at。during 說時間；from 說起點；wait for 後接所等的人或事。"
});

module.exports.phrase.push({
  "q": "There was no road name on the map. We asked for help when we realized we ___ in the hills.",
  "opts": [
    "got lost",
    "got off",
    "got back",
    "got ready"
  ],
  "ans": 0,
  "tag": "get lost",
  "why": "沒有路名、需要向人問路，說明在山裡迷路。got off 指離開車輛等；got back 是回來；got ready 是準備好。"
});

module.exports.phrase.push({
  "q": "To make the cake the same size as the one in class, please pay attention ___ the amount of water in the recipe.",
  "opts": [
    "to",
    "for",
    "with",
    "off"
  ],
  "ans": 0,
  "tag": "pay attention to",
  "why": "要注意食譜中的用水量，pay attention to 後接要留意的事。for、with、off 都無法組成這個片語。"
});

module.exports.phrase.push({
  "practiceKind": "grammar",
  "q": "My bike has a flat tire. It will take me forty minutes ___ to the park on foot.",
  "opts": [
    "to get",
    "getting",
    "get",
    "got"
  ],
  "ans": 0,
  "tag": "It takes + to V",
  "why": "句型是 it takes 加人、時間及 to 加原形。getting、get、got 均缺了這個句型所需的不定詞。"
});

module.exports.phrase.push({
  "practiceKind": "grammar",
  "q": "I enjoy ___ pictures on Sundays, but today I am helping clean the room instead.",
  "opts": [
    "taking",
    "to take",
    "takes",
    "took"
  ],
  "ans": 0,
  "tag": "enjoy + V-ing",
  "why": "enjoy 描述平常享受拍照，後接 taking。to take 常跟 want；takes 是三單；took 是過去式。"
});

module.exports.phrase.push({
  "q": "Mina is worried ___ Bob. He went to the mountains this morning and did not come back at the time he said.",
  "opts": [
    "about",
    "in",
    "through",
    "into"
  ],
  "ans": 0,
  "tag": "be worried about",
  "why": "Bob 逾時未回，他是擔心的對象，be worried about 後接他。in、through 和 into 都無法在此標出擔心誰。"
});

module.exports.phrase.push({
  "q": "We are looking forward to ___ our new friends at the school gate tomorrow.",
  "opts": [
    "meeting",
    "meet",
    "met",
    "meets"
  ],
  "ans": 0,
  "tag": "look forward to",
  "why": "這裡的 to 是介系詞，後面可接動名詞 meeting。meet 是原形、met 是過去式、meets 是三單。"
});

module.exports.grammar.push({
  "q": "I wanted to save money for a bike, ___ I walked to school all week.",
  "opts": [
    "so",
    "or",
    "because",
    "while"
  ],
  "ans": 0,
  "tag": "so / because",
  "why": "前面是想省錢的理由，後面是因此採取的行動。because 會把兩者倒轉；or 不適合表二選一；while 沒有表達前因後果。"
});

module.exports.grammar.push({
  "q": "The teacher gave a map ___ each team. Then the teams left the gym by different doors.",
  "opts": [
    "to",
    "with",
    "from",
    "along"
  ],
  "ans": 0,
  "tag": "授與動詞 + to",
  "why": "give 先接物品 a map，再用 to 交代接收者。with 是一起；from 指來源；along 指沿著。"
});

module.exports.grammar.push({
  "q": "___ you put the picture on the wall, check that it is right side up.",
  "opts": [
    "Before",
    "So",
    "During",
    "Until"
  ],
  "ans": 0,
  "tag": "副詞子句 before",
  "why": "檢查畫面方向應在掛上前。So 沒有合適的因果前項；During 不能接這個完整句；Until 表示持續到某時，句意要求的是掛前做一次檢查。"
});

module.exports.grammar.push({
  "q": "The band was about to start ___ the lights went out. No one could see the stage, so they had to wait.",
  "opts": [
    "when",
    "during",
    "because",
    "at"
  ],
  "ans": 0,
  "tag": "when",
  "why": "熄燈發生在準備開始的那刻，when 接事件。during 和 at 不能接這個完整句；because 會說停電使樂團準備開始，和沒人能看舞台的情形相反。"
});

module.exports.grammar.push({
  "q": "“We can meet either at the library or at the park,” said Tina. “The first one is fine with me,” said Bob. “I can study ___ while I wait for you.”",
  "opts": [
    "there",
    "them",
    "it",
    "those"
  ],
  "ans": 0,
  "tag": "代名詞指涉",
  "why": "the first one 指先提的圖書館，後面用 there 表在那裡讀書。them、it、those 是事物或人的代詞，不能在 study 後表在某地。"
});

module.exports.cloze.push({
  "title": "校園交換牆的第二天",
  "passage": "Our class decided __1__ a book exchange wall. Students put a book on one side of a table. Then they could take a book from the other side. On the first day, we saw four students walk away without books.\n\nWhile we __2__ up after school, Lin asked, “Why did they leave so soon?” One student told her later, “I had no book to give, so I thought I could not take one.”\n\nThe next day we kept the exchange on the left but added a new box on the right. Its note said, “__3__.” By lunch two of the four students came back without books of their own and each took a book home from the box. Lin told me, “We did not change the exchange rule. __4__.”",
  "gloss": "book exchange 書籍交換",
  "items": [
    {
      "opts": [
        "to start",
        "starting",
        "started",
        "start"
      ],
      "ans": 0,
      "tag": "decide to V",
      "why": "decided 後接 to 加原形。starting 可以跟 enjoy；started 是過去式；沒有 to 的 start 不合此結構。"
    },
    {
      "opts": [
        "were cleaning",
        "clean",
        "will clean",
        "are cleaning"
      ],
      "ans": 0,
      "tag": "過去進行式",
      "why": "Lin 發問是已發生的事，當時大家正清理，主詞 we 用 were cleaning。clean 說平常；will clean 指未來；are cleaning 指現在。"
    },
    {
      "opts": [
        "You can take one even with no book to give",
        "Put the books here before taking one",
        "This box is for books that no one may take",
        "You can read these books here but cannot take them home"
      ],
      "ans": 0,
      "tag": "解決段落中的疑問",
      "why": "前一位學生以為沒書就不能拿，後文兩人空手回來也拿到了書。因此新箱的規則是可以先拿書。若規定先捐才能拿、書一律不外借，或限制把書帶回家，都和兩人的做法不符。"
    },
    {
      "opts": [
        "We added another way for students to get a book",
        "We asked every student to give two books this time",
        "We moved all the books back to the old side",
        "We found that no student wanted to read at lunch"
      ],
      "ans": 0,
      "tag": "跨段結果",
      "why": "左邊交換規則沒變，右邊新增空手也可拿的途徑。沒要求兩本書；書沒移回；兩人午餐前來拿書。"
    }
  ]
});

module.exports.reading.push({
  "title": "同一盆植物的兩張標籤",
  "passage": "The class wanted to use the plants in the hall for an art show. Each plant had a label with its name. When there was no plant on the table, guests kept asking when they could see it. Hana added a second label by the door. It said that students took the plants outside from 10:00 to 11:00 for sunlight. After that, fewer people asked. A guest gave the class a new card: “Why not put that information by the empty table too?”",
  "items": [
    {
      "q": "What caused guests to ask so many questions at first?",
      "opts": [
        "The labels did not say when guests could see the plants.",
        "The labels gave the wrong plant names.",
        "The guests could not find the hall door.",
        "The sunlight was too strong for them to see the plants."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "原標籤有名字，但人到空桌時不知道何時能看到植物。沒說名字錯、沒找到門、太陽讓人看不見。"
    },
    {
      "q": "Why did Hana put the second label by the door?",
      "opts": [
        "To tell people the hours when the plants were outside.",
        "To mark which plants were inside the art room.",
        "To explain how to grow a new plant at home.",
        "To tell guests that the hall was closed from 10:00 to 11:00."
      ],
      "ans": 0,
      "tag": "對話意圖",
      "why": "第二張交代 10 至 11 點植物搬出去曬太陽。沒有標出教室植物、種植方法，也沒說大廳那段時間關閉。所以 inside the art room、grow a new plant、hall was closed 這三項都不合。"
    },
    {
      "q": "What did the guest suggest changing?",
      "opts": [
        "Show the same schedule in one more place.",
        "Keep the plants outside for another hour.",
        "Move the names from the plants to the door.",
        "Take away the old labels in the hall."
      ],
      "ans": 0,
      "tag": "理解對話中的提議",
      "why": "that information 指搬出時間，too 表示空桌旁也放一份。時間不變、名稱不用搬走、也沒有要求撤原牌。"
    }
  ]
});

module.exports.reading.push({
  "title": "社團門牌的箭頭",
  "passage": "The music club moved from Room 3 to Room 8 on Friday. Its members put a sign on Room 3. It had an arrow pointing right. A student followed it to Room 8 but found that the door on the right was locked. Room 8 has a second door by the stairs. People may enter there after 4:00. The club put a new sign at the locked door: “Use the door by the stairs.” Then one guest asked, “Can you put both room and door information on the first sign?”",
  "gloss": "arrow 箭頭；entrance 入口",
  "items": [
    {
      "q": "Why did the student still have a problem after following the first sign?",
      "opts": [
        "It led to the right room but to a locked door.",
        "It took the student to Room 3 again.",
        "Room 8 had no other door.",
        "The club had already moved back to Room 3."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "箭頭指向 Room 8，學生找到房間卻遇到鎖門，缺的是可用入口。沒繞回 Room 3；另有樓梯旁的門；也沒搬回去。"
    },
    {
      "q": "What should a visitor do at 4:10 if they want to enter the club room?",
      "opts": [
        "Enter Room 8 by the stairs.",
        "Go to the locked door to ask for a key.",
        "Wait at Room 3 until 4:30.",
        "Enter by the door on the right."
      ],
      "ans": 0,
      "tag": "時間限制",
      "why": "4:10 已過 4 點，樓梯旁入口可用。右門鎖著；沒有領鑰匙或等到 4:30 的規定。"
    },
    {
      "q": "What information does the guest want the first sign to have?",
      "opts": [
        "The new room and the entrance to use.",
        "The time the club will move back.",
        "The name of the person with the key.",
        "The number of students already inside."
      ],
      "ans": 0,
      "tag": "套用後續通知",
      "why": "訪客想把分放在兩張牌的房間號和入口一起寫在第一張。搬回時間、拿鑰匙者及人數都不是要求。"
    }
  ]
});

module.exports.reading.push({
  "title": "樹下和池邊的鳥",
  "passage": "On Tuesday, the garden club wanted to count the birds in two parts of the school garden. Roi waited quietly near the tall tree for fifteen minutes. During those same fifteen minutes, Jin counted near the pond while other students ran past him. Roi saw eight birds and Jin saw four. “Birds like the tree more,” said Roi. Jin drew two short lines on the map. One was a walking path close to the pond. The other was a path far from the tree. “Can we try again before the other classes come outside?” he asked.",
  "gloss": "pond 池塘；path 步道",
  "items": [
    {
      "q": "What did Roi’s and Jin’s counts show?",
      "opts": [
        "Roi saw four more birds during his count.",
        "There were four times as many birds at the tree.",
        "There were no birds near the pond.",
        "The pond was farther from the path than the tree."
      ],
      "ans": 0,
      "tag": "是非判讀",
      "why": "八隻比四隻多四隻，指當下觀察。不是四倍；池邊有鳥；而且池邊更近步道。"
    },
    {
      "q": "Why did Jin draw the paths on the map?",
      "opts": [
        "To show that people passed closer to one place.",
        "To tell Roi how to get to the tree.",
        "To show birds like to walk on paths.",
        "To ask students to walk past the pond again."
      ],
      "ans": 0,
      "tag": "推論",
      "why": "池邊貼近步道，樹離步道遠，顯示一邊更受行人干擾。Jin 沒有問路，不是在談鳥的走法，也沒要求別人再走一次。"
    },
    {
      "q": "What does Jin suggest for the next count?",
      "opts": [
        "Count when students are still inside.",
        "Count the birds by the tree, not the pond.",
        "Count the pond birds for four more minutes.",
        "Move the pond closer to the other path."
      ],
      "ans": 0,
      "tag": "理解對話中的提議",
      "why": "他說在其他班出來前再試，表示要避開路上學生。沒取消池邊、拉長特定點時間或移動池塘。"
    }
  ]
});

module.exports.reading.push({
  "title": "在盒子裡留下完整的一套",
  "passage": "Four students made cards for a class game. Every team in the game needed one blue card, one red card, and two green cards. Wen put two blue, three red, and four green cards in the box. Ben started to take out one blue, one red, and three green cards for Team A. “Take only what your team needs,” said Wen. “Team B needs a full set too.” Team C waited. It only needed a red card to finish the set it already had.",
  "gloss": "full set 完整的一套",
  "items": [
    {
      "q": "How many green cards should Team A take under the rule?",
      "opts": [
        "Two.",
        "One.",
        "Three.",
        "Four."
      ],
      "ans": 0,
      "tag": "規則的先後順序",
      "why": "每組只需兩張綠卡。三張是 Ben 一開始要拿的數目，四張是箱裡總數，一張是其他兩色各需的數量。"
    },
    {
      "q": "What can Team C take after both other teams get full sets?",
      "opts": [
        "A red card.",
        "A blue card.",
        "Two green cards.",
        "A full extra set."
      ],
      "ans": 0,
      "tag": "是非判讀",
      "why": "兩組共拿完兩藍、用掉兩紅四綠，只剩一紅。C 要的紅卡還在；沒有藍卡、第二張綠卡或全套了。"
    },
    {
      "q": "Why did Wen stop Ben from taking three green cards?",
      "opts": [
        "She was keeping enough cards for the other team.",
        "She wanted Team A to have two red cards instead.",
        "She planned to stop Team C from playing.",
        "She thought the green cards were the wrong size."
      ],
      "ans": 0,
      "tag": "對話意圖",
      "why": "她直接提醒 B 也要完整一套。A 若拿三張綠卡，B 就只剩一張，會少一張。她沒改 A 的紅卡數、排斥 C 或談尺寸。"
    }
  ]
});

module.exports.cloze.push({
  "title": "原本要給誰的節目單？",
  "passage": "Our music class made twenty programs for a show. Lin offered to give them __1__ the visitors at the front entrance. I planned to help at the side entrance. We thought one person at each door would be enough.\n\nI was putting my bag under a chair __2__ the teacher called from the front. Twenty visitors had come from the bus stop together. More visitors were still outside. Lin had given out all twenty printed programs. “__3__,” the teacher said. The program was only one page, so I took the extra copy to the office and printed thirty more.\n\nTen minutes later, I brought the new programs to both doors. The last visitors came in just before the music started. After the show, we made a plan for next time. “__4__.”",
  "gloss": "program 節目單；entrance 入口",
  "items": [
    {
      "opts": [
        "to",
        "at",
        "on",
        "into"
      ],
      "ans": 0,
      "tag": "授與動詞 + to",
      "why": "give 先接物品 them，再用 to 接收件者。at、on、into 在這裡不能標示發給哪些人。"
    },
    {
      "opts": [
        "when",
        "during",
        "at",
        "afterwards"
      ],
      "ans": 0,
      "tag": "過去進行式 + when",
      "why": "正在放包包時老師打來，when 接插入的事件。during 和 at 後接名詞等時間成分；afterwards 是副詞，不能連接這兩個子句。"
    },
    {
      "opts": [
        "We need enough copies for both entrances",
        "We can put all the extra copies away now",
        "We have to close the door to the office",
        "Only five people will come to this show"
      ],
      "ans": 0,
      "tag": "由前後句確認問題",
      "why": "正門 20 張用完，外頭還有人，後來補印並送兩門。不是收起、關辦公室門或只來五人。"
    },
    {
      "opts": [
        "Let's keep some extra copies at each door",
        "Let's wait until the music ends to hand them out",
        "Let's only make enough for one person next time",
        "Let's take all the programs home before the show"
      ],
      "ans": 0,
      "tag": "結果與段落連貫",
      "why": "兩門進場且原數量不足，多留一些在每扇門可預防重演。延後發、只做一人份或帶走都無法應付入場。"
    }
  ]
});

module.exports.cloze.push({
  "title": "借相機的人晚了一班車",
  "passage": "Rita and Ken wanted __1__ a camera for a school trip. Rita booked it for 3:00. Ken was going to pick it up on his way home. The office lent cameras only until 3:20.\n\nAt 2:55 Ken called Rita. His bus was late, and he was still fifteen minutes away. “I can still get there,” he said. Then the office sent a message: “Today we close at three.” Rita was already at school. “__2__,” she told Ken.\n\nRita reached the office at 2:58. The worker asked her __3__ it on Monday morning. She took the camera to Ken at the bus stop. On the trip, the group used it to record a short interview. Later, Ken wrote in his notebook, “__4__.”",
  "gloss": "camera 相機；borrow 借用",
  "items": [
    {
      "opts": [
        "to borrow",
        "borrowing",
        "borrowed",
        "borrow"
      ],
      "ans": 0,
      "tag": "want to V",
      "why": "want 表這裡想採取的動作，接 to borrow。borrowing 是動名詞，borrowed 是過去式，borrow 少了 to。"
    },
    {
      "opts": [
        "I'll go to the office now because I'm close",
        "Wait by the bus until the office opens at four",
        "You need to take the same bus again on Monday",
        "We can both wait until three twenty to get it"
      ],
      "ans": 0,
      "tag": "套用後續通知",
      "why": "今天提前到三點關門，人在校內的 Rita 能先領。沒有四點重開、週一重搭車或 3:20 仍能領。所以 opens at four、again on Monday、wait until three twenty 這三句都不成立。"
    },
    {
      "opts": [
        "to return",
        "return",
        "returning",
        "returned"
      ],
      "ans": 0,
      "tag": "不定詞",
      "why": "ask someone to do something 表請某人做事，接 to return。原形、V-ing 和過去式在此不能直接接在 her 後。"
    },
    {
      "opts": [
        "We got it in time because we changed our plan",
        "We took the camera home before Rita booked it",
        "The late bus made us miss the interview on the trip",
        "The office stayed open until three twenty after all"
      ],
      "ans": 0,
      "tag": "跨段結果",
      "why": "原本 Ken 領，因關門提前改由 Rita 領，結果相機照常使用。時間順序相反、不曾錯過訪問、實際是三點關門。"
    }
  ]
});

module.exports.cloze.push({
  "title": "橘色路線要看哪張圖？",
  "passage": "Our hiking group had two maps. The map from May 2 showed an orange path by the river. The map from May 10 showed the orange path behind the trees instead. We decided __1__ the new map to the meeting.\n\nTwo things were happening at that moment: Jin was looking at a photo on his phone __2__ the leader was showing us the new map. When we left, he turned toward the river. “__3__,” I told him. He looked up and joined us on the path by the trees.\n\nAt the end, Jin asked for a photo of the new map. He took a close picture of the date in its corner, too. “__4__,” he said.",
  "gloss": "route 路線；arrow 箭頭",
  "items": [
    {
      "opts": [
        "to bring",
        "bringing",
        "bring",
        "brought"
      ],
      "ans": 0,
      "tag": "decide to V",
      "why": "decide 接不定詞表示決定要做的事。bringing、原形 bring 和過去式 brought 都不能直接接在 decided 後。"
    },
    {
      "opts": [
        "while",
        "after",
        "before",
        "because"
      ],
      "ans": 0,
      "tag": "while 表同步",
      "why": "at that moment 把兩件事放在同時，用 while。after、before 把事件排成先後；沒證據顯示展示地圖是他看手機的原因。"
    },
    {
      "opts": [
        "Use today’s map and take the path by the trees",
        "The river is where we need to wait for the leader",
        "The old map is the one we have to follow today",
        "You can take the river path to meet us by the water"
      ],
      "ans": 0,
      "tag": "由前後句確認問題",
      "why": "新圖橘線走樹後，Jin 卻往河走；提醒應照新版。沒有河邊集合或繼續走舊線的安排。The old map is the one we have to follow today 正好說反了，兩句提到 river 的也和新路線不合。"
    },
    {
      "opts": [
        "The date can help me tell the maps apart",
        "The orange path must go back to the river now",
        "I want to bring the old map to the next meeting",
        "There is no way to put a date on a map"
      ],
      "ans": 0,
      "tag": "結果與段落連貫",
      "why": "兩張圖都有橘線但路徑不同，特別留下日期可辨版本。沒有改回河線、要用舊圖或不能標日期。"
    }
  ]
});

module.exports.reading.push({
  "title": "走同一條路也要用一樣久嗎？",
  "passage": "A class planned a walk to a museum. The first plan used the hill entrance. The walk from school to that entrance takes twenty minutes. The map also shows a river entrance, thirty minutes from school.\n\nTheir teacher walked to the hill entrance on Saturday. The museum opened it only for the first hour of the day. The class could leave school at 11:00, when that hour was already over. On Monday, the teacher drew a circle around the river entrance. She also changed the time on the lunch plan from 11:25 to 11:40.",
  "gloss": "route 路線；entrance 入口",
  "items": [
    {
      "q": "Why did the teacher stop using the hill entrance in the plan?",
      "opts": [
        "It would be closed when the class got there.",
        "It took ten minutes longer to walk there.",
        "It was not shown on the museum map.",
        "It did not open until after their lunch."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "山丘入口只開當日第一小時，11 點出發時已過時。它較近且在地圖上，也不是午餐後才開。"
    },
    {
      "q": "At about what time will they reach the river entrance?",
      "opts": [
        "11:30.",
        "11:20.",
        "11:25.",
        "11:40."
      ],
      "ans": 0,
      "tag": "時間計算",
      "why": "11:00 出發，加河邊入口步行 30 分鐘是 11:30。11:20 是舊路線的走路時間，其他兩項是午餐計畫。"
    },
    {
      "q": "What did the teacher use to change the lunch plan?",
      "opts": [
        "The opening hours and the length of the new walk.",
        "The number of people and the price of their lunch.",
        "The day of the trip and the size of each museum room.",
        "The menu and the time the school bus arrived."
      ],
      "ans": 0,
      "tag": "套用後續通知",
      "why": "入口開放時間決定改走較久的路，午餐時間跟著調整。沒有使用人數、餐費、館內大小或到站時間。"
    }
  ]
});

module.exports.reading.push({
  "title": "別急著丟掉那個空盒",
  "passage": "The garden club had a box with six paper cups. A note in May said, “Keep the cups here so each class can pick up a seed.” By June, five cups were gone from the box. Only a cup with a hole was left. Eva said the box was no longer useful.\n\nJin showed her a second note. He had written on it each time someone took a cup: class number, date, and plant. “One class has not picked up its seed,” he said. He put a seed in a new cup for Class 803 and placed it inside and left the box beside the door. That class came for it the next morning.",
  "gloss": "seed 種子；label 標籤",
  "items": [
    {
      "q": "Why did Eva think the box could go?",
      "opts": [
        "She saw only one cup and it had a hole.",
        "She knew all classes already had their seeds.",
        "She saw a note saying that the box was broken.",
        "She could not find any cups in the school."
      ],
      "ans": 0,
      "tag": "推論",
      "why": "Eva 看到盒裡只剩有洞的杯，才認為沒用。沒有證據顯示她已知全領完、盒破或校內無杯。"
    },
    {
      "q": "How did Jin know Class 803 still needed a seed?",
      "opts": [
        "He checked his record of which groups had come.",
        "He counted six new cups beside the classroom door.",
        "He read the old note giving a date in May.",
        "He recognized the plant growing in the cup."
      ],
      "ans": 0,
      "tag": "是非判讀",
      "why": "新紙條逐次記領取的班級，能辨 803 尚未領。只數杯子、讀原告示或認植物無法知道是誰。"
    },
    {
      "q": "Why was a new cup put in the box?",
      "opts": [
        "The box still had a job for one of the classes.",
        "The hole made the lid of the box hard to close.",
        "The club wanted five more classes to take part.",
        "It was a gift for students who came after lunch."
      ],
      "ans": 0,
      "tag": "對話意圖",
      "why": "第 803 班需要領種子，補杯後翌日領取。未提蓋子、招募更多班或午餐後送禮。"
    }
  ]
});

module.exports.reading.push({
  "title": "公園入口的方向箭頭",
  "passage": "The map at the train station shows two roads to Stone Park. The blue road is short. It takes ten minutes and goes under a bridge. The yellow road takes sixteen minutes and goes past a bakery. A notice says, “Blue road closed between the bridge and the park on Tuesday.”\n\nOn Tuesday, Nick and his sister want to stop at the bakery on their way to the park. They read the notice and choose a road.",
  "gloss": "arrow 箭頭；station 車站",
  "items": [
    {
      "q": "Which road goes past the bakery?",
      "opts": [
        "The yellow road.",
        "The blue road under the bridge.",
        "Both roads.",
        "Neither road."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "地圖說明直接把麵包店標在黃線。藍線經橋下，沒有標麵包店，所以不是兩條都有或都沒有。"
    },
    {
      "q": "Which description matches their trip?",
      "opts": [
        "A sixteen-minute walk on the yellow road, if they do not stop.",
        "A ten-minute walk on the blue road with a stop at the bakery.",
        "A sixteen-minute walk on the blue road, on the far side of the bridge.",
        "A ten-minute walk on the yellow road, without going past the bakery."
      ],
      "ans": 0,
      "tag": "套用後續通知",
      "why": "藍線週二有路段關閉，而且不經麵包店；黃線可通行，純步行需十六分鐘，停買東西另計。另三項各錯路徑、時間或地標。"
    },
    {
      "q": "What can we tell from the closing notice?",
      "opts": [
        "It names a part of the blue road that people cannot use that day.",
        "It says the train station will close for the rest of the week.",
        "It says the yellow road is closed near the bakery.",
        "It asks people to walk to the bridge before they choose a road."
      ],
      "ans": 0,
      "tag": "是非判讀",
      "why": "告示指定週二、藍線橋到公園這段。沒有停車站、關黃線或規定先走到橋。所以 train station will close、yellow road is closed、walk to the bridge 三項都不對。"
    }
  ]
});

module.exports.reading.push({
  "title": "寫給下一班的實驗筆記",
  "passage": "The science teacher put the same kind of cup on each table. Each cup held the same amount of hot water. She asked students to hold a clean, dry plate above the cup. Kira held her plate over it for one minute. The bottom of the plate got wet. Ben held his plate next to the cup for a minute. His plate was dry.\n\nBen wanted to write, “Some plates get wet and some don't.” Kira asked him to tell the next class where he held his plate. They added that detail and left both results on the board.",
  "gloss": "plate 盤子；dry 乾的",
  "items": [
    {
      "q": "What did Ben do differently from Kira?",
      "opts": [
        "He held his plate by the side of the cup.",
        "He used a cup without any warm water.",
        "He took his plate away before the minute ended.",
        "He put his plate at the bottom of the cup."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "Ben 把盤子放杯旁，Kira 放上方。文中各持一分鐘，暖杯相同，也沒有把盤子伸入杯底。所以 without any warm water、before the minute ended、at the bottom of the cup 都和文中不符。"
    },
    {
      "q": "Why did Kira ask for more information on the board?",
      "opts": [
        "The way the plates were held might explain the results.",
        "She wanted the class to use twice as many warm cups.",
        "The board already gave the position but left out the water.",
        "The next class had to find a plate of a different size."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "一個在杯上方、另一個在杯旁，這項差異可能解釋為何乾濕不同。沒要求加杯、更換尺寸，也還沒寫位置。"
    },
    {
      "q": "Which report would follow Kira’s suggestion?",
      "opts": [
        "The plate above the cup got wet. The plate beside it stayed dry.",
        "Both plates were dry until the teacher took them away.",
        "Warm cups wet the plate even when it is held beside them.",
        "One plate got wet in less than a minute because it was larger."
      ],
      "ans": 0,
      "tag": "是非判讀",
      "why": "只需如實記下位置與結果。Kira 的盤濕了，Ben 放旁邊的盤是乾的；沒有兩盤都乾、旁邊也會濕，或因盤子大而提早濕的紀錄。"
    }
  ]
});

module.exports.reading.push({
  "title": "該把哪一句放到信的前面？",
  "passage": "A school art club in another town sent our club eight drawings for an exhibition. In the first letter, our club wrote, “We put them up in the hall last Friday. The students looked at them from three to five. We did not put them next to the windows.”\n\nPia read the letter. “They asked us about sunlight, remember? The drawings are old. Their teacher said that strong sunlight could hurt the paper.” Pia moved the sentence about the windows to the beginning and added, “We used the wall near the door because it gets no direct sunlight.” She kept the date and time in the next paragraph.",
  "gloss": "exhibition 展覽；direct sunlight 陽光直射",
  "items": [
    {
      "q": "What does “them” in the first quoted sentence refer to?",
      "opts": [
        "The eight drawings from the other school.",
        "The students who looked at the exhibition.",
        "The windows at the side of the hall.",
        "The members of the visiting school club."
      ],
      "ans": 0,
      "tag": "代名詞指涉",
      "why": "前句主題是對校送來的八張畫，put them up 是把畫掛起來。學生是參觀者，窗是位置，沒有把人固定在牆上。所以 The students、The windows、The members of the visiting school club 都不是 them 所指。"
    },
    {
      "q": "Why does Pia mention the wall near the door?",
      "opts": [
        "It answers the sender’s concern about strong sunlight.",
        "It tells the club where to meet the visitors at five.",
        "It shows which window students need to open first.",
        "It explains why the drawings did not arrive on Friday."
      ],
      "ans": 0,
      "tag": "對話意圖",
      "why": "寄方擔心舊紙被日照損壞，這面牆沒有直射光，正好回答。沒有約五點見人、開窗或交代到件延誤。"
    },
    {
      "q": "How did Pia reorganize the letter?",
      "opts": [
        "She answered the other club’s concern before giving the schedule.",
        "She took out the explanation and kept only the hours of the show.",
        "She first described the visitors and then told them to move the pictures.",
        "She moved the dates to the front and dropped the part about sunlight."
      ],
      "ans": 0,
      "tag": "是非判讀",
      "why": "她把窗與避光理由提前，時間仍保留到下一段。沒有刪避光、請來客移畫或把時間移到第一段。took out the explanation、moved the dates to the front 都和她的做法相反；described the visitors…move the pictures 文中也沒有。"
    }
  ]
});

module.exports.reading.push({
  "title": "兩個班說的「準時」一樣嗎？",
  "passage": "The school newspaper asked two classes how many students sent in a story “on time.” Class 803 answered, “Ten of twelve.” Its leader explained, “We counted students who sent their story before Friday, even if the story needed more work.”\n\nClass 804 answered, “Six of eight.” Its leader explained, “We counted students who sent a finished story before Friday. Two students sent an unfinished story early. We did not count them.”\n\nA newspaper writer was going to report that more students in Class 803 could meet the deadline. Lian asked him to wait. “First decide what counts as on time,” she said. She asked both leaders to send two numbers: students who sent any story before Friday and students who sent a finished one before Friday. She also kept the total number of students in each class.",
  "gloss": "record 紀錄；deadline 截止時間",
  "items": [
    {
      "q": "Why were the two unfinished stories left out of Class 804’s first number?",
      "opts": [
        "That class only counted stories that were finished.",
        "Both stories were sent after Friday.",
        "The writers were members of Class 803.",
        "The two students had stopped writing for the newspaper."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "804 的定義是週五前完成，兩份雖早但沒完成。沒有逾時、跨班或退出。Both stories were sent after Friday 和文中 sent…early 矛盾；兩人屬於 803 班或不再替校刊寫稿，文中都沒提到。"
    },
    {
      "q": "Why did Lian ask for two numbers from each class?",
      "opts": [
        "She wanted both classes to report using the same two rules.",
        "She wanted each class to send in just two new stories on Friday.",
        "She was trying to find out which leader had written more stories.",
        "She wanted to make the class with fewer students look better."
      ],
      "ans": 0,
      "tag": "對話意圖",
      "why": "最初兩班採不同規則，同時收齊兩種定義的數字才能同基準比。不是要新作、比班長作品數或偏袒小班。"
    },
    {
      "q": "Which statement can the newspaper make before it receives the new numbers?",
      "opts": [
        "The classes used different rules for the numbers they gave.",
        "Class 803 finished ten stories before Friday.",
        "Class 804 sent only six stories before Friday.",
        "The two classes had the same share of finished stories on time."
      ],
      "ans": 0,
      "tag": "是非判讀",
      "why": "現在只能確認定義不同。803 的十篇含可能未完成；804 另有兩篇提前但未完成；完成率不能比較。"
    }
  ]
});
