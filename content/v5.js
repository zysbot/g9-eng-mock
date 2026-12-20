// 第五冊（九上）現在完成式、分詞當形容詞、被動語態、間接問句與名詞子句、關係代名詞
module.exports = {
  vol: 5,
  label: "第五冊（九上）",
  focus: "現在完成式、分詞當形容詞、被動語態、間接問句、關係代名詞",
  phrase: [
    { practiceKind: "grammar", q: "Have you ever ___ to a live concert?", opts: ["been","went","go","being"], ans: 0, tag: "have been to", why: "問到目前為止的造訪經驗，可以說 Have you ever been to…?。been 是 be 的過去分詞。went 是過去式，go 是原形，being 是現在分詞，都不能接在 Have you ever 後面。" },
    { practiceKind: "grammar", q: "I ___ my homework yet. Give me ten more minutes.", opts: ["haven't finished","haven't finishing","don't finish","haven't finish"], ans: 0, tag: "現在完成式 yet", why: "yet 用在現在完成式的否定與疑問句，表示「還沒」。完成式是 have + 過去分詞 finished。" },
    { q: "Are you interested ___ joining the volunteer club?", opts: ["in", "on", "at", "to"], ans: 0, tag: "be interested in", why: "be interested in + 名詞或動名詞。注意 in 是介系詞，後面動詞要變 V-ing。on、at、to 都不和 interested 搭配。" },
    { practiceKind: "grammar", q: "At the end, we learned that the two characters were really the same person. That last scene was ___. Everyone in the room looked shocked.", opts: ["surprising","surprised","surprise","to surprise"], ans: 0, tag: "分詞形容詞", why: "Everyone in the room looked shocked 表示觀眾很震驚。scene 是使人驚訝的原因，用 surprising。說觀眾感到驚訝才用 surprised。" },
    { practiceKind: "grammar", q: "Many people were ___ in the accident, but no one died.", opts: ["injured", "injuring", "injure", "injury"], ans: 0, tag: "被動語態", why: "人「被弄傷」用被動 were injured。injury 是名詞，injuring 是主動的進行。" },
    { q: "This song is well known ___ young people in Taiwan.", opts: ["to","in","for","with"], ans: 0, tag: "be known to", why: "be well known to + 人，表示某事物受到這群人熟知。be known for 後面會接出名的原因。" },
    { q: "He has worked here ___ 2020.", opts: ["since","for","from","at"], ans: 0, tag: "since / for", why: "since + 時間點（2020），for + 一段時間（three years）。兩者都搭現在完成式。" },
    { practiceKind: "grammar", q: "The woman ___ is talking to my mother is our new neighbor.", opts: ["who", "which", "whom", "whose"], ans: 0, tag: "關係代名詞主格", why: "先行詞是人（the woman），在關係子句裡當主詞（is talking），所以用主格 who。which 指物；whom 是受格，不能當主詞；whose 表所有格，後面要接名詞。" },
    { practiceKind: "grammar", q: "Do you know ___ the meeting will start?", opts: ["when", "when will", "will when", "that when will"], ans: 0, tag: "間接問句", why: "間接問句的語序是「疑問詞 + 主詞 + 動詞」，不能再倒裝，所以是 when the meeting will start。" },
    { practiceKind: "grammar", q: "I can’t remember ___ we ate last weekend. Was it near the station?", opts: ["where","where did","which did","that where"], ans: 0, tag: "間接問句", why: "Was it near the station? 問的是地點，所以選 where。整個問句放在 remember 後面，用 where we ate 的陳述語序。" },
    { q: "I have never heard ___ this band. Is it new?", opts: ["of","to","at","for"], ans: 0, tag: "hear of", why: "hear of 指聽說過。listen to 才是主動去聽音樂。" },
    { practiceKind: "grammar", q: "The old bridge ___ down last year.", opts: ["was taken", "took", "has taken", "takes"], ans: 0, tag: "被動語態", why: "橋是被拆的，而且 last year 是過去，所以用過去式被動 was taken down。" },
    { practiceKind: "grammar", q: "I have known Peter ___ we were in kindergarten.", opts: ["since", "for", "when", "until"], ans: 0, tag: "since 子句", why: "since 也可以接一個過去式子句，表示「自從…以來」，主句用現在完成式。for 表時間長度時接一段時間（如 for ten years），不接子句；when 只指一個時間點，不配現在完成式表持續；until 是「直到」，意思不合。" },
    { q: "She is used ___ early because she walks her dog before school.", opts: ["to getting up", "to get up", "getting up", "get up"], ans: 0, tag: "be used to V-ing", why: "be used to + V-ing 是「習慣於」。used to + 原形 才是「過去曾經」，兩者別混。" },
    { practiceKind: "grammar", q: "The book ___ cover is red belongs to Jenny.", opts: ["whose", "which", "who", "that"], ans: 0, tag: "關係代名詞所有格", why: "cover 是書的封面，表示所屬關係，用 whose。whose 也能用在「物」的先行詞。" },
    { practiceKind: "grammar", q: "The rice for our school lunches ___ by farmers in eastern Taiwan.", opts: ["is grown", "grows", "is growing", "has grown"], ans: 0, tag: "被動語態", why: "farmers 是種稻的人，rice 是被種的。by farmers 標出動作者，所以用 is grown。" },
    { practiceKind: "grammar", q: "I ___ just finished my dinner. I'm not hungry.", opts: ["have", "has", "am", "was"], ans: 0, tag: "現在完成式 just", why: "剛吃完晚餐，所以現在不餓。這句用 have + 過去分詞 finished 連結剛發生的事和現在的狀態。主詞 I 搭 have，has 用於 he、she、it。" },
    { practiceKind: "grammar", q: "The mountain top is ___ with snow in winter.", opts: ["covered", "covering", "cover", "covers"], ans: 0, tag: "be covered with 被動", why: "山頂「被雪覆蓋」用被動語態 be covered with。" },
    { q: "I was surprised ___ the news that our team won.", opts: ["at", "in", "to", "with"], ans: 0, tag: "be surprised at", why: "be surprised at 是「對…感到驚訝」，at 後面接讓人驚訝的事。to 後面要接原形動詞（如 surprised to hear），不能直接接 the news；in 不和 surprised 搭配；with 多指「被（禮物等）驚喜」，不是對消息感到驚訝。" },
    { q: "___ the weather report, it will rain this weekend.", opts: ["According to","Based on what","Based at","Relying to"], ans: 0, tag: "according to", why: "according to 是「根據」，常用來說明資訊的來源。Based on what 後面還缺子句，句子不完整；based at 是「以某地為據點」；rely 要接 on，沒有 relying to 的說法。" },
    { q: "He didn't study at all; ___ , he failed every subject.", opts: ["as a result", "as a reason", "by result", "in reason"], ans: 0, tag: "as a result", why: "as a result 是「因此、結果」，用來連接前面的原因和後面的結果。" },
    { q: "The school fair will ___ place next Friday afternoon.", opts: ["take", "have", "do", "make"], ans: 0, tag: "take place", why: "take place 是「舉行、發生」的固定說法。have、do、make 和 place 都組不成「舉行」的說法。" },
    { q: "My aunt ___ a small bookstore near the station.", opts: ["runs", "goes", "drives", "makes"], ans: 0, tag: "一字多義 run", why: "run 除了「跑」，也有「經營」的意思，run a bookstore 就是開一家書店。go、drive、make 都不能這樣接 a bookstore。" },
    { q: "The medicine didn't ___ , so the doctor gave me another one.", opts: ["work", "play", "run", "do"], ans: 0, tag: "一字多義 work", why: "work 除了「工作」，也有「有效、見效」的意思，didn't work 就是沒效。這是會考常考的一字多義。play、run、do 都沒有「藥物見效」的意思。" },
  ],
  grammar: [
    { q: "I ___ this movie three times. It's still my favorite.", opts: ["have seen","have saw","see","am seeing"], ans: 0, tag: "現在完成式經驗", why: "three times 和後面 It’s still my favorite 把過去的觀影經驗和現在連起來。have seen 是 have 加過去分詞。" },
    { q: "The window ___ by the strong wind last night.", opts: ["was broken", "broke", "has broken", "is broken"], ans: 0, tag: "過去式被動", why: "last night 說明時間在過去，by the strong wind 指出是風吹破窗戶。窗戶是受到動作的一方，用 was broken。" },
    { q: "The movie was ___ . I almost fell asleep.", opts: ["boring", "bored", "bore", "to bore"], ans: 0, tag: "分詞當形容詞", why: "電影令人無聊，用現在分詞 boring。I was bored 才是人感到無聊。" },
    { q: "The boy ___ won the race is my cousin.", opts: ["who","whom","whose","what"], ans: 0, tag: "關係代名詞", why: "贏得比賽的是男孩。空格在 won 前面當主詞，指人用 who。whom 是受格，不能當主詞；whose 後面要接名詞；what 本身含先行詞，不能接在 The boy 後面。" },
    { q: "Can you tell me ___ ?", opts: ["where the restroom is", "where is the restroom", "the restroom where is", "where is restroom"], ans: 0, tag: "間接問句", why: "問句被放進句子裡當受詞時要改成陳述語序：where + 主詞 + 動詞。" },
    { q: "Students ___ come late will not be allowed in.", opts: ["who", "which", "whose", "whom"], ans: 0, tag: "關係代名詞主格", why: "先行詞是人（Students），關係子句裡缺主詞，所以用 who。" },
    { q: "This is the phone ___ I bought last month.", opts: ["that", "who", "whose", "where"], ans: 0, tag: "關係代名詞受格", why: "先行詞是物，在子句裡當 bought 的受詞，用 that 或 which（受格可省略）。who 指人；whose 後面要接名詞；where 指地點，但 bought 缺的是受詞。" },
    { q: "He has lived in Taichung ___ five years.", opts: ["for", "since", "from", "in"], ans: 0, tag: "for / since", why: "five years 是一段時間長度，用 for。since 要接 2021 之類的時間點。" },
    { q: "Nobody knows the reason. Can you tell me ___ the old man lives alone?", opts: ["why", "why does", "that why", "for why does"], ans: 0, tag: "名詞子句", why: "第一句提到 reason，第二句要問原因，所以用 why。Can you tell me 後面接 why the old man lives alone，保留主詞在動詞前。" },
    { q: "These photos ___ by my sister two years ago.", opts: ["were taken", "took", "are taken", "have taken"], ans: 0, tag: "被動語態", why: "照片是被拍的，複數主詞 + 過去時間，所以是 were taken。" },
    { q: "The letter ___ by my grandmother last week.", opts: ["was written", "wrote", "has written", "writes"], ans: 0, tag: "過去式被動", why: "信是被寫的，last week 是過去時間，用 was written。" },
    { q: "This is the house ___ my grandfather built.", opts: ["that","who","whose","where"], ans: 0, tag: "關係代名詞受格", why: "built 需要受詞，這裡指前面的 house。that 是關係代名詞。若用 where，後面需要完整句子。" },
    { q: "They haven't decided ___ for their trip yet.", opts: ["where to go", "where go", "where going", "where they going"], ans: 0, tag: "疑問詞 + to V", why: "疑問詞 + to + 原形動詞 可以用來代替完整的子句，where to go 等於 where they should go。" },
    { q: "The man ___ bike was stolen called the police.", opts: ["whose","who","which","that"], ans: 0, tag: "關係代名詞 whose", why: "bike 是那名男子的。whose 放在名詞 bike 前面表示所屬。" },
    { q: "I can't find the class photos. Can you tell me ___? They should be somewhere in this building.", opts: ["where the photos are","where are the photos","how old the photos are","when the photos were taken"], ans: 0, tag: "間接問句", why: "說話者在找照片的位置，用 where。放在 Can you tell me 後面，間接問句用 the photos are 的語序。另兩個完整子句分別問照片有多舊、何時拍攝，都無法回答位置。" },
    { q: "Class 903 opened the reading corner on Monday. Students ___ twenty books from it since then.", opts: ["have borrowed","has borrowed","borrowing","have borrow"], ans: 0, tag: "現在完成式", why: "since then 表從週一到現在，二十本是這段期間累積的數量。Students 是複數，用 have 加過去分詞 borrowed。has 不配複數，borrowing 缺助動詞，borrow 不是過去分詞。" },
    { q: "The hall was empty yesterday morning. By noon, thirty chairs ___ in it by two volunteers.", opts: ["were placed","placed","were placing","was placed"], ans: 0, tag: "過去式被動", why: "by two volunteers 交代放椅子的人，chairs 是被放置的，且時間在昨天。複數主詞用 were placed。placed 和 were placing 都會讓椅子變成執行動作的人；was 不配複數。" },
    { q: "Lisa gave her old guitar to her cousin because ___ was too big for her hands.", opts: ["it", "she", "they", "one"], ans: 0, tag: "代名詞指涉", why: "太大的是那把吉他，單數的物用 it。選 she 會變成「她對自己的手來說太大」；they 是複數；one 指的是另一把，不是這一把。" },
    { q: "A: Is your mother home? B: No, she ___ to the market. She isn't back yet.", opts: ["has gone", "has been", "goes", "have gone"], ans: 0, tag: "現在完成式 gone / been", why: "人去了還沒回來用 has gone to。has been to 是「去過而且已經回來」，和 isn't back yet 直接矛盾；goes 講的是習慣；have gone 主詞不一致。" },
    { q: "I ___ my aunt last Sunday, and I will see her again this Friday.", opts: ["visited", "have visited", "visit", "will visit"], ans: 0, tag: "時態判斷", why: "last Sunday 是明確的過去時間點，用過去式 visited。句中出現明確的過去時間時，不能用現在完成式。" },
  ],
  cloze: [
    {
      title: "外送 App 改變了什麼",
      passage: "Food delivery apps __1__ very popular in our town over the last few years. With a few taps on a phone, hot food can __2__ to your door in thirty minutes. But some restaurant owners are not happy. \"The app keeps part of the money from every order,\" says Mr. Wu, __3__ noodle shop has been open for twenty years. \"I have to raise my prices.\" Riders are not always happy, either. Many of them say the pay is __4__ than it was two years ago.",
      gloss: "delivery 外送",
      items: [
        { opts: ["have become","has become","become","has becoming"], ans: 0, tag: "現在完成式", why: "over the last few years 與現在的狀況連在一起。主詞 apps 是複數，用 have become。" },
        { opts: ["be delivered", "deliver", "be delivering", "delivered"], ans: 0, tag: "被動 + 助動詞", why: "can 後面接原形，而食物是「被送」，所以是 can be delivered。" },
        { opts: ["whose", "who", "which", "that"], ans: 0, tag: "關係代名詞所有格", why: "麵店是吳先生的，表示所屬，用 whose。who 後面要接動詞，不能接名詞 noodle shop。" },
        { opts: ["lower", "low", "lowest", "more low"], ans: 0, tag: "比較級", why: "有 than 用比較級；low 是單音節字，加 -er 變 lower。" }
      ]
    },
    {
      title: "被救的狗",
      passage: "Last winter, a small brown dog __1__ near the river by two high school students. The dog was thin and __2__ , and it could not walk. The students took it to an animal hospital. \"Do you know how much the treatment __3__ ?\" the doctor asked them. They didn't have enough money, so they asked their classmates for help. In two weeks, they collected eight thousand dollars. The dog, __4__ they named Lucky, now lives with one of the students.",
      gloss: "treatment 治療",
      items: [
        { opts: ["was found", "found", "has found", "finds"], ans: 0, tag: "被動語態", why: "狗是被發現的，而且句尾有 by two students，所以用過去式被動 was found。" },
        { opts: ["frightened", "frightening", "fright", "frighten"], ans: 0, tag: "分詞當形容詞", why: "狗是「感到害怕」的那一方，用過去分詞 frightened。frightening 是「令人害怕的」。" },
        { opts: ["costs", "cost it", "does it cost", "it costs"], ans: 0, tag: "間接問句", why: "Do you know how much... 是間接問句，要用陳述語序 how much the treatment costs。" },
        { opts: ["which", "who", "whose", "where"], ans: 0, tag: "關係代名詞受格", why: "逗號後這段補充狗的名字。which 指這隻狗，在 they named Lucky 裡當受詞。逗號後的補充說明不能用 that。" }
      ]
    },
    {
      title: "一則假消息",
      passage: "Last month, a photo of a huge wave __1__ on social media. The words under it said a big storm was coming to Taipei. Many people were __2__ , and some ran to buy water and bread. But the photo was actually taken several years earlier in a different place. Do you know __3__ you can check a photo like this? You can put it into an image search website. Information __4__ comes from no clear source should always be checked twice.",
      gloss: "social media 社群媒體；image search 以圖搜尋",
      items: [
        { opts: ["was shared", "shared", "has shared", "shares"], ans: 0, tag: "被動語態", why: "照片是被分享的，過去時間，所以用 was shared。" },
        { opts: ["worried", "worrying", "worry", "to worry"], ans: 0, tag: "分詞當形容詞", why: "人感到擔心用過去分詞 worried。worrying 是「令人擔心的」，用來形容事情。" },
        { opts: ["how", "how do", "that how", "what"], ans: 0, tag: "間接問句", why: "間接問句用「疑問詞 + 主詞 + 動詞」：how you can check。不能再加助動詞 do。" },
        { opts: ["that", "who", "whose", "what"], ans: 0, tag: "關係代名詞主格", why: "先行詞 Information 是物，在子句裡當主詞（comes），所以用 that 或 which。who 指人；whose 後面要接名詞；what 不能接在先行詞 Information 後面。" }
      ]
    },
    {
      title: "同學訪談",
      passage: "A: Have you been at this school __1__ three years?\nB: Yes. I came here three years ago.\nA: Which teacher __2__ you the most so far?\nB: Ms. Lin, __3__ taught me math in the seventh grade. I was really __4__ in her class at first, but she never gave up on me.\nA: That's nice. Do you know where she teaches now?\nB: In Hualien, I heard.",
      items: [
        { opts: ["for","since","at","by"], ans: 0, tag: "for + 期間", why: "three years 是一段時間，前面用 for。since 後面才是起點。" },
        { opts: ["has helped","have helped","help","is helped"], ans: 0, tag: "現在完成式", why: "問到目前為止誰幫助最多，用現在完成式 has helped。主詞 Which teacher 視為單數。" },
        { opts: ["who", "which", "whose", "whom"], ans: 0, tag: "關係代名詞主格", why: "先行詞是人（Ms. Lin），在子句裡當主詞（taught），所以用 who。which 指物；whose 後面要接名詞；whom 是受格，不能當 taught 的主詞。" },
        { opts: ["lost", "losing", "lose", "loss"], ans: 0, tag: "分詞當形容詞", why: "feel / be lost 是「感到茫然」，人用過去分詞 lost。" }
      ]
    },
    {
      title: "社區清掃志工",
      passage: "Last Saturday, I joined a street clean-up. It __1__ by a shop owner named Mr. Tsai. Thirty students brought bags and worked all morning. At noon, we put twenty bags of trash by the shop. Then we saw an old woman coming out of her house. We expected her to complain about the bags. __2__.\n\n“Thank you,” she said. “I have lived here __3__ forty years. Now I can walk to the bus stop without stepping over trash.” She invited us to have hot tea outside her house. I used to think the clean-up was just about making the street look nicer. __4__.",
      items: [
        { opts: ["was organized","organized","has organized","organizes"], ans: 0, tag: "過去式被動", why: "Last Saturday 指過去。by a shop owner 說明誰辦的，活動是被舉辦的。organized、has organized、organizes 都是主動語態，但活動不會自己辦活動；後兩者的時態也不合 Last Saturday。" },
        { opts: ["Instead, she smiled at us","However, she told us to leave","Then she moved the bags into the shop","Luckily, she did not see anyone"], ans: 0, tag: "用下文判斷反應", why: "前面說我們以為她會抱怨；下一段她卻說謝謝，還邀請喝茶。Instead, she smiled at us 表達相反的反應。told us to leave 和邀請喝茶不相容。" },
        { opts: ["for","since","during","from"], ans: 0, tag: "完成式與期間", why: "她說自己住在這裡已經四十年。forty years 是持續了多久，用 for。since 必須接起點，例如搬進來的那一年，不能直接接 forty years。" },
        { opts: ["Now I know it can also help people get around","Next time I will only clean the area by the shop","Now I know the woman does not like hot tea","Next time we can leave the trash at the bus stop"], ans: 0, tag: "概括作者的新理解", why: "作者原以為只要讓街道好看一點。居民說現在去站牌不用跨過垃圾，顯示清理也方便通行，正是作者新增的理解。" }
      ]
    }
  ],
  reading: [
    {
      title: "校園問卷結果",
      passage: "Survey: How do ninth graders in our school study English?\n(312 students answered)\n\nWatching shows with English subtitles — 41%\nUsing a cellphone app — 27%\nGoing to a cram school — 19%\nReading English stories — 9%\nOther — 4%\n\nTwo comments from students:\n\"I have used three apps this year. The one I like best tests me with ten words a day. It takes five minutes, so I never skip it.\" — a boy in Class 9-3\n\"My cram school teacher gives us a reading test every week. The tests are tiring, but my reading speed has gotten much faster since September.\" — a girl in Class 9-7",
      gloss: "subtitles 字幕；cram school 補習班",
      items: [
        { q: "What is true about the survey?", opts: ["Watching shows with subtitles was the most common answer.","Apps were more common than shows with subtitles.","Over half of the students chose shows with subtitles.","Reading English stories was more common than going to a cram school."], ans: 0, tag: "讀圖表", why: "有字幕節目獲 41%，是最高的一項但沒有超過一半。App 是 27%，低於 41%；閱讀故事 9%，也低於補習的 19%。" },
        { q: "Why does the boy in Class 9-3 never skip the app?", opts: ["Because it only takes five minutes.","Because it is free.","Because his teacher checks it.","Because it teaches him ten grammar rules a day."], ans: 0, tag: "理解原因", why: "It takes five minutes, so I never skip it，so 前面就是理由。free、his teacher checks it 文中都沒提；ten grammar rules 也不對，app 每天考的是十個單字。" },
        { q: "What has happened to the girl in Class 9-7 since September?", opts: ["She reads faster than before.", "She stopped going to the cram school.", "She started using an app.", "She got tired of English."], ans: 0, tag: "現在完成式理解", why: "my reading speed has gotten much faster since September。現在完成式表示「從九月到現在的變化」。" }
      ]
    },
    {
      title: "燈怎麼提早熄了？",
      passage: "Our school’s Science Day is next week. A group of ninth graders made a board about people who solved small problems before they became big ones.\n\nOne story is about a girl named Lena. She made a program to turn off classroom lights after everyone left. Her brother held the door open during a test. The lights went off even though he was still in the room. “At school, people always close the door,” a friend said. Lena wrote down when the program failed.\n\nA month later the problem happened again during a class show. This time, the door was kept open so visitors could come in. Lena read her note and knew which part of the program to change.",
      items: [
        { q: "Why did Lena write a note during the test?", opts: ["To remember when the lights went off too soon.","To tell people to leave the door open.","To remind her brother to turn off the lights.","To prepare a speech for Science Day."], ans: 0, tag: "從事件推論行為目的", why: "哥哥還在教室裡，燈卻熄了。她記下程式在哪種情況下失靈。她沒有要人把門開著，也不是提醒哥哥關燈或準備科學日演講。" },
        { q: "What did Lena’s friend assume?", opts: ["People would close the door in real use.","No visitors would come to school.","The light could never be turned off.","Lena’s brother would write a new program."], ans: 0, tag: "辨識人物假設", why: "朋友說在學校大家總會關門，表示他不認為測試時的情形會出現在實際使用中。" },
        { q: "Which would be the best title for Lena’s story?", opts: ["A Small Note That Helped Later","The Best Way to Plan a Class Show","Two Ways to Save Money on Lights","The Day Lena Lost Her Program"], ans: 0, tag: "用中心主旨選標題", why: "先記錄失靈條件，後來遇到同樣情況就知道要改哪裡。標題要能概括這兩個段落。文中沒談怎麼規劃班級表演或省電費，Lena 也沒有弄丟程式。" }
      ]
    },
    {
      title: "網購退貨規定",
      passage: "ShopFast — Return Rules (For this practice text)\n\n1. Most items can be returned within seven days after they are received.\n2. The item must not be used, and the box must be kept.\n3. Food, drinks, and underwear cannot be returned.\n4. If the item was broken when it arrived, take a photo first. We will pay for the shipping.\n5. If you simply changed your mind, you must pay $80 for shipping.\n6. Money will be returned to you within fourteen days after we get the item.\n\nOur service line is open from 9 a.m. to 6 p.m., Monday to Friday.",
      items: [
        { q: "Ken bought a jacket. It arrived today, but he doesn't like the color. What must he do if he returns it?", opts: ["Pay the shipping cost himself.", "Send ShopFast a photo of the jacket first.", "Wait seven days before he sends it back.", "Nothing — ShopFast will pay the shipping."], ans: 0, tag: "條件判讀", why: "不喜歡顏色屬於第 5 條的 changed your mind，運費要自己付。第 4 條由店家付運費，只適用於「收到時就是壞的」，而且才需要先拍照。第 1 條的七天是可退貨的期限，不是必須等待的時間。" },
        { q: "Which item can NOT be returned?", opts: ["A box of cookies.", "A pair of shoes.", "A school bag.", "A water bottle."], ans: 0, tag: "找細節", why: "第 3 條寫食物不能退，餅乾是食物。另外三樣都不在禁止清單上。" },
        { q: "When can a customer expect the money back, according to ShopFast?", opts: ["Up to fourteen days after ShopFast gets the item.", "Up to fourteen days after the order is placed.", "Up to seven days after the item arrives at his home.", "Up to seven days after he sends the item back."], ans: 0, tag: "數字細節", why: "第 6 條的起算點是店家收到退貨，不是下訂或收到商品的那天。四個選項天數與起算點各不相同，要同時看對兩個才選得對。七天是第 1 條可退貨的期限，和退款無關。" }
      ]
    },
    {
      title: "一則簡短的訊息",
      passage: "On Monday, Min wrote “OK” in a message to his new teammate, Lina. Lina did not send her part of the report that night. “I thought you were mad at me,” she said the next day. Min explained that he only wanted to say “I got your message.”\n\nOn Tuesday, their teacher gave the class the same short message with and without a smiling face. The students did not all read it in the same way. Some said the picture made it feel warmer. Others said it made no difference.\n\nOn Friday, Min needed to know whether Lina could come to a meeting. He started to send a small picture of a clock. Then he stopped. Instead, he wrote, “Can we meet at four? Please tell me if you need a different time.”",
      items: [
        { q: "Why did Lina wait to send her part of the report?", opts: ["She read Min’s “OK” as a sign he was angry.","Her teacher told her to stop working.","She wanted to meet Min at four before sending it.","Min never got her first message."], ans: 0, tag: "區分意圖與理解", why: "Lina 說她以為 Min 生氣；Min 實際上只想表示收到訊息。" },
        { q: "What did the class activity show?", opts: ["A picture did not change the message for every reader.","Every student liked the text without the picture.","A smiling face always made the text feel warmer.","The students could not read the text without help."], ans: 0, tag: "統整不同反應", why: "有些人覺得加圖更親切，有些人覺得沒差。不能把其中一組的看法套在全班。" },
        { q: "Why does Min most likely use words at the end?", opts: ["He wants Lina to know exactly what he is asking.","He wants to show Lina how a clock works.","He hopes Lina will finish the report by four.","He forgot what a clock picture looked like."], ans: 0, tag: "從選擇推敲目的", why: "前一次 Lina 把簡短 OK 解讀成生氣。結尾 Min 捨棄時鐘圖，改寫成四點能否見面的明確問句，並要求她回覆，顯示他想把問題說清楚。" }
      ]
    },
    {
      title: "二手制服銀行",
      passage: "At our school, there is a small room called the \"Uniform Bank.\" It was started three years ago by a group of graduating students who didn't want to throw away their old uniforms. Families can donate uniforms that are too small, and other families can take what they need for free. Mrs. Deng, the teacher who runs the room, says more than two hundred uniforms have been donated so far this year. \"Some families have saved thousands of dollars,\" she said. \"A new school uniform here costs almost two thousand dollars for a full set.\" The room is open every Wednesday after school. Students who want to help can also join the folding team, which sorts the clothes by size every month.",
      gloss: "donate 捐贈；sort 分類",
      items: [
        { q: "Mrs. Deng says some families have saved thousands of dollars. Which fact in the text best supports this?", opts: ["A full set of new uniforms costs almost two thousand dollars.","The room was started three years ago by a group of graduating students.","The clothes are sorted by size once a month.","The room opens on Wednesdays after school."], ans: 0, tag: "評估證據", why: "要證明「省下數千元」，得知道原本要花多少。文中只有「一整套新制服將近兩千元」這個價格可以支持這句話。開了幾年、整理方式和開放時間都與省下多少錢無關。" },
        { q: "Ling is in the seventh grade, and her uniform is now too small. What does the text say she can do?", opts: ["Donate it and take a bigger one for free.", "Sell it to the Uniform Bank for a small price.", "Trade it only with students in her own class.", "Pay almost two thousand dollars for a new set."], ans: 0, tag: "綜合兩項線索", why: "文章有兩句要合起來讀：families can donate uniforms that are too small，以及 other families can take what they need for free。兩句合起來就是捐出太小的、免費拿需要的。文中沒有提到賣錢或限定同班交換。" },
        { q: "Why is the folding team's work useful to a family looking for a uniform?", opts: ["The clothes are sorted by size, so the right one is easier to find.","The team makes new uniforms for the school.","The team opens the room on Monday and Friday, so families can come more often.","The team gives each family two thousand dollars."], ans: 0, tag: "從事件推論行為目的", why: "文章說 folding team 每月依尺寸整理衣服。對要找制服的家庭來說，衣服先按尺寸分好就比較容易找到合身的。製作新制服、另外開放時間、發錢都不是文中提到的工作。" }
      ]
    }
  ]
};

