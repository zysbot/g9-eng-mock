// 第一冊（七上）be 動詞、人稱代名詞、名詞單複數、指示代名詞、祈使句、can、現在進行式、There is/are、時間與星期
module.exports = {
  vol: 1,
  label: "第一冊（七上）",
  focus: "be 動詞、指示代名詞、祈使句、can、現在進行式、There is / are",
  phrase: [
    { q: "My brother is good ___ math.", opts: ["at", "into", "on", "from"], ans: 0, tag: "be good at", why: "「擅長某事」固定用 be good at，at 後面接名詞或動名詞。這裡的 math 是他擅長的科目。" },
    { q: "Look ___ the picture on the wall. The baby in it is me!", opts: ["at", "for", "after", "like"], ans: 0, tag: "look at", why: "look at 是「看向、注視」。look for 是「尋找」，look after 是「照顧」，look like 是「看起來像」，三個都不合「看牆上那張照片」。" },
    { q: "There are a lot ___ old photos in this box.", opts: ["of", "in", "for", "with"], ans: 0, tag: "a lot of", why: "a lot of 是一個固定片語，意思是「很多」，中間一定是 of，後面可接可數複數或不可數名詞。" },
    { q: "Where are you ___? — I'm from Tainan.", opts: ["from", "in", "at", "of"], ans: 0, tag: "be from", why: "問來自哪裡用 Where are you from?，be from = come from。答句 I'm from Tainan 也是同一個片語。" },
    { q: "Everyone, please stop standing. Sit ___ and open your book to page ten.", opts: ["down", "up", "on", "out"], ans: 0, tag: "sit down", why: "sit down 是「坐下」。stand up 才是「站起來」，sit up 是「坐直」。老師請大家不要再站著，重點是坐下。" },
    { q: "The tall boy ___ the blue cap is my cousin Ben.", opts: ["in", "of", "to", "at"], ans: 0, tag: "in + 衣物", why: "描述某人「穿戴著什麼」用 in：in a blue cap、in a red coat。這裡 in the blue cap 當形容詞片語修飾 boy。" },
    { q: "Can you ___ a look at my new bike? It's really cool.", opts: ["take", "see", "make", "do"], ans: 0, tag: "take a look", why: "Can you take a look at... ? 是請對方看一下。也可以直接說 Can you look at... ?" },
    { q: "A: Is your mom at home? B: No. She’s ___ work now. You can call her after six.", opts: ["at","by","on","to"], ans: 0, tag: "at work", why: "A 問媽媽是否在家。B 說她正在上班，六點以後才方便打。at work 表示「在工作」。go to work 才表示去上班。" },
    { q: "My sister is ___ the phone with her classmate right now.", opts: ["on", "in", "at", "with"], ans: 0, tag: "on the phone", why: "on the phone with her classmate 表示正在和同學通電話。這裡的 is 後面接片語，沒有 V-ing。" },
    { q: "Hurry ___! The school bus is coming.", opts: ["up", "on", "in", "down"], ans: 0, tag: "hurry up", why: "Hurry up 是「快一點」。也可以單說 Hurry!。這裡用 up 組成常見的催促語。" },
    { q: "Our music class is ___ Monday and Wednesday.", opts: ["on", "in", "at", "of"], ans: 0, tag: "on + 星期", why: "星期前面用 on（on Monday）；月份、年份用 in；鐘點用 at。這是一年級最常被扣分的介系詞三分法。" },
    { q: "Welcome ___ my home! Come in, please.", opts: ["to", "in", "at", "for"], ans: 0, tag: "welcome to", why: "welcome to + 地方 是固定說法。注意 welcome 後面不是 in，雖然中文講「歡迎來我家」。" },
    { q: "A: Are these flowers for me? B: No, they’re ___ Ms. Lin. It’s her birthday.", opts: ["for","from","with","of"], ans: 0, tag: "for 表示對象", why: "今天是林老師的生日，所以花是要送給她。for 表示收花的人。from 會把她變成送花的人。" },
    { q: "Let's ___ a picture in front of the big tree.", opts: ["take", "do", "make", "give"], ans: 0, tag: "take a picture", why: "「拍照」是 take a picture / take a photo，動詞固定用 take。另外 Let's 後面一定接原形動詞。" },
    { q: "Don't be afraid ___ the dog. It's very friendly.", opts: ["of", "at", "in", "for"], ans: 0, tag: "be afraid of", why: "be afraid of the dog 是「怕這隻狗」。of 後面接害怕的人或事物。" },
    { q: "The bookstore is ___ the coffee shop. You can't miss it.", opts: ["next to", "next at", "close in", "near of"], ans: 0, tag: "next to", why: "「在…旁邊」是 next to，介系詞固定是 to。其他三個都不是正確的英文片語。" },
    { q: "Stand ___ the teacher, please. She can see you there.", opts: ["in front of","at front of","on front of","in the front"], ans: 0, tag: "位置", why: "in front of 後面可以直接接 the teacher，表示站到老師前面。" },
    { q: "A banana is a kind ___ fruit.", opts: ["of", "for", "with", "in"], ans: 0, tag: "a kind of", why: "a kind of 是「一種…」，of 不能換成其他介系詞。" },
    { q: "Please wait ___ me here. I am at the door now.", opts: ["for", "to", "at", "on"], ans: 0, tag: "wait for", why: "「等某人」是 wait for someone，介系詞固定用 for。" },
    { q: "I can ___ music in my room.", opts: ["listen to","hear to","listen","listens to"], ans: 0, tag: "listen to", why: "listen 強調主動聽，後面若有 music，兩者用 to 連起來。hear music 則是「聽到音樂」。" }
  ],
  grammar: [
    { q: "___ these your keys? — No, they aren't.", opts: ["Are", "Is", "Am", "Do"], ans: 0, tag: "be 動詞問句", why: "主詞 these 是複數，be 動詞要用 are。答句 they aren't 也提示主詞是複數。" },
    { q: "Those ___ my new classmates. They are from Hualien.", opts: ["are", "is", "am", "be"], ans: 0, tag: "指示代名詞", why: "those 是 that 的複數，後面動詞用 are。this / that 用 is，these / those 用 are。" },
    { q: "___ the door, please. It's very cold outside.", opts: ["Close", "Closes", "Closing", "To close"], ans: 0, tag: "祈使句", why: "祈使句省略主詞 you，動詞直接用原形 Close。加 please 更客氣，但動詞形式不變。" },
    { q: "There ___ some juice in the bottle, but there are no cups.", opts: ["is", "are", "have", "has"], ans: 0, tag: "There is / are", why: "juice 是不可數名詞，所以用 There is。There 句型的 be 動詞要看後面緊接的名詞，不是看 there。" },
    { q: "Look at my sisters! They ___ TV in the living room.", opts: ["are watching","watches","is watching","are watch"], ans: 0, tag: "現在進行式", why: "Look at my sisters! 請你看她們此刻在做什麼。They 是複數，現在進行式用 are watching，不能選 is watching。" },
    { q: "Nick can ___ three languages: Chinese, English, and Japanese.", opts: ["speak", "speaks", "speaking", "to speak"], ans: 0, tag: "助動詞 can", why: "can 是助動詞，後面一定接原形動詞，不管主詞是誰都不加 s。" },
    { q: "Look at ___. They are my new running shoes.", opts: ["these", "this", "that", "it"], ans: 0, tag: "指示代名詞", why: "後面說 They are，表示指的是複數的鞋子，所以要用複數的 these。this / that / it 都是單數。" },
    { q: "What time ___ it now? — It's half past seven.", opts: ["is", "are", "does", "do"], ans: 0, tag: "時間問答", why: "問時間用 What time is it?，主詞 it 配 is。回答也用 It's + 時間。" },
    { q: "Whose bag is this on the floor? — It's ___.", opts: ["mine", "my", "I", "me"], ans: 0, tag: "所有格代名詞", why: "回答「這是誰的」要用所有格代名詞 mine（= my bag），單獨使用時不能說 my，因為 my 一定要接名詞。" },
    { q: "How many ___ are there in your classroom?", opts: ["windows", "window", "a window", "the window"], ans: 0, tag: "How many + 複數名詞", why: "How many 後面要接可數名詞的複數形 windows。問數量的句型常跟 There is / are 一起考。" },
    { q: "Don't ___ noise in the library, please.", opts: ["make", "making", "makes", "to make"], ans: 0, tag: "否定祈使句", why: "否定祈使句是 Don't + 原形動詞，make noise 是「發出噪音」的固定說法。" },
    { q: "My brother and I ___ good friends. We play basketball together every day.", opts: ["are", "is", "am", "be"], ans: 0, tag: "be 動詞人稱變化", why: "My brother and I 等於 we，是複數主詞，be 動詞要用 are。" },
    { q: "My cousins are from Japan. ___ can speak Chinese very well.", opts: ["They", "He", "It", "She"], ans: 0, tag: "代名詞指涉", why: "前一句的 My cousins 是複數的人，第二句要用複數主格 They。He 和 She 是單數，It 用在事物。" },
    { q: "I have a new bike. ___ is blue and very light.", opts: ["It", "They", "He", "She"], ans: 0, tag: "代名詞指涉", why: "指的是前一句的 a new bike，單數的事物用 It。They 是複數，He 和 She 用在人。" },
    { q: "Look! The cat ___ the fish on the table.", opts: ["is watching", "watches", "watch", "watched"], ans: 0, tag: "時態判斷", why: "句首的 Look! 表示此刻正在發生，用現在進行式 is watching。watches 講的是平常的習慣，watched 是過去。" },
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
      passage: "This is my room. It is small, but I like it. __1__ are two windows. My favorite place is at the desk. It is right __2__ the window. Look at the cat on my bed. She __3__ now. Please be quiet. A cat can __4__ for many hours a day.",
      items: [
        { opts: ["There", "They", "These", "It"], ans: 0, tag: "There is / are", why: "句型是 There are two windows（有兩扇窗）。They are two windows 文法雖通但意思怪，課堂上要的是 There 句型。" },
        { opts: ["by", "during", "of", "to"], ans: 0, tag: "位置介系詞", why: "by the window 是「在窗邊」。by 在這裡表示靠近窗戶。" },
        { opts: ["is sleeping","is sleeps","sleep","is sleep"], ans: 0, tag: "現在進行式", why: "後面有 now，而且叫人別講話，表示貓此刻正在睡，用 is sleeping。is sleep 是錯的，be 動詞後面要用 V-ing。" },
        { opts: ["sleep", "sleeps", "sleeping", "to sleep"], ans: 0, tag: "助動詞 can", why: "can 後面接原形動詞 sleep。這句講的是貓的能力與習慣，不是現在正在做。" }
      ]
    },
    {
      title: "社團公告",
      passage: "Welcome to the Guitar Club! __1__ to Room 203 on Thursdays after school. There __2__ ten guitars here. You can use one. __3__ afraid! Our teacher is nice. He can __4__ you. See you in Room 203!",
      items: [
        { opts: ["Come","Comes","Coming","To come"], ans: 0, tag: "祈使句", why: "公告直接邀請讀者星期四來社團，祈使句用原形 Come。" },
        { opts: ["are", "is", "have", "has"], ans: 0, tag: "There is / are", why: "後面是複數 ten guitars，所以用 There are。" },
        { opts: ["Don't be", "Not be", "Don't", "No be"], ans: 0, tag: "否定祈使句", why: "否定祈使句是 Don't + 原形動詞；因為後面是形容詞 afraid，需要 be 動詞，所以是 Don't be afraid。" },
        { opts: ["teach", "teaches", "teaching", "to teach"], ans: 0, tag: "助動詞 can", why: "can 後面一定是原形動詞 teach。" }
      ]
    },
    {
      title: "生日派對",
      passage: "Today is Saturday, and it __1__ my sister's birthday. There __2__ ten balloons on the wall, and the cake is on the table. My sister is wearing a pink dress. She __3__ to her friends now, and they are all laughing. \"__4__ a candle for me,\" she says to our mother. \"I want to make a wish.\"",
      gloss: "candle 蠟燭；balloon 氣球",
      items: [
        { opts: ["is", "are", "be", "am"], ans: 0, tag: "be 動詞", why: "這裡的 it 指「今天」，是單數，用 is，跟 It's Monday 的用法一樣。" },
        { opts: ["are", "is", "have", "has"], ans: 0, tag: "There is / are", why: "後面是複數 ten balloons，所以用 There are。" },
        { opts: ["is talking","is talks","talk","is talk"], ans: 0, tag: "現在進行式", why: "句尾有 now，而且朋友們正在笑，表示她此刻正在說話，用現在進行式 is talking。is talk 不是正確的進行式。" },
        { opts: ["Light", "Lights", "Lighting", "Lighted"], ans: 0, tag: "祈使句", why: "這是對媽媽說的請求句，祈使句省略主詞，動詞用原形 Light（點亮）。" }
      ]
    }
  ],
  reading: [
    {
      title: "課表",
      passage: "Amy’s Class Schedule\n\n8:10–9:00  Chinese (every day)\n9:10–10:00  Math (Mon, Tue, Thu, Fri) / Art (Wed)\n10:10–11:00  English (Mon, Wed, Fri) / P.E. (Tue, Thu)\n11:10–12:00  Science (Mon, Thu) / Music (Tue) / Computer (Wed, Fri)\n\nAmy: My favorite day is Wednesday. Art and English are my favorite classes.\nBen: Thursday is my favorite day. My favorite classes are P.E. and science.",
      gloss: "schedule 課表；P.E. 體育",
      items: [
        { q: "English is on three days. What are they?", opts: ["Mon, Wed, and Fri.","Mon, Tue, and Fri.","Tue, Wed, and Thu.","Wed, Thu, and Fri."], ans: 0, tag: "讀課表", why: "在 10:10 那列找 English。同一時段的星期二與星期四是 P.E.。" },
        { q: "It is 9:20 on Wednesday. Where is Amy?", opts: ["In art class.","In math class.","In English class.","In Chinese class."], ans: 0, tag: "比對時間與星期", why: "9:20 在第二列，星期三是 Art。同一時段其他日是 Math。星期三也有 English，但它從 10:10 才開始。" },
        { q: "On which day are BOTH of Ben’s favorite classes?", opts: ["Thursday.","Tuesday.","Wednesday.","Friday."], ans: 0, tag: "整合兩項線索", why: "到 P.E. 那列找星期二、四，再到 science 那列找星期一、四。兩組共同的日期只有星期四。" }
      ]
    },
    {
      title: "一張全家福",
      passage: "Hi, I'm Ted. Here is a photo of my family. The man in the black shirt is my father. He is a cook. The woman next to him is my mother. She is a nurse. She is busy at night. The two girls in front of them are my sisters, Mia and Lisa. Mia can play the violin. Lisa is only four years old, and she is sleeping in this photo! And where am I? I'm not in the photo. I'm the one with the camera.",
      items: [
        { q: "What is Ted’s mother’s job?", opts: ["She is a nurse.","She is a cook.","She is a teacher.","She is a photographer."], ans: 0, tag: "定位人物與工作", why: "文中說媽媽是 nurse。穿黑上衣的爸爸才是 cook。" },
        { q: "How many people are there in the photo?", opts: ["Four.","Three.","Five.","Six."], ans: 0, tag: "計數", why: "照片裡有兩位家長和兩個姐妹。Ted 在拍照，自己說不在照片裡。" },
        { q: "Where is Lisa in the photo?", opts: ["In front of her parents.","Next to the camera.","Behind her father.","Under a table."], ans: 0, tag: "代名詞指涉", why: "Mia 和 Lisa 是 in front of them 的兩個女孩。them 指前面出現的爸爸和媽媽。" }
      ]
    },
    {
      title: "圖書館規則",
      passage: "City Library — Please Remember\n\n1. Don't eat or drink in the reading room. Water is OK.\n2. Please be quiet. Don't talk on the phone here.\n3. You can borrow five books at a time.\n4. Books are for two weeks.\n5. The library is open from 9 a.m. to 8 p.m. It is closed on Mondays.\n\nQuestions? The front desk is on your right.",
      items: [
        { q: "What can you do in the reading room?", opts: ["Drink water.", "Eat a sandwich.", "Talk on the phone.", "Drink milk tea."], ans: 0, tag: "找細節", why: "第 1 條說不能吃東西喝飲料，但 Water is OK，所以只有喝水可以。" },
        { q: "How long can you keep a library book?", opts: ["For two weeks.","For two days.","For five days.","For one month."], ans: 0, tag: "定位規則", why: "第 4 條用 two weeks 表示借閱期限。第 3 條的 five 是同時可借的本數。" },
        { q: "It is 10 a.m. on Monday. Can Dan use the library?", opts: ["No. Monday is a closed day.","No. It opens at 8 p.m.","Yes. It is open every day.","Yes. It stays open until noon."], ans: 0, tag: "一般時間與例外", why: "上午十點在一般開館時間內，但第 5 條也說週一閉館。8 p.m. 是平常的關門時間，不能當成開門時間。" }
      ]
    },
    {
      title: "新同學",
      passage: "Hi! I’m Oscar from Kaohsiung. I’m at a new school in Taipei now. My classroom is Room 701, on the third floor. There are thirty-two students in my class. Seventeen of them are girls. The others are boys. My seat is by the window.\n\nOscar: Where is the gym?\nMia: Here is a map for you.\nLeo: I’m on my way there. Come with me!",
      items: [
        { q: "Where is Oscar's classroom?", opts: ["On the third floor.", "On the first floor.", "Next to the gym.", "Near the playground."], ans: 0, tag: "找細節", why: "文章寫 Room 701, on the third floor。" },
        { q: "How many boys are there in Oscar's class?", opts: ["Fifteen.", "Seventeen.", "Thirty-two.", "Nineteen."], ans: 0, tag: "數字計算", why: "全班 32 人，女生 17 人，所以男生是 32 減 17，等於 15 人。這類題要自己算一次，答案不是文章直接寫的數字。" },
        { q: "Who can go to the gym with Oscar now?", opts: ["Leo.","Mia.","Oscar’s mother.","Oscar’s teacher."], ans: 0, tag: "根據對話推論", why: "Leo 說他正要去那裡，還請 Oscar 跟他一起去。Mia 提供的是地圖。" }
      ]
    }
  ]
};

