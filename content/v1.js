// 第一冊（七上）be 動詞、人稱代名詞、名詞單複數、指示代名詞、祈使句、can、現在進行式、There is/are、時間與星期
module.exports = {
  vol: 1,
  label: "第一冊（七上）",
  focus: "be 動詞、指示代名詞、祈使句、can、現在進行式、There is / are",
  phrase: [
    { q: "My brother is good ___ math. He never gets a bad grade.", opts: ["at", "in", "on", "for"], ans: 0, tag: "be good at", why: "「擅長某事」固定用 be good at，at 後面接名詞或動名詞。be good for 是「對…有益」，be good in 不是標準用法。" },
    { q: "Look ___ the picture on the wall. The baby in it is me!", opts: ["at", "for", "after", "like"], ans: 0, tag: "look at", why: "look at 是「看向、注視」。look for 是「尋找」，look after 是「照顧」，look like 是「看起來像」，三個都不合「看牆上那張照片」。" },
    { q: "There are a lot ___ old photos in this box.", opts: ["of", "in", "for", "with"], ans: 0, tag: "a lot of", why: "a lot of 是一個固定片語，意思是「很多」，中間一定是 of，後面可接可數複數或不可數名詞。" },
    { q: "Where are you ___? — I'm from Tainan.", opts: ["from", "in", "at", "of"], ans: 0, tag: "be from", why: "問來自哪裡用 Where are you from?，be from = come from。答句 I'm from Tainan 也是同一個片語。" },
    { q: "Please sit ___ and open your book to page ten.", opts: ["down", "up", "on", "out"], ans: 0, tag: "sit down", why: "sit down 是「坐下」。stand up 才是「站起來」，sit up 是「坐直、不睡」，意思都不對。" },
    { q: "The tall boy ___ the blue cap is my cousin Ben.", opts: ["in", "of", "to", "at"], ans: 0, tag: "in + 衣物", why: "描述某人「穿戴著什麼」用 in：in a blue cap、in a red coat。這裡 in the blue cap 當形容詞片語修飾 boy。" },
    { q: "Can you ___ a look at my new bike? It's really cool.", opts: ["take", "see", "make", "do"], ans: 0, tag: "take a look", why: "「看一下」固定說 take a look (at)，動詞用 take。see 和 look 不能這樣搭配 a look。" },
    { q: "It's nine o'clock in the morning. My parents are ___ work now.", opts: ["at", "in", "on", "to"], ans: 0, tag: "at work", why: "at work 是「在工作、在上班」。in work 不是這個意思，on work、to work 都不是片語（go to work 才有 to）。" },
    { q: "My sister is ___ the phone with her classmate right now.", opts: ["on", "in", "at", "with"], ans: 0, tag: "on the phone", why: "「在講電話」是 on the phone，介系詞用 on。這題同時考現在進行式 is ... now。" },
    { q: "Hurry ___! The school bus is coming.", opts: ["up", "on", "in", "down"], ans: 0, tag: "hurry up", why: "hurry up 是「快一點」，常用在催人的祈使句。come on 雖然也可催促，但 hurry 只跟 up 搭配。" },
    { q: "Our music class is ___ Monday and Wednesday.", opts: ["on", "in", "at", "of"], ans: 0, tag: "on + 星期", why: "星期前面用 on（on Monday）；月份、年份用 in；鐘點用 at。這是一年級最常被扣分的介系詞三分法。" },
    { q: "Welcome ___ my home! Come in, please.", opts: ["to", "in", "at", "for"], ans: 0, tag: "welcome to", why: "welcome to + 地方 是固定說法。注意 welcome 後面不是 in，雖然中文講「歡迎來我家」。" },
    { q: "These books are not mine. They are ___ Mr. Lin.", opts: ["for", "to", "of", "in"], ans: 0, tag: "for + 對象", why: "「這些書是要給林老師的」用 for 表示對象。belong to 才用 to，但這裡沒有 belong。" },
    { q: "Let's ___ a picture in front of the big tree.", opts: ["take", "do", "make", "give"], ans: 0, tag: "take a picture", why: "「拍照」是 take a picture / take a photo，動詞固定用 take。另外 Let's 後面一定接原形動詞。" }
  ],
  grammar: [
    { q: "___ these your keys? — No, they aren't.", opts: ["Are", "Is", "Am", "Do"], ans: 0, tag: "be 動詞問句", why: "主詞 these 是複數，be 動詞要用 are。答句 they aren't 也提示主詞是複數。" },
    { q: "Those ___ my new classmates. They are from Hualien.", opts: ["are", "is", "am", "be"], ans: 0, tag: "指示代名詞", why: "those 是 that 的複數，後面動詞用 are。this / that 用 is，these / those 用 are。" },
    { q: "___ the door, please. It's very cold outside.", opts: ["Close", "Closes", "Closing", "To close"], ans: 0, tag: "祈使句", why: "祈使句省略主詞 you，動詞直接用原形 Close。加 please 更客氣，但動詞形式不變。" },
    { q: "There ___ some juice in the bottle, but there are no cups.", opts: ["is", "are", "have", "has"], ans: 0, tag: "There is / are", why: "juice 是不可數名詞，所以用 There is。There 句型的 be 動詞要看後面緊接的名詞，不是看 there。" },
    { q: "My sisters ___ TV in the living room now.", opts: ["are watching", "watches", "is watching", "watch"], ans: 0, tag: "現在進行式", why: "句尾 now 表示「正在」，用現在進行式 be + V-ing；主詞 My sisters 是複數，be 動詞用 are。" },
    { q: "Nick can ___ three languages: Chinese, English, and Japanese.", opts: ["speak", "speaks", "speaking", "to speak"], ans: 0, tag: "助動詞 can", why: "can 是助動詞，後面一定接原形動詞，不管主詞是誰都不加 s。" },
    { q: "Look at ___. They are my new running shoes.", opts: ["these", "this", "that", "it"], ans: 0, tag: "指示代名詞", why: "後面說 They are，表示指的是複數的鞋子，所以要用複數的 these。this / that / it 都是單數。" },
    { q: "What time ___ it now? — It's half past seven.", opts: ["is", "are", "does", "do"], ans: 0, tag: "時間問答", why: "問時間用 What time is it?，主詞 it 配 is。回答也用 It's + 時間。" }
  ],
  cloze: [
    {
      title: "教室裡的早上",
      passage: "It is Monday morning. Our classroom __1__ very busy. Two boys are cleaning the windows, and three __2__ are putting flowers on the teacher's desk. There __3__ a big box under my chair. What is in it? I don't know. Our teacher, Ms. Chen, is coming in now. \"__4__ to your seats, everyone,\" she says. \"Class begins!\"",
      items: [
        { opts: ["is", "are", "be", "am"], ans: 0, tag: "be 動詞", why: "主詞 Our classroom 是單數，所以用 is。這裡講教室現在的狀態，不是進行式。" },
        { opts: ["girls", "girl", "girles", "a girl"], ans: 0, tag: "名詞複數", why: "前面有 three，後面名詞要用複數 girls。girl 的複數直接加 s，不是 girles。" },
        { opts: ["is", "are", "has", "have"], ans: 0, tag: "There is / are", why: "後面是單數 a big box，所以用 There is。There 句型不用 have / has。" },
        { opts: ["Go back", "Goes back", "Going back", "Went back"], ans: 0, tag: "祈使句", why: "老師對全班下指令，是祈使句，動詞用原形 Go back。" }
      ]
    },
    {
      title: "我的房間",
      passage: "This is a photo of my room. It is small, but I like it. __1__ are two windows, so my room is bright. The desk __2__ the window is my favorite place. I do my homework there every day. Look at the cat on my bed. She __3__ now, so please don't talk. She can __4__ for twelve hours a day!",
      items: [
        { opts: ["There", "They", "These", "It"], ans: 0, tag: "There is / are", why: "句型是 There are two windows（有兩扇窗）。They are two windows 文法雖通但意思怪，課堂上要的是 There 句型。" },
        { opts: ["by", "in", "of", "to"], ans: 0, tag: "位置介系詞", why: "by the window 是「在窗邊」。in the window 是「在窗戶裡面」，不合理。" },
        { opts: ["is sleeping", "sleeps", "sleep", "is sleep"], ans: 0, tag: "現在進行式", why: "後面有 now，而且叫人別講話，表示貓此刻正在睡，用 is sleeping。is sleep 是錯的，be 動詞後面要用 V-ing。" },
        { opts: ["sleep", "sleeps", "sleeping", "to sleep"], ans: 0, tag: "助動詞 can", why: "can 後面接原形動詞 sleep。這句講的是貓的能力與習慣，不是現在正在做。" }
      ]
    },
    {
      title: "社團公告",
      passage: "Welcome to the Guitar Club! We __1__ every Thursday after school in Room 203. You don't need your own guitar. There __2__ ten guitars in our room, and they are all for club members. __3__ afraid if you are new. Our teacher is very kind, and he can __4__ you from the very beginning. Join us this week!",
      items: [
        { opts: ["meet", "meets", "are meet", "meeting"], ans: 0, tag: "動詞形式", why: "主詞 We 是複數，現在式動詞用原形 meet，不加 s。are meet 是錯的組合。" },
        { opts: ["are", "is", "have", "has"], ans: 0, tag: "There is / are", why: "後面是複數 ten guitars，所以用 There are。" },
        { opts: ["Don't be", "Not be", "Don't", "No be"], ans: 0, tag: "否定祈使句", why: "否定祈使句是 Don't + 原形動詞；因為後面是形容詞 afraid，需要 be 動詞，所以是 Don't be afraid。" },
        { opts: ["teach", "teaches", "teaching", "to teach"], ans: 0, tag: "助動詞 can", why: "can 後面一定是原形動詞 teach。" }
      ]
    }
  ],
  reading: [
    {
      title: "課表",
      passage: "Amy's Class Schedule (Monday to Friday)\n\n8:10-9:00 — Chinese (every day)\n9:10-10:00 — Math (Mon, Tue, Thu, Fri) / Art (Wed)\n10:10-11:00 — English (Mon, Wed, Fri) / P.E. (Tue, Thu)\n11:10-12:00 — Science (Mon, Thu) / Music (Tue) / Computer (Wed, Fri)\n\nAmy's note: My favorite class is English, and my favorite day is Wednesday. No math on that day!",
      items: [
        { q: "How many English classes does Amy have in a week?", opts: ["Three.", "Two.", "Four.", "Five."], ans: 0, tag: "找細節", why: "表上 English 出現在 Mon、Wed、Fri，共三次。看這種題要先在表裡圈出關鍵字再數。" },
        { q: "What class does Amy have at 9:10 on Wednesday?", opts: ["Art.", "Math.", "English.", "Music."], ans: 0, tag: "交叉比對", why: "9:10-10:00 這一列寫 Math (Mon, Tue, Thu, Fri) / Art (Wed)，星期三是 Art。這類題要同時對「時間」和「星期」兩個條件。" },
        { q: "Why does Amy like Wednesday best?", opts: ["Because she has no math class.", "Because she has no school.", "Because she has two English classes.", "Because she likes computer class."], ans: 0, tag: "理解原因", why: "她的筆記直接說 No math on that day!。另外三個選項表裡都找不到依據。" }
      ]
    },
    {
      title: "一張全家福",
      passage: "Hi, I'm Ted. Here is a photo of my family. The man in the black shirt is my father. He is a cook. The woman next to him is my mother. She is a nurse, so she is often busy at night. The two girls in front of them are my sisters, Mia and Lisa. Mia can play the violin very well. Lisa is only four years old, and she is sleeping in this photo! And where am I? I'm not in the photo. I'm the one with the camera.",
      items: [
        { q: "What does Ted's mother do?", opts: ["She is a nurse.", "She is a cook.", "She is a teacher.", "She is a photographer."], ans: 0, tag: "找細節", why: "文章寫 She is a nurse。注意 cook 是爸爸的工作，別看錯人。" },
        { q: "How many people are there in the photo?", opts: ["Four.", "Three.", "Five.", "Six."], ans: 0, tag: "推算數量", why: "照片裡有爸爸、媽媽、兩個妹妹，共四人；Ted 自己說 I'm not in the photo，不能算進去。" },
        { q: "Which is true about Lisa?", opts: ["She is the youngest in the photo.", "She can play the violin.", "She is a nurse.", "She is taking the photo."], ans: 0, tag: "是非判讀", why: "Lisa 只有四歲，是照片裡最小的。拉小提琴的是 Mia，拍照的是 Ted。" }
      ]
    },
    {
      title: "圖書館規則",
      passage: "City Library — Please Remember\n\n1. Don't eat or drink in the reading room. Water is OK.\n2. Please be quiet. Don't talk on the phone here.\n3. You can borrow five books at a time.\n4. Books are for two weeks. Come back on time!\n5. The library is open from 9 a.m. to 8 p.m. It is closed on Mondays.\n\nQuestions? The front desk is on your right.",
      items: [
        { q: "What can you do in the reading room?", opts: ["Drink water.", "Eat a sandwich.", "Talk on the phone.", "Drink milk tea."], ans: 0, tag: "找細節", why: "第 1 條說不能吃東西喝飲料，但 Water is OK，所以只有喝水可以。" },
        { q: "You borrow a book on Friday. When must you come back?", opts: ["In two weeks.", "In two days.", "In five days.", "In one month."], ans: 0, tag: "數字理解", why: "第 4 條說 Books are for two weeks，借期兩週。five 是本數上限，不是天數，別混淆。" },
        { q: "Dan wants to go to the library on Monday. What will happen?", opts: ["It will be closed.", "He can borrow ten books.", "It will open at 8 p.m.", "He must pay money."], ans: 0, tag: "推論", why: "第 5 條說 It is closed on Mondays，所以週一去會發現沒開。" }
      ]
    }
  ]
};