module.exports.phrase.push(...[
  {
    "opts": [
      "off",
      "on",
      "up",
      "out"
    ],
    "ans": 0,
    "tag": "put off",
    "why": "原定行程延到星期五，put off 是延期。這裡用被動語態 was put off。put on 是穿上或上演，put up 是張貼或搭建，put out 是熄滅，都不是延期。",
    "q": "The school trip was put ___ until Friday because of the heavy rain."
  },
  {
    "opts": [
      "by",
      "in",
      "at",
      "on"
    ],
    "ans": 1,
    "tag": "keep in touch with",
    "why": "搬走後仍有聯絡，說 keep in touch with。in 放在 touch 前面，with 後面才接人。by、at、on 都不和 keep…touch 搭配。",
    "q": "I have kept ___ touch with my old classmates since I moved away."
  }
]);

module.exports.cloze.push(...[
  {
    "title": "圖書館裡的紙條",
    "passage": "For three weeks now, small notes __1__ inside our library books. Each note gives a hint about the story. Yesterday I found one in a book about a boy __2__ lives on a boat. “Don't trust the map,” it said. The note made me feel __3__. I read the whole book that night. Today I asked the librarian __4__. She smiled and gave me a blank piece of paper. “Why don't you write the next one?”",
    "items": [
      {
        "opts": [
          "have found",
          "have been found",
          "will find",
          "are finding"
        ],
        "ans": 1,
        "tag": "完成式與被動",
        "why": "三週來陸續有人發現紙條。主詞是被找到的紙條，用 have been found。"
      },
      {
        "opts": [
          "who",
          "what",
          "whose",
          "which"
        ],
        "ans": 0,
        "tag": "關係代名詞",
        "why": "住在船上的是男孩。空格要代替男孩當 lives 的主詞，所以選 who。what 不能接在先行詞後面；whose 後面要接名詞；which 指物，不用來指 a boy。"
      },
      {
        "opts": [
          "interested",
          "interesting",
          "interests",
          "interest"
        ],
        "ans": 0,
        "tag": "分詞形容詞",
        "why": "我對這個故事有興趣，所以用 feel interested。interesting 描述引起興趣的事物。"
      },
      {
        "opts": [
          "who writing the notes",
          "who wrote the notes",
          "who the notes wrote",
          "whose notes wrote"
        ],
        "ans": 1,
        "tag": "名詞子句",
        "why": "問的是「誰寫紙條」，who 自己就是主詞，後面直接接 wrote。the notes 是被寫的東西。"
      }
    ]
  }
]);