module.exports.phrase.push(...[
  {
    "opts": ["across","between","under","from"],
    "ans": 1,
    "tag": "between A and B",
    "why": "看到兩個地點用 and 串起來，想像銀行夾在中間。across from 才是「在對面」。",
    "q": "The bank is ___ the post office and the park."
  },
  {
    "opts": [
      "of",
      "to",
      "at",
      "for"
    ],
    "ans": 0,
    "tag": "take care of",
    "why": "把 take care of 當一整組記，後面接需要照顧的人。",
    "q": "Mom is busy. Can you take care ___ the baby?"
  }
]);

module.exports.cloze.push(...[
  {
    "title": "窗邊的訪客",
    "passage": "Dad: Mia, come here! There __1__ two birds at our window.\nMia: Where? I can see only one.\nDad: Look at the little brown box. The other bird is __2__ out of it now.\nMia: Oh, I can see __3__ now! Can I open the window?\nDad: No. __4__. The birds are eating. We can watch them from here.",
    "items": [
      {
        "opts": [
          "am",
          "are",
          "is",
          "be"
        ],
        "ans": 1,
        "tag": "There are",
        "why": "先找數量。窗邊有兩隻鳥，two birds 要配 are。"
      },
      {
        "opts": ["looking","looked","look","looks"],
        "ans": 0,
        "tag": "現在進行式",
        "why": "鳥正從盒子裡往外看。前面有 is，接 looking 就能畫出正在發生的動作。"
      },
      {
        "opts": ["no birds","only the box","two birds","only one bird"],
        "ans": 2,
        "tag": "前後變化",
        "why": "Mia 開頭說只看得見一隻。爸爸接著指盒子，Mia 看到第二隻，所以她現在看得見兩隻。注意盒子是爸爸指給她看的地點。"
      },
      {
        "opts": ["Keep the window closed","Open the window now","Give them some food","Go out and find them"],
        "ans": 0,
        "tag": "依對話選整句",
        "why": "Mia 問能否開窗，Dad 先回答 No，接著說從原處就看得到。Keep the window closed 符合這兩條線索。"
      }
    ]
  }
]);

module.exports.reading.push(...[
  {
    "title": "戲服間",
    "passage": "SCHOOL PLAY • ROOM 8\nRed box: two black hats, one white hat\nBlue box: two white shirts, one black shirt\nGreen box: three red bags\n\nJo: One hat and one shirt for each of us, please. My hat and shirt are the same color.\nKim: My shirt is black.\nJo: Oh! There is only one black shirt. It's yours.",
      gloss: "school play 學校戲劇表演",
    "items": [
      {
        "opts": [
          "Black.",
          "Red.",
          "Blue.",
          "White."
        ],
        "ans": 3,
        "tag": "整合線索",
        "why": "唯一的黑上衣是 Kim 的，Jo 只能穿白上衣。帽子和上衣同色，所以也是白色。",
        "q": "What color is Jo's hat?"
      },
      {
        "opts": [
          "In a red bag.",
          "In the blue box.",
          "In the green box.",
          "In the red box."
        ],
        "ans": 1,
        "tag": "分類定位",
        "why": "先找 shirt，再看箱子顏色。黑色是衣服的顏色，裝衣服的箱子是藍色。",
        "q": "Where is Kim's shirt?"
      },
      {
        "opts": [
          "A red bag and a black shirt.",
          "A white hat and a black hat.",
          "A white shirt and a white hat.",
          "A black shirt and a black hat."
        ],
        "ans": 1,
        "tag": "比對清單",
        "why": "紅箱裡有黑帽也有白帽。顏色相同的帽子和上衣反而分裝在兩個箱子。",
        "q": "Which two things are in the same box?"
      }
    ]
  }
]);