module.exports.reading.push(...[
  {
    "title": "校園新聞更正",
    "passage": "SCHOOL NEWS • Monday\n“Since the school opened a second bike parking area in March, the number of students who ride to school has doubled. In February we counted 40 bikes in the old area. In April we counted 80 in the new one.”\n\nTuesday • A letter from Lin\nI helped with both counts. In February, another 35 bikes were parked by the gym. In April, the old area was empty and five bikes were still by the gym. We counted all three places at noon on each of the two days. Every bike belonged to a different student.\n\nWednesday • Editor's note\nThank you, Lin. We'll change our headline.",
      gloss: "headline 標題",
    "items": [
      {
        "opts": [
          "40.",
          "80.",
          "85.",
          "75."
        ],
        "ans": 3,
        "tag": "補足遺漏",
        "why": "二月舊區 40 輛，體育館旁還有 35 輛。原報導只算了其中一處。",
        "q": "How many student bikes were there in February in all?"
      },
      {
        "opts": [
          "Lin counted the same students twice.",
          "The new area opened in April.",
          "The report compared only part of each day's count.",
          "The two counts took place at different times of day."
        ],
        "ans": 2,
        "tag": "評估證據",
        "why": "兩天都是中午清點，問題出在只拿舊區的 40 和新區的 80 比，漏掉體育館旁的車。",
        "q": "Why did the editor agree to change the headline?"
      },
      {
        "opts": [
          "Ten More Student Bikes in April Than in February",
          "New Parking Area Brings 40 More Students to School by Bike",
          "Only Five Students Still Ride to School",
          "School Loses Half Its Bikes in Two Months"
        ],
        "ans": 0,
        "tag": "選擇標題",
        "why": "二月是 40＋35＝75 輛，四月是 80＋5＝85 輛。兩次相差十輛。兩次盤點只能支持數量差異，不能推出新停車區吸引了四十個新騎士。",
        "q": "Which new headline best fits the two counts?"
      }
    ]
  }
]);