module.exports.phrase.push({"q": "Please turn ___ the light. It's dark in here.", "opts": ["on", "off", "from", "to"], "ans": 0, "tag": "turn on", "why": "房間太暗，需要把燈打開。turn off 是關掉。"});
module.exports.phrase.push({"q": "The cat is ___ the middle of the bed.", "opts": ["in", "at", "for", "to"], "ans": 0, "tag": "in the middle of", "why": "把 in the middle of 當成一組，表示在某個範圍的正中央。"});
module.exports.grammar.push({"q": "A: ___ is your math teacher? B: The tall man in red.", "opts": ["Who","When","How many","What time"], "ans": 0, "tag": "問人", "why": "回答指出是哪一個人，所以用 Who。問時間才用 When。"});
module.exports.grammar.push({"q": "A: My hands are full. Can you open the door for ___? B: Sure.", "opts": ["me","I","my","mine"], "ans": 0, "tag": "代名詞受格", "why": "請求幫忙的人是說話的 A。for 後面用受格 me。my 表示「我的」，後面要接名詞。"});

module.exports.cloze.push({
  "title": "失物桌",
  "passage": "At our school play, Sam cannot find his red hat. “__1__,” says his friend Jo. There are three things on the Lost and Found table: a blue hat, a red bag, and a black coat.\n\n“__2__ these your things?” asks the teacher. Sam looks at the red bag. “The bag is not mine,” he says. Then Jo sees a red hat on Sam’s head. “Sam, look in the glass by the door!” Sam looks. __3__.\n\nThe teacher smiles. “Please __4__ the blue hat here. It is for the next student.”",
  "gloss": "Lost and Found 失物招領；glass 玻璃",
  "items": [
    {
      "opts": [
        "Look on the Lost and Found table",
        "Put your red hat in the bag",
        "Take the coat to your teacher",
        "Open the door for me"
      ],
      "ans": 0,
      "tag": "段落連貫",
      "why": "下一句帶讀者到失物桌，並列出桌上的東西。Jo 建議去失物桌找，當時還不知道帽子在哪裡。"
    },
    {
      "opts": [
        "Are",
        "Is",
        "Am",
        "Be"
      ],
      "ans": 0,
      "tag": "be 動詞問句",
      "why": "these things 是複數，be 動詞用 are。問題是確認這幾樣東西是否屬於 Sam。"
    },
    {
      "opts": [
        "His hat is on his head",
        "His hat is inside the bag",
        "The blue hat is on his head",
        "There is a red hat on the table"
      ],
      "ans": 0,
      "tag": "用後文排除",
      "why": "Jo 已經看見紅帽在 Sam 頭上，叫 Sam 看門旁的玻璃。玻璃讓他看到帽子就在自己頭上。"
    },
    {
      "opts": [
        "leave",
        "leaves",
        "leaving",
        "is leaving"
      ],
      "ans": 0,
      "tag": "祈使句",
      "why": "老師請 Sam 把藍帽留在桌上，等下一個人來找。Please 後用動詞原形 leave。"
    }
  ]
});