module.exports.phrase.push({"q": "The walls of the room were covered ___ photos of old Taipei.", "opts": ["with", "into", "for", "along"], "ans": 0, "tag": "be covered with", "why": "牆上貼滿照片，用 covered with。with 後面是覆蓋在表面的東西。into、for、along 都不和 be covered 搭配表示覆蓋。"});
module.exports.phrase.push({"q": "I've been a member of the team ___ last September.", "opts": ["since", "for", "during", "until"], "ans": 0, "tag": "since", "why": "去年九月是起點。從那時一直到現在用 since，若寫一段時間才用 for。"});
module.exports.grammar.push({"q": "Do you know where ___ after school every Friday?", "opts": ["Tom goes", "does Tom go", "Tom go", "goes Tom"], "ans": 0, "tag": "間接問句", "why": "把問題放進 Do you know 後，裡面排成 Tom goes。不要再倒裝一次。"});
module.exports.grammar.push({"q": "The letters ___ yesterday, so you should get them soon.", "opts": ["were sent", "was sent", "are sending", "sent"], "ans": 0, "tag": "被動語態", "why": "信是被寄出的。昨天用過去式，letters 是複數，所以用 were sent。"});

module.exports.cloze.push({
  "title": "失物箱外的一張照片",
  "passage": "Our school’s Lost and Found box __1__ by a teacher every Friday afternoon. It is full of water bottles by the end of each week. To help students find their bottles, we put a picture of every bottle on the school’s website. We thought students would come quickly. __2__. Several students told us their bottles looked just like the ones in the pictures, but they could not tell which ones were theirs.\n\nThen a teacher asked, “What can the students tell you about their bottles that you can’t see in the pictures?” We decided to ask for __3__. A student said there was a small star under the bottom of his bottle. We checked the bottoms of two bottles that looked the same. Only one had the star.\n\nSince then, pictures have helped us find possible matches, and a small detail has helped us make the final choice. __4__.",
  "items": [
    {
      "opts": [
        "is checked",
        "checks",
        "was checking",
        "has checked"
      ],
      "ans": 0,
      "tag": "被動語態",
      "why": "主詞 box 是被檢查的對象，by a teacher 指執行者。every Friday afternoon 是固定習慣，用現在式被動 is checked。"
    },
    {
      "opts": [
        "But the pictures did not solve the whole problem",
        "So every student found the right bottle in seconds",
        "Then we took the website down that morning",
        "The teacher said there were no bottles left"
      ],
      "ans": 0,
      "tag": "前後段落連貫",
      "why": "原先預期看照片就能找回水壺，下句卻說外觀相同看不出是誰的。因此轉折應指出照片尚未解決整個問題。"
    },
    {
      "opts": [
        "a detail that did not show in the picture",
        "the name of the website",
        "the price of a new bottle",
        "a bigger photo of the same side"
      ],
      "ans": 0,
      "tag": "以提議和例子推論",
      "why": "老師問的是照片沒拍到的資訊。接著用瓶底小星星辨識兩個相像的瓶子，證實所需的是一條看不到的特徵。"
    },
    {
      "opts": [
        "Both steps matter when two things look the same",
        "Students should stop telling us about their bottles",
        "A photograph alone is always enough",
        "We must take fewer pictures next year"
      ],
      "ans": 0,
      "tag": "文章結尾",
      "why": "前一句列出兩步：照片找可能的瓶子，隱藏特徵做最後確認。當外觀相同，兩步都有用途；照片 alone 不夠。"
    }
  ]
});

module.exports.reading.push({
  "title": "安靜角落的新規則",
  "passage": "Last term our library opened a quiet corner with eight seats. At first, anyone who saw a free seat could sit there. Many students said that they often left because the corner was full at lunch.\n\nThe library tried a new rule. Six seats could be booked in the morning. The other two were left open for anyone who arrived without booking.\n\nA week later, Kai wrote: “On Tuesday, two students who booked seats earlier did not come. No one could take their seats. At the same time, the two open seats were full.”\n\nAfter reading Kai’s note, the library kept the six bookable seats but added a time limit. A booked seat becomes open to everyone if no one takes it in the first ten minutes of lunch.",
  "gloss": "book 預約；time limit 時限",
  "items": [
    {
      "q": "Why did the library first keep two seats open?",
      "opts": [
        "To leave a place for students without a booking.",
        "To leave the corner empty at lunch.",
        "To give students more time to make a booking in the morning.",
        "To keep two chairs for the library workers."
      ],
      "ans": 0,
      "tag": "理解規則的目的",
      "why": "第二段說兩席留給 arrived without booking 的人。原則是六席保留、兩席臨時使用，因此保留未預約者的機會。"
    },
    {
      "q": "What problem did Kai point out?",
      "opts": [
        "Some empty seats could not be used by waiting students.",
        "Students with bookings could not enter the library in the morning.",
        "The two open seats were empty all afternoon.",
        "More than eight seats were booked on Tuesday."
      ],
      "ans": 0,
      "tag": "綜合兩項線索",
      "why": "兩個預約者沒來，座位空著，其他人不能坐。同時可直接使用的兩席已滿，問題是明明有空位卻無法使用。"
    },
    {
      "q": "Which is true under the final rule?",
      "opts": [
        "A seat may open up if the person who booked it is late.",
        "All seats have to be booked before lunch.",
        "Two seats may be booked, and six are left open.",
        "A booked seat stays empty for its owner until the end of lunch."
      ],
      "ans": 0,
      "tag": "規則改變與判斷",
      "why": "文件最後把未入座的保留期限制成午餐開始後十分鐘。因此遲到超過這段時間，座位可能改為開放。"
    }
  ]
});