module.exports.reading.push({
  "title": "誰可以一起排練？",
  "passage": "AFTER SCHOOL · ROOM 5\n\nMonday: singing 4:00–4:25 and 4:30–4:55\nTuesday: dancing at 4:00; singing at 4:30\nWednesday: dancing at 4:30\n\nAmy: I can be in Room 5 on Tuesday, but only after 4:20.\nLeo: I can come at 4:30 on Monday or Tuesday. I can sing with you, Amy.",
  "items": [
    {
      "q": "When can Amy and Leo sing together?",
      "opts": [
        "At 4:30 on Tuesday.",
        "At 4:00 on Tuesday.",
        "At 4:30 on Monday.",
        "At 4:30 on Wednesday."
      ],
      "ans": 0,
      "tag": "比對時間與條件",
      "why": "Amy 只有週二 4:20 以後能來，Leo 週二 4:30 可以。表上週二 4:30 正好是唱歌。"
    },
    {
      "q": "Which two days have dancing?",
      "opts": [
        "Tuesday and Wednesday.",
        "Monday and Wednesday.",
        "Monday and Tuesday.",
        "Monday and Thursday."
      ],
      "ans": 0,
      "tag": "查找兩項明示資訊",
      "why": "Tuesday 4:00 和 Wednesday 4:30 都有 dancing。Monday 的兩個時段都是 singing。"
    },
    {
      "q": "Jo is in Room 5 on Monday at 4:10. Which is true?",
      "opts": [
        "It is singing time.",
        "It is dancing time.",
        "Leo can be there at 4:10.",
        "Amy can be there at 4:10."
      ],
      "ans": 0,
      "tag": "讀取進行時段",
      "why": "週一 4:00 開始的活動是唱歌，下一個時段是 4:30。Leo 要到 4:30 才能來，Amy 只能週二來。"
    }
  ]
});

module.exports.cloze.push({
  "title": "白板上的烏龜",
  "passage": "Ms. Wu is at the whiteboard. “Look at my picture. __1__ a turtle in a box,” she says. “What color is the box?”\n\nIan: I can see a green turtle, but I cannot see a box.\nMs. Wu: It is white. The white board is the box. Now please __2__ a line under the turtle.\n\nIan draws a line over the turtle. Ms. Wu smiles. “Look again. __3__.” Ian puts the line in the right place.\n\n“Now the turtle is __4__ the line,” says Ian. “The line is the floor!”",
  "gloss": "whiteboard 白板；line 線",
  "items": [
    {
      "opts": [
        "There is",
        "There are",
        "They are",
        "It has"
      ],
      "ans": 0,
      "tag": "There is / are",
      "why": "老師在介紹圖上有一隻烏龜，後面是單數 a turtle，所以用 There is。"
    },
    {
      "opts": [
        "draw",
        "draws",
        "drawing",
        "is drawing"
      ],
      "ans": 0,
      "tag": "祈使句",
      "why": "老師用 Please 提出要求。請人畫線用 Please draw，動詞用原形。"
    },
    {
      "opts": [
        "The line goes below the turtle",
        "Put the line over the turtle",
        "The turtle is in the green box",
        "Draw another turtle on the board"
      ],
      "ans": 0,
      "tag": "依前文找不一致",
      "why": "老師原本說 under，Ian 卻畫在 over 的位置。請他再看一次，是在提醒線應畫在烏龜下方。"
    },
    {
      "opts": [
        "on",
        "under",
        "behind",
        "next to"
      ],
      "ans": 0,
      "tag": "方位與情境",
      "why": "正確的線在烏龜下方，而 Ian 把線當作地板。因此烏龜站在線上，用 on。"
    }
  ]
});