module.exports.cloze.push({
  "title": "留言寫的是哪張照片？",
  "passage": "At our school’s photo show, visitors could leave notes about the pictures. At first we only asked them to write their names and a comment. Many people wrote kind words, but the artists did not know __1__. One note said, “The shadow on the wall is my favorite part.” We had three pictures with shadows.\n\nThe next morning, each picture __2__ a number by the art teacher. The notes now had a short line at the top: “Picture number: ____.” We left the rest of the note blank so people could write as much as they wanted.\n\nLater, we gave a note to a photographer. It simply said, “I like the light.” Unlike on the first day, __3__. The note had the number 12 at the top. The photographer knew it was about the lamp in her picture. __4__.",
  "items": [
    {
      "opts": [
        "which picture each note was about",
        "when the show was open",
        "how many names were on the wall",
        "why the art teacher gave every picture a number"
      ],
      "ans": 0,
      "tag": "間接問句與情境",
      "why": "紙條有姓名和留言，卻沒有照片編號。三張照片都出現影子，只看 the shadow on the wall 無法知道是哪一張。"
    },
    {
      "opts": [
        "was given",
        "gave",
        "has given",
        "gives"
      ],
      "ans": 0,
      "tag": "過去式被動",
      "why": "號碼是老師替每張照片編的。each picture 是接受號碼的一方，且事情發生在隔天早上，用 was given。"
    },
    {
      "opts": [
        "the artist could connect the note to one picture",
        "the artists had to guess who wrote the words",
        "the note talked about all three shadows",
        "the teacher took the numbers down before lunch"
      ],
      "ans": 0,
      "tag": "跨段比較",
      "why": "這張短紙條有照片編號 12，攝影師可以把留言對回自己的照片。第一天的紙條雖有姓名和留言，但沒有照片編號。guess who wrote the words 和 Unlike 帶出的改善相反；all three shadows 不符紙條只寫 I like the light；紙條仍標 12，編號沒被拿掉。"
    },
    {
      "opts": [
        "One small piece of information made a short note more useful",
        "Visitors stopped writing short notes after that",
        "The art teacher had to change the pictures for the next show",
        "The number made the lamp brighter in the picture"
      ],
      "ans": 0,
      "tag": "結尾主旨",
      "why": "留言本身仍很短，但有照片號碼就可以對回是哪張。重要的是補了一項能辨認作品的資訊。文中沒說訪客從此不寫留言、美術老師換了照片，或號碼讓畫裡的燈變亮。"
    }
  ]
});

module.exports.reading.push({
  "title": "哪一場線上讀書會可以加入？",
  "passage": "THE BOOK CLUB · Choose one session.\n\nA · Monday, 6:00–6:30 · You may listen without speaking. Finish Chapter 1 first.\nB · Tuesday, 7:00–7:40 · Bring one question and expect to speak. Finish Chapters 1 and 2.\nC · Wednesday, 6:30–7:00 · You may listen without speaking. Finish Chapters 1 and 2.\n\nA student can change sessions only before the session they chose starts.\n\nJen: I’ve finished Chapter 1. I can read Chapter 2 on Tuesday night. I can join on Monday or Wednesday, but I cannot speak during the meeting.",
  "gloss": "session 場次；chapter 章節",
  "items": [
    {
      "q": "Which sessions can Jen choose if she finishes Chapter 2 on Tuesday night and can only listen?",
      "opts": [
        "A and C.",
        "B and C.",
        "A and B.",
        "All three."
      ],
      "ans": 0,
      "tag": "合併閱讀進度、日期與口頭參與",
      "why": "週一已讀完第 1 章，可旁聽 A。週二晚讀完第 2 章後，週三也可旁聽 C。B 要週二出席並發言，兩項都不合。"
    },
    {
      "q": "Jen chooses A and attends the Monday session. Which statement follows the club rules?",
      "opts": [
        "The Monday session is the only session she can attend that week.",
        "She can switch to C on Tuesday night.",
        "She must join B if she reads Chapter 2.",
        "She can also join C on Wednesday because she will finish Chapter 2 on Tuesday."
      ],
      "ans": 0,
      "tag": "使用時限規則",
      "why": "規定每人選一場，而且只能在原場次開始前更換。Jen 已參加週一場，改成週三的期限已過，即使她週二讀完第二章也一樣。"
    },
    {
      "q": "What is the difference between B and C?",
      "opts": [
        "Only B asks students to speak.",
        "Only C requires Chapter 2.",
        "Only B is in the evening.",
        "Only C asks students to finish Chapter 1."
      ],
      "ans": 0,
      "tag": "比較相同與不同欄位",
      "why": "B、C 都需要讀完前兩章，也是晚上。差別在 B 要準備問題並講話，C 可以只聽。"
    }
  ]
});

module.exports.reading.push({
  "title": "錯貼的海報 QR 碼",
  "passage": "MONDAY POSTER\n“See the new play on May 20. Scan the square code for seats.”\n\nTUESDAY MESSAGE FROM THE SCHOOL\n“The code on Monday’s posters opens the page for an older play. There are two shows of the new play on May 20. The first one, at 1:00, is full. The second one starts at 3:00. There are still seats for that show.”\n\nWEDNESDAY UPDATE\n“New codes are on all posters by the office. The posters in the gym still have Monday’s code. If you booked for the older play by mistake, write to us with the email you used.”",
  "gloss": "scan 掃描；book 預訂",
  "items": [
    {
      "q": "What happens if a student scans a poster in the gym on Wednesday?",
      "opts": [
        "It opens the page for an older play.",
        "It books a seat for the 3:00 show on May 20.",
        "It shows only the 1:00 show.",
        "It sends an email to the office."
      ],
      "ans": 0,
      "tag": "追蹤更新影響範圍",
      "why": "週三說辦公室旁已換碼，但體育館還留著週一的碼。週二說明該碼會通往較舊的劇場頁面。books a seat for the 3:00 show、shows only the 1:00 show 都是新劇的場次，舊碼連不到；sends an email 是訂錯的人自己寫信，不是掃碼的結果。"
    },
    {
      "q": "What should someone do if they booked the older play by mistake?",
      "opts": [
        "Write to the school with the email used to book.",
        "Scan the new code by the office and book the 1:00 show.",
        "Take down the posters in the gym.",
        "Send a photo of their seats."
      ],
      "ans": 0,
      "tag": "把公告規則用在個案",
      "why": "最後一段明說寫信給校方，並附上訂位時用的電郵。沒有要求照片或重新訂滿場的場次。1:00 場已滿，改訂 1:00 行不通；Take down the posters、Send a photo 都不是校方的指示。"
    },
    {
      "q": "Which statement is supported by the messages?",
      "opts": [
        "On Tuesday, a new-play seat was still available at 3:00.",
        "Both new-play shows were full on Tuesday.",
        "On Wednesday, every poster had already been fixed.",
        "The older play also takes place on May 20."
      ],
      "ans": 0,
      "tag": "區分日期、場次與更正狀態",
      "why": "週二明說 3:00 還有位置。週三體育館的舊碼仍未換，至於舊劇演出日期，公告沒有提供。"
    }
  ]
});

module.exports.phrase.push({
  "q": "A: Did the science fair happen today? B: No. It was ___ until next Wednesday. Too many teams were still getting ready.",
  "opts": [
    "put off",
    "put away",
    "cut up",
    "filled in"
  ],
  "ans": 0,
  "tag": "put off",
  "why": "活動還會舉行，只是延到下週三，所以用 put off。put away 是把東西收好，fill in 可指填寫表格，cut up 是切成小塊，三者都無法表達活動改期。"
});

module.exports.grammar.push({
  "q": "Two photos are on the wall. The one ___ last winter shows a river with ice on it.",
  "opts": [
    "taken",
    "taking",
    "took",
    "takes"
  ],
  "ans": 0,
  "tag": "過去分詞修飾名詞",
  "why": "the one 指其中一張照片。照片被拍，用過去分詞 taken 修飾它；完整寫法是 the one that was taken last winter。"
});

// ---- 新增一批（補足長回合題量）：4 片語、1 文法 ----
module.exports.phrase.push(...[
  {
    "q": "We all thought the box was empty, so we were surprised ___ how heavy it was.",
    "opts": ["at", "with", "for", "to"],
    "ans": 0,
    "tag": "be surprised at",
    "why": "搬起來才發現和原本以為的不一樣，讓人意外的是「箱子有多重」這件事，be surprised at 後面接使人意外的內容。with 是 be pleased with 的搭配，for 用在 be sorry for，to 是 be used to 的用法。"
  },
  {
    "q": "Ms. Ho moved to Tainan last year, but we still keep in ___ with her by email.",
    "opts": ["touch", "mind", "hand", "time"],
    "ans": 0,
    "tag": "keep in touch with",
    "why": "她人已經搬走，但雙方還用 email 往來，keep in touch with 就是保持聯絡。keep in mind 是把事情記在心裡，講的不是人與人的往來。"
  },
  {
    "q": "The sports meet was moved indoors, so it will take ___ in the gym this Saturday.",
    "opts": ["place", "part", "care", "turns"],
    "ans": 0,
    "tag": "take place",
    "why": "主詞 it 指運動會這個活動本身，活動「舉行」用 take place，後面接地點。take part in 的主詞是參加的人，不是活動，所以不能用在這裡。"
  },
  {
    "q": "Ken got up at five every morning last summer, so he is used ___ early now.",
    "opts": ["to getting up", "to get up", "getting up", "get up"],
    "ans": 0,
    "tag": "be used to V-ing",
    "why": "整個夏天每天五點起床，所以他現在已經「習慣」早起，be used to 後面接 V-ing。used to + 原形是以前常做、現在不做了，和句子說的 now 相反。"
  }
]);