module.exports.reading.push({
  "title": "黑板擦去哪裡了？",
  "passage": "Lia: Where is the eraser? It is not by the board.\nTom: Is it in the red box?\nLia: No. There are two pens in the red box.\nTom: What is that under your book?\nLia: Oh! That is my pencil case. But look here. The eraser is under it.\nTom: Good. Please clean the board now. The next class is at ten.",
  "items": [
    {
      "q": "What is “it” in Lia’s last line?",
      "opts": [
        "Her pencil case.",
        "The eraser.",
        "The red box.",
        "The board."
      ],
      "ans": 0,
      "tag": "代名詞指涉",
      "why": "Lia 先指出那是鉛筆盒，再說板擦在它下面。it 回指前一句的鉛筆盒。"
    },
    {
      "q": "What is in the red box?",
      "opts": [
        "Two pens.",
        "A book and a pen.",
        "A pencil case.",
        "The eraser."
      ],
      "ans": 0,
      "tag": "核對物件的位置",
      "why": "Lia 回答盒裡的是兩支筆；鉛筆盒和板擦是在書附近找到的。"
    },
    {
      "q": "What does Tom want Lia to do next?",
      "opts": [
        "Clean the board.",
        "Put the pens in her book.",
        "Go to the next class now.",
        "Look for another eraser."
      ],
      "ans": 0,
      "tag": "對話目的",
      "why": "找到板擦後 Tom 說 Please clean the board now。十點要上下一堂課是他催促的理由。"
    }
  ]
});