module.exports.grammar.push(...[
  {
    "q": "Ben has never used this machine before, so he asked the teacher ___ it on.",
    "opts": ["how to turn", "how he turns", "how does he turn", "how turning"],
    "ans": 0,
    "tag": "疑問詞 + to V",
    "why": "他沒用過，要問的是操作的方法，疑問詞 + to V 可以把「該怎麼做」當成一個受詞：how to turn it on。how does he turn 是直接問句的語序，接在 asked 後面不合文法。"
  }
]);

module.exports.cloze.push(...[
  {
    "title": "換了位置的回收桶",
    "passage": "For two years the paper bin __1__ next to the back door. Last month it was moved to the hallway, and since then it has been full every Friday.\n\nSome students say the hallway bin is used more because it is easier to find. Our teacher is more careful. She asked us __2__ the move was really the reason.\n\nIn October the art class started a poster project, __3__ uses a lot of paper. That class ends this week.\n\nIf the bin is still full next Friday, we will mark it as full on our record. __4__, we will mark it as not full. One Friday alone cannot tell us why more paper went into the bin.",
    "gloss": "hallway 走廊；project 專題",
    "items": [
      {
        "opts": ["stood", "has stood", "stands", "is standing"],
        "ans": 0,
        "tag": "時態判斷",
        "why": "下一句說上個月已經被搬到走廊，所以「在後門旁邊」是結束了的狀態，用過去式 stood。has stood 表示到現在都還在那裡，和被搬走互相矛盾。"
      },
      {
        "opts": ["whether", "that", "what", "because"],
        "ans": 0,
        "tag": "間接問句與情境",
        "why": "老師沒有下結論，而是要大家去確認是不是這個原因，這種「是不是」用 whether 引導間接問句，後面維持主詞在前的語序。ask 後面不能直接接 that 子句來表達這個疑問。"
      },
      {
        "opts": ["which", "who", "whose", "what"],
        "ans": 0,
        "tag": "關係代名詞主格",
        "why": "先行詞是前面的海報專題，這裡接著補充它「很耗紙」的性質，用關係代名詞 which 當主格。who 用在人，whose 表所有，what 不能接在名詞後面當關係代名詞。"
      },
      {
        "opts": ["If not", "If so", "Even so", "So far"],
        "ans": 0,
        "tag": "條件判讀",
        "why": "If not 指「如果紙箱沒有滿」，這時就記下 not full。If so 指「如果紙箱滿了」，已由前一句交代。兩種紀錄都是觀察，還要有更多資料才能說明原因。"
      }
    ]
  }
]);

module.exports.reading.push(...[
  {
    "title": "澆水實驗的結論",
    "passage": "CLASS SCIENCE BOARD\n\nMei's report: \"Plant B grew taller because I gave it more water.\"\n\nWhat Mei did:\nPlant A - 100 ml of water a day, on the shelf by the window\nPlant B - 200 ml of water a day, on the shelf by the window\nBoth plants were bought on the same day and were put in the same kind of soil.\nTwo weeks later: Plant A is 12 cm tall. Plant B is 19 cm tall.\n\nTeacher's note: \"Your record is clear, and the two plants were kept in the same place. One thing still worries me. You watered Plant B in the morning and Plant A at night, and plants use water differently at those two times. The amount is not the only difference between them.\"",
    "gloss": "soil 土壤；amount 分量",
    "items": [
      {
        "q": "How much taller is Plant B than Plant A after two weeks?",
        "opts": ["Seven centimeters.", "Five centimeters.", "Twelve centimeters.", "Nineteen centimeters."],
        "ans": 0,
        "tag": "數字細節",
        "why": "兩週後 A 是 12 公分、B 是 19 公分，差距要自己相減，19 減 12 等於 7。12 和 19 是兩盆各自的高度，不是兩盆的差距。"
      },
      {
        "q": "According to the teacher, why can't Mei be sure about her reason yet?",
        "opts": ["The two plants were not watered at the same time of day.","The two plants were kept in different places.","The two plants were bought on different days.","Mei did not write down how tall the two plants were after two weeks."],
        "ans": 0,
        "tag": "評估證據",
        "why": "老師明講紀錄清楚、兩盆放在同一個地方，文章也寫同一天買、用同一種土，所以其他三個說法都被文章否定。她指出的問題只有一個：澆水的時間不同，水量不是唯一的差別。"
      },
      {
        "q": "What should Mei change so that her next report tests the water amount only?",
        "opts": ["Water both plants at the same time of day.", "Move one of the plants away from the window.", "Give both plants exactly the same amount of water.", "Buy the two new plants on different days."],
        "ans": 0,
        "tag": "理解原因",
        "why": "要證明差別來自水量，就得讓其他條件一致，所以先把澆水時間統一。給一樣的水量反而測不出水量的影響；把一盆移走或改成不同天買，都是多製造一個新的差別。"
      }
    ]
  },
  {
    "title": "同一張照片，三種看法",
    "passage": "The yearbook team put one photo on the class board: the back row of the choir, taken from behind the stage.\n\nAnn: \"Finally. People always shoot us from the front, and from there the back row is just a line of heads. In this one you can see our faces.\"\n\nBen: \"I stood in the front row that day, so I am not in this photo at all. Is there another one from that afternoon?\"\n\nCho: \"The angle is good, but the light comes from behind the choir, so the left half is too dark to print. The one taken from the side is brighter.\"",
    "gloss": "yearbook 畢業紀念冊；choir 合唱團；angle 角度",
    "items": [
      {
        "q": "Why is Ann pleased with this photo?",
        "opts": ["It shows the faces of the students in the back row.","It was taken from the front, so the back row is easy to see.","It is brighter than the other photos.","It shows Ben and the other students in the front row."],
        "ans": 0,
        "tag": "綜合兩項線索",
        "why": "合併 Ann 的兩句話：平常從正面拍，後排只看到一排頭；這張才看得到臉。從正面拍是她抱怨的拍法，亮度是 Cho 提的，Ben 也說自己不在照片裡。"
      },
      {
        "q": "What does Ben's question show that he believes?",
        "opts": ["More photos were taken that afternoon.", "He was standing in the back row that day.", "The team left him out of the photo on purpose.", "The photo on the board is too dark to print."],
        "ans": 0,
        "tag": "辨識人物假設",
        "why": "他問「那天下午還有沒有別張」，表示他認為當天不只拍了這一張，才會有別張可找。他自己說站在前排；文章沒有任何刻意排除他的說法；太暗是 Cho 的意見。"
      },
      {
        "q": "Ann and Cho write about the same photo. How are their comments different?",
        "opts": ["Ann is happy with the angle, while Cho says the light spoils it.", "Ann wants a bigger print, while Cho wants a new photo.", "Ann talks about the light, while Cho talks about the angle.", "Ann and Cho both ask for the side photo to be used."],
        "ans": 0,
        "tag": "統整不同反應",
        "why": "兩人都認可這個角度，但 Cho 多指出逆光讓左半邊太暗。選項把兩人談的項目對調的說法不對；Ann 從頭到尾沒有要求放大，也沒有要求換照片。"
      }
    ]
  },
  {
    "title": "最後一次練習",
    "passage": "Our band has practiced in Room 12 for three years. Last week we were told that the room will be used for storage, so Friday was our last practice there.\n\nWe thought it would be a sad evening. Someone brought a camera. We played the first song we ever learned, and it sounded terrible. We had not played it since we were in the seventh grade.\n\nThen Mr. Ko, who has taught in that room since it opened, came in with a box. Inside were the name cards of every band that had used Room 12. He asked us to add ours.\n\nWalking home, I noticed that I was not thinking about the room at all. I was thinking about who would be in next year's band.",
    "gloss": "storage 倉庫、置物；name card 名牌",
    "items": [
      {
        "q": "Why did the first song sound terrible?",
        "opts": ["The band had not played it for years.", "The camera made the players nervous.", "The room was already full of storage boxes.", "Mr. Ko walked in while they were playing it."],
        "ans": 0,
        "tag": "完成式與期間",
        "why": "文章說他們從七年級以後就沒再彈過這首，隔了這麼久當然生疏。相機只是有人帶來，沒說影響演奏；雜物是之後才要搬進來；Mr. Ko 是他們彈完才進來。"
      },
      {
        "q": "What does the last paragraph show about the writer?",
        "opts": ["The writer has started to care more about the band than the room.","The writer has decided to leave the band next year.","The writer is angry that the room was taken away.","The writer is sad because the band will not practice in Room 12 again."],
        "ans": 0,
        "tag": "概括作者的新理解",
        "why": "走路回家時作者沒在想那個房間，想的是明年樂團會有誰，重心已從場地移到人。文章沒提退團，也沒寫作者為失去教室難過或生氣。The writer has decided to leave the band 沒有根據；angry、sad 兩項也和作者「根本沒在想那個房間」相反。"
      },
      {
        "q": "Which is the best title for this passage?",
        "opts": ["Not the Room, but the People in It", "The Best Song We Ever Played", "How to Keep a Practice Room Open", "Why Room 12 Was Closed for Storage"],
        "ans": 0,
        "tag": "用中心主旨選標題",
        "why": "名片盒和最後一段都指向同一個重點：真正留下來的是人，不是那個房間。那首歌彈得很糟，不是最好的一次；文章沒有討論怎麼保住教室；房間為什麼改成倉庫只是開頭的背景。"
      }
    ]
  }
]);