module.exports.reading.push({
  "title": "班級合照要站哪裡？",
  "passage": "PHOTO DAY · STAND HERE\n\nFront row, left to right: Bo | Ana | Li\nBack row, left to right: Sam | Ivy | Ray\n\nTeacher: Can Ivy and Ana change places? Ana is tall. Please keep everyone else in the same place.\nSam: Sure. I am still in the back row.\nLi: And I am still in the front row.",
  "gloss": "row 一排；change places 交換位置",
  "items": [
    {
      "q": "Who is in the middle of the front row after the change?",
      "opts": [
        "Ivy.",
        "Ana.",
        "Bo.",
        "Sam."
      ],
      "ans": 0,
      "tag": "更新位置資料",
      "why": "原先前排中間是 Ana。Ana 跟後排中間的 Ivy 換位置，所以 Ivy 到前排中間。"
    },
    {
      "q": "Which two people are still in the same row as each other?",
      "opts": [
        "Bo and Li.",
        "Bo and Ana.",
        "Sam and Ivy.",
        "Ray and Ivy."
      ],
      "ans": 0,
      "tag": "套用例外條件",
      "why": "Bo 和 Li 都在前排，老師只換 Ivy 和 Ana，兩人未移動。Ivy 換到前排，Ana 換到後排。"
    },
    {
      "q": "Where is Ana after the change?",
      "opts": [
        "In the middle of the back row.",
        "On the left in the front row.",
        "On the right in the back row.",
        "In the middle of the front row."
      ],
      "ans": 0,
      "tag": "交換位置的另一端",
      "why": "Ana 走到 Ivy 原先的位置，也就是後排中間。前排中間是她原先站的地方。"
    }
  ]
});

module.exports.phrase.push({
  "q": "A: Can you hear me? B: Yes, but the music is very loud here. Please ___ the radio.",
  "opts": [
    "turn off",
    "look at",
    "wait for",
    "sit by"
  ],
  "ans": 0,
  "tag": "turn off",
  "why": "現在要聽對方講話，問題是收音機太吵。turn off 是關掉，look at 只是看收音機。"
});

module.exports.grammar.push({
  "q": "A: ___ is your school show? B: On Friday.",
  "opts": [
    "What day",
    "What time",
    "How many",
    "Where"
  ],
  "ans": 0,
  "tag": "星期與時間問答",
  "why": "答話先說星期五，再補兩點。提問首先問星期幾，所以是 What day。"
});