module.exports.cloze.push({
  "title": "一分鐘的雨聲",
  "passage": "The science club has collected short recordings of rain __1__ we first met in September. We want to know why the same rain sounds different in different places. Last Friday we used two phones of the same kind. At 2:10, one phone __2__ under the roof by the gate. The other was left in the open, at the same height. They recorded the same minute of rain.\n\nThe rain sounded louder in the recording made under the roof. Eva said, “I’m sure it rained harder near that phone.” Then she saw the video. Water was falling from the edge of the roof onto the ground beside the phone. “__3__,” she said. “Let's try again. This time both phones should be under the same kind of cover.”\n\nWe kept the first two recordings, but we changed the name of the file from “Which place had more rain?” to “__4__.” The file still showed us something worth hearing.",
  "gloss": "recording 錄音；roof 屋頂",
  "items": [
    {
      "opts": [
        "since",
        "for",
        "during",
        "ago"
      ],
      "ans": 0,
      "tag": "since 子句",
      "why": "從九月第一次聚會到現在一直有錄音，since 可接描述起點的完整子句。for 接時間長度表期間，during 接名詞，ago 放在時間長度之後。"
    },
    {
      "opts": [
        "was placed",
        "was placing",
        "has placed",
        "places"
      ],
      "ans": 0,
      "tag": "過去式被動",
      "why": "語境明示上週五 2:10，手機是被放置的物件，用 was placed。其餘讓手機自己執行動作，has placed 和 places 的時間也不合。"
    },
    {
      "opts": [
        "I need to think about what was near the phone",
        "The phones must have stopped at different times",
        "Now I know it rained harder all over the school",
        "This video proves that the second phone was broken"
      ],
      "ans": 0,
      "tag": "用下文判斷反應",
      "why": "屋簷集中落水，音量可能受錄音位置影響，因此 Eva 要重看手機周圍。兩台錄同一分鐘，沒證明全校雨變大，也沒有手機故障的證據。stopped at different times 和兩台錄同一分鐘矛盾；rained harder all over the school、the second phone was broken 都不是影片拍到的。"
    },
    {
      "opts": [
        "How the same rain sounded in two places",
        "Why the second phone recorded no rain",
        "Where the stronger rain always falls",
        "How to keep rain out of both phones"
      ],
      "ans": 0,
      "tag": "文章結尾",
      "why": "兩台錄下同一分鐘的雨聲，差別是其中一台在屋簷下。標題可以描述兩處聽起來有何不同，但資料無法證明哪裡總是下得更大。兩台都錄到雨聲，文章也沒有談防水。"
    }
  ]
});

module.exports.cloze.push({
  "title": "退回來的訪問單",
  "passage": "Our class sent a short survey about the new bus stop. We asked students whether they liked it and gave them only “yes” and “no.” It __1__ by 42 students. Thirty of them marked “yes.” We were ready to report that the new stop worked well for most students.\n\nThen we spoke to a student __2__ walks from the bus stop to school with her little sister. Her name was Uma. She liked the stop in the morning, when she could see all the cars. In the evening, the street was dark. She chose “yes” because she used the stop more often in the morning. __3__.\n\nWe sent a shorter second survey. It asked about the morning and evening in two separate questions. The report now showed both sets of answers. “__4__,” our teacher said. “But we can describe what happens at each time.”",
  "gloss": "survey 問卷；choice 選項",
  "items": [
    {
      "opts": [
        "was completed",
        "has completed",
        "was completing",
        "completes"
      ],
      "ans": 0,
      "tag": "過去式被動",
      "why": "完成問卷的人在 by 後。問卷是受詞轉主詞，過去已完成，用 was completed。其他形式把問卷寫成自行完成工作。"
    },
    {
      "opts": [
        "who",
        "whom",
        "where",
        "whose"
      ],
      "ans": 0,
      "tag": "關係代名詞主格",
      "why": "a student 是人，空格同時在關係子句裡作 walks 的主詞，用 who。whom 是受格；where 指地點；whose 後須接名詞。"
    },
    {
      "opts": [
        "One answer did not show how she felt at both times",
        "She thought the street was always too dark to walk on",
        "Our first survey had asked exactly the right questions",
        "She had chosen “no” because of her morning visits"
      ],
      "ans": 0,
      "tag": "前後段落連貫",
      "why": "Uma 依使用較頻繁的早上回答，但晚上評價不同，單一答案藏掉了差異。她早上看得見車，第一次沒分時段，而且她勾的是 yes。"
    },
    {
      "opts": [
        "We still should not speak for every student at the school",
        "Now the morning and evening answers must be the same",
        "The first result still tells us exactly what happens at night",
        "We can remove the bus stop as soon as school ends"
      ],
      "ans": 0,
      "tag": "文章結尾",
      "why": "第二次能呈現受訪者早晚的差別，能否代表全校仍有限。兩組答案不必相同；第一份無法分出晚上；也沒決定要拆站。"
    }
  ]
});

module.exports.cloze.push({
  "title": "紙圓與缺了一角的展牌",
  "passage": "The art room has a display made of paper circles. Each circle was cut from a note left by a visitor. Last Tuesday, the art teacher asked us __1__ the display could stay up for another week. “Read the labels before you decide,” she said.\n\nI wanted to make a new sign. I thought the missing corner on the old sign was a mistake. Then I met Mr. Kang, the person __2__ had helped put up the first display. He showed me a photo from the opening day. The corner was already missing. The matching piece was on a nearby table. It let visitors try the first cut themselves. __3__.\n\nIn the end, we left the old sign up. We put a small card by the table to explain what the loose piece was for. __4__.",
  "gloss": "edge 邊緣；display 展示品",
  "items": [
    {
      "opts": [
        "whether",
        "what",
        "who",
        "which"
      ],
      "ans": 0,
      "tag": "間接問句",
      "why": "老師要問是否能多留一週。後面主詞和述語齊全、答案是 yes/no，用 whether。what、who、which 都要對應句內缺的對象。"
    },
    {
      "opts": [
        "who",
        "whom",
        "when",
        "whose"
      ],
      "ans": 0,
      "tag": "關係代名詞主格",
      "why": "the person 是人，也是 had helped 的行動者。who 能當主詞；whom 是受格，when 指時間，whose 需接名詞。"
    },
    {
      "opts": [
        "The missing corner was meant to invite people to try",
        "Someone had broken it after the display opened",
        "The old sign had been taken from a different room",
        "The picture showed that it was too late to add a label"
      ],
      "ans": 0,
      "tag": "用下文判斷反應",
      "why": "第一天就有缺角，另外的紙片供參觀者練剪，能推得原設計是讓人參與。不是後來破損，也沒說標牌來源或不能加標示。"
    },
    {
      "opts": [
        "We made its purpose easier for people to see",
        "We tried to make the old paper look new again",
        "We moved the whole display to a larger table",
        "We asked visitors to stop touching the extra piece"
      ],
      "ans": 0,
      "tag": "文章結尾",
      "why": "小卡補足原設計用意。原牌保留，沒翻新或搬展品，額外紙片仍供參與。"
    }
  ]
});

module.exports.reading.push({
  "title": "午休電台的兩份播放表",
  "passage": "A school lunch radio show used to play two songs with words and one short instrumental piece. In March the school added a “quiet first five minutes” rule. The radio team kept the same three pieces but moved the one with no words to the beginning. A listener wrote, “I miss the old songs.” The host made a note of both dates and checked the list.\n\nIn April another rule cut the show from fifteen minutes to ten. The team kept the quiet opening but took out the last song. The same listener wrote again, “Now I really do miss one of the songs.”",
  "gloss": "playlist 播放清單；instrumental 純樂器演奏的",
  "items": [
    {
      "q": "What had changed by the time the listener wrote in March?",
      "opts": [
        "The songs were played in a different order.",
        "The team had cut the running time.",
        "The last song had been taken off the list.",
        "The team had added a second quiet piece."
      ],
      "ans": 0,
      "tag": "規則改變與判斷",
      "why": "三首在三月都保留，只把無歌詞的移到第一。縮短和取掉末曲發生於四月，也沒有第二首安靜曲。"
    },
    {
      "q": "Why did the host check the list after the first message?",
      "opts": [
        "To see whether something was gone or just moved.",
        "To decide which song to take out in April.",
        "To check whether the show had begun at noon.",
        "To find out who had written the same thing twice."
      ],
      "ans": 0,
      "tag": "辨識人物假設",
      "why": "三月呈現順序改變但曲目沒少，檢查可分辨聽眾的兩種理解。當時還沒縮短，也無需用曲目表查時間或辨識留言者。"
    },
    {
      "q": "What explains the difference between the two messages?",
      "opts": [
        "The second change removed something the first had kept.",
        "The first change left no quiet part at the start.",
        "The same set of songs was still played after both changes.",
        "The listener wanted the show to play for only five minutes."
      ],
      "ans": 0,
      "tag": "跨段比較",
      "why": "三月只改順序且留下全部，四月少一首。兩次都保留安靜開場，五分鐘是開場規定，不是留言者要的總長度。"
    }
  ]
});

module.exports.reading.push({
  "title": "書信放在自己的名字前面",
  "passage": "The school put together a set of letters for students at another school. Each letter had the writer's first name at the top. Jen saw six letters from people named Lee and thought there were six versions of the same person’s letter. On the back of each letter, however, she found a class number and a different picture.\n\n“You can leave the writers’ names as they are,” Dev said. “What we need is one address for each letter.” Jen asked the other school for a list of the students who were waiting for a reply. That list used class numbers and the same pictures. Jen matched the letters to the replies without dropping any names.",
  "gloss": "address 收件地址",
  "items": [
    {
      "q": "What led Jen to her first idea about the letters?",
      "opts": [
        "She saw one first name on several letters.",
        "She found that every letter had the same picture.",
        "She received a list before seeing the letters.",
        "She had been told that Lee was one class’s name."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "她看到六封信開頭都叫 Lee，才以為同一人。圖案不同，名單較晚才收到，也沒有人說 Lee 是班級名。"
    },
    {
      "q": "How did Jen solve the problem?",
      "opts": [
        "She compared the class and picture on two sets of information.",
        "She changed the names to make the letters look different.",
        "She kept one letter and put the other five away.",
        "She sent all six letters to the same place for one person."
      ],
      "ans": 0,
      "tag": "綜合兩項線索",
      "why": "信背面的班級與圖和對校名單相互配對。她保留每封信和名字，每封分別對到回覆，沒有合寄給一人。"
    },
    {
      "q": "What does the passage suggest about the first names?",
      "opts": [
        "They can stay even if other details are needed for matching.",
        "They should be removed before the next letters are written.",
        "They can be used to tell every writer apart on their own.",
        "They are enough to show what each letter is about."
      ],
      "ans": 0,
      "tag": "結尾主旨",
      "why": "首名相同但不必更改，配對需搭配班級及圖案。其餘主張刪名稱、僅用首名或從姓名知信件內容，都無證據。"
    }
  ]
});

module.exports.reading.push({
  "title": "冰塊告示上的兩個溫度",
  "passage": "For a science show, groups had to keep one ice cube from melting. In Round One, Room M was 20°C and Room N was 28°C. Group M wrapped its ice in cloth, and Group N used paper. After ten minutes, M's cube was larger. One visitor wrote, “Cloth is better than paper.”\n\nThe next day both rooms were 20°C. The groups used the same kinds of cloth and paper as before, on pieces of ice of the same size. After ten minutes both cubes were nearly the same size. The students added the room temperatures to the show card and kept both sets of results.",
  "gloss": "temperature 溫度；melt 融化",
  "items": [
    {
      "q": "Which detail made Round One an unfair test of the materials?",
      "opts": [
        "The groups worked at different temperatures.",
        "The students checked the ice at the same time.",
        "One group covered its ice and the other left it bare.",
        "The teams used different kinds of ice in Round One."
      ],
      "ans": 0,
      "tag": "評估證據",
      "why": "比較材料同時改變室溫。檢查時間相同有助控制，兩組都包冰，沒有用不同種冰的描述。"
    },
    {
      "q": "What can the students say about the second round?",
      "opts": [
        "The two cubes ended up almost equal in size.",
        "The cloth protected the ice much better in a warm room.",
        "Both rooms became warmer after ten minutes.",
        "Both cubes completely melted during the test."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "室溫相同時兩塊冰最後大小接近。沒在高溫再測；沒說室溫後續上升；仍能比較冰塊大小，並非都融光。"
    },
    {
      "q": "Why did they put both temperatures on the show card?",
      "opts": [
        "To help readers see why the first result had limited value.",
        "To show that using cloth had made Room M much cooler.",
        "To help readers find the room with the first group's ice.",
        "To record a new rule about how warm a classroom can be."
      ],
      "ans": 0,
      "tag": "從事件推論行為目的",
      "why": "標出室溫才知道第一回同時變了條件，結果不能單歸因於材料。未說布降溫、方便找冰或制定規則。"
    }
  ]
});

module.exports.reading.push({
  "title": "剩下兩張座位卡",
  "passage": "For a class show, Tom and Val made a list of people who needed special seats. The list next to the door said “Keep two front seats open.” Bo stood at the front and did not let anyone use them. Val later found the earlier request. One guest needed a front seat to see well. Another needed space beside a seat for a walker. The only space wide enough for the walker was at the back. Val put one card at the front and another at the back. She then asked that all seat cards give a reason or show the person’s name.",
  "gloss": "row 排；accessible 可通行的",
  "items": [
    {
      "q": "What did Bo know when he stopped people from sitting down?",
      "opts": [
        "The location stated on the note by the door.",
        "The different seating needs of the two guests.",
        "The only place wide enough for the walker.",
        "The reason that one guest needed to sit near the show."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "Bo 根據門旁紙條保留前方座位，沒有資訊顯示他已知道兩人的不同需求或走路輔具的位置。"
    },
    {
      "q": "Why was one seat card moved to the back?",
      "opts": [
        "That part of the room could fit the guest’s walker.",
        "The guest there wanted to watch the show from farther away.",
        "No one at the show needed a front seat anymore.",
        "The front seat cards had been given to two different classes."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "後排唯一有足夠寬度可放助行器。不是偏好坐遠；一人仍需前排；也沒提到班級。"
    },
    {
      "q": "What was Val trying to prevent by asking for clearer cards?",
      "opts": [
        "Holding seats that do not meet people’s actual needs.",
        "Guests being asked to show a card at the door.",
        "People from different classes sitting in one row.",
        "A guest missing the show because it started early."
      ],
      "ans": 0,
      "tag": "理解規則的目的",
      "why": "紙條只給前排座位總數，造成兩個人需求被當成一樣。補上原因或使用者名稱才易安排；沒有門口驗卡、混班或提前開場問題。"
    }
  ]
});

module.exports.reading.push({
  "title": "寫在信封外的時間",
  "passage": "The library asked people to vote for a new reading room name. It promised to count votes mailed on or before June 5. Mei's letter reached the library on June 7. An assistant marked it “late” because of the arrival date. The librarian checked the mark left by the post office. It said June 4. She put Mei's letter in the box to be counted.\n\nAnother letter reached the library on June 6, earlier than Mei's. Its post office mark was June 6. The librarian left it out. The assistant wrote a new note at the top of the box.",
  "gloss": "post office 郵局",
  "items": [
    {
      "q": "Why did the assistant first mark Mei’s letter “late”?",
      "opts": [
        "It got there after the date on the notice.",
        "It had been sent after the last day to vote.",
        "It had no date from the post office.",
        "It did not give a name for the new room."
      ],
      "ans": 0,
      "tag": "辨識人物假設",
      "why": "助理用 6/7 到達日對照 6/5，以為超時。信是 6/4 寄，郵戳清楚，沒有選項內容不合的資訊。"
    },
    {
      "q": "What is the best note for the top of the box?",
      "opts": [
        "Use the date the post office marked on the letter.",
        "Read the names in order from the date they arrive.",
        "Count the letters only if they came before June 5.",
        "Check which library room each letter was sent to."
      ],
      "ans": 0,
      "tag": "理解規則的目的",
      "why": "規則看寄出日，以郵戳為據。抵達順序和抵達日不決定合格，也不是查哪間圖書室收件。"
    },
    {
      "q": "What do the two letters show together?",
      "opts": [
        "Getting there first does not always make a vote count.",
        "The last letters to arrive were treated in the same way.",
        "Two letters sent on the same day can arrive a day apart.",
        "Votes mailed after the last day could still enter the count."
      ],
      "ans": 0,
      "tag": "跨段比較",
      "why": "6/6 先抵達的那封不合格，6/7 後抵達的反而合格。兩信處置不同、寄出日不同、超過寄送期限仍不計。"
    }
  ]
});

module.exports.reading.push({
  "title": "那個本來有問號的句子",
  "passage": "An oral history team asked a retired cook about the first lunch served at their school. Ken's notes said “200 bowls on the first day.” He wanted to print that number in the school magazine. Yu played the recording again. The cook had said, “Two hundred? Maybe. I remember using every bowl we had.”\n\nThe team found an old list of kitchen tools. It said the school owned 200 bowls at the end of that year. The list did not say how many bowls the school owned in September. They printed: “The cook remembers using every bowl on the first day.” They added a question for readers who might have a list from September.",
  "gloss": "oral history 口述歷史",
  "items": [
    {
      "q": "What was the main problem with Ken’s proposed sentence?",
      "opts": [
        "It made a guess sound like a known number.",
        "It used the number of cooks to count the bowls.",
        "It claimed fewer than a hundred bowls were served.",
        "It said the school had never served lunch before."
      ],
      "ans": 0,
      "tag": "評估證據",
      "why": "廚師說 “Two hundred? Maybe.”，表示 200 只是估計。Ken 的筆記卻把它寫成確定的首日用量。筆記沒用廚師人數來推算，也沒寫少於 100；「第一天」交代的是時間，問題在於他把碗數寫得太確定。"
    },
    {
      "q": "What does the old list establish?",
      "opts": [
        "The number of bowls at one later point in the year.",
        "The number of bowls used on the first day of school.",
        "The number of students who ate that first lunch.",
        "The names of people who carried bowls in September."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "清單只寫當年年末有 200 個碗，沒有首日使用量、學生人數或搬碗的人名。"
    },
    {
      "q": "Why did the team ask readers for a September list?",
      "opts": [
        "It might provide evidence that the year-end list cannot.",
        "It would make the cook’s recording easier to hear.",
        "It would let them remove the cook’s words from the story.",
        "It could show when the magazine first went on sale."
      ],
      "ans": 0,
      "tag": "從事件推論行為目的",
      "why": "年末有 200 個碗，首日有多少個，還需要當時的證據。九月清單可能補上接近首日的資料。這不會改善錄音，也不是為了刪除引述或查雜誌開賣日期。"
    }
  ]
});

module.exports.phrase.push({
  "q": "We want to hold the meeting, but the room won't be ready by Tuesday. We will ___ the meeting until Friday.",
  "opts": [
    "put off",
    "call off",
    "take over",
    "check on"
  ],
  "ans": 0,
  "tag": "put off",
  "why": "會議仍要開，只延到週五，put off 是延後。call off 表取消，take over 是接管，check on 是查看，三種都不能表改到週五。"
});

module.exports.phrase.push({
  "q": "The old path is ___ wet leaves, so we can hardly see the stones on it. The new path is clear.",
  "opts": [
    "covered with",
    "lit by",
    "open to",
    "built from"
  ],
  "ans": 0,
  "tag": "be covered with",
  "why": "落葉蓋住石頭符合 covered with。lit by 表由某光源照亮；open to 是向誰／什麼開放；built from 說建造材料。這裡是葉子蓋在路面。"
});

module.exports.grammar.push({
  "q": "Kim already knew that her name was missing. What she wanted to know was ___. The worker told her that somebody had used an old list.",
  "opts": [
    "why her name was missing",
    "whether her name was missing",
    "which list was on the table",
    "where she should put the list"
  ],
  "ans": 0,
  "tag": "間接問句",
  "why": "她已知道名字漏了，後句明說用了舊清單，回答的是原因。是否已知，沒有回答哪張清單在桌上或要把清單放何處。whether her name was missing 她早已知道；which list、where she should put the list 都不是對方回答的內容。"
});

module.exports.grammar.push({
  "q": "The two blue bags look the same, but only one has a torn handle. Take the bag ___ handle is still in good condition.",
  "opts": [
    "whose",
    "which",
    "who",
    "where"
  ],
  "ans": 0,
  "tag": "關係代名詞所有格",
  "why": "要拿的是「把手完好的那個袋子」。whose handle 表示「這個袋子的把手」。whose 可以指人，也可以指物。which 可指物，但單用 which 接在 handle 前無法表示所屬；who 指人，where 指地點。"
});
