// 第一冊（七上）be 動詞、人稱代名詞、名詞單複數、指示代名詞、祈使句、can、現在進行式、There is/are、時間與星期
module.exports = {
  vol: 1,
  label: "第一冊（七上）",
  focus: "be 動詞、指示代名詞、祈使句、can、現在進行式、There is / are",
  phrase: [
    { q: "My brother is good ___ math.", opts: ["at", "into", "on", "from"], ans: 0, tag: "be good at", why: "「擅長某事」固定用 be good at，at 後面接名詞或動名詞。這裡的 math 是他擅長的科目。into、on、from 都不和 good 搭配表示擅長。" },
    { q: "Look ___ the picture on the wall. The baby in it is me!", opts: ["at", "for", "after", "like"], ans: 0, tag: "look at", why: "look at 是「看向、注視」。look for 是「尋找」，look after 是「照顧」，look like 是「看起來像」，三個都不合「看牆上那張照片」。" },
    { q: "There are a lot ___ old photos in this box.", opts: ["of", "in", "for", "with"], ans: 0, tag: "a lot of", why: "a lot of 是一個固定片語，意思是「很多」，中間一定是 of，後面可接可數複數或不可數名詞。" },
    { q: "Where are you ___? — I'm from Tainan.", opts: ["from", "in", "at", "of"], ans: 0, tag: "be from", why: "問來自哪裡用 Where are you from?，be from = come from。答句 I'm from Tainan 也是同一個片語。" },
    { q: "Everyone, please stop standing. Sit ___ and open your book to page ten.", opts: ["down", "up", "on", "out"], ans: 0, tag: "sit down", why: "sit down 是「坐下」。stand up 才是「站起來」，sit up 是「坐直」。老師請大家不要再站著，重點是坐下。" },
    { q: "The tall boy ___ the blue cap is my cousin Ben.", opts: ["in", "of", "to", "at"], ans: 0, tag: "in + 衣物", why: "描述某人「穿戴著什麼」用 in：in a blue cap、in a red coat。這裡 in the blue cap 當形容詞片語修飾 boy。" },
    { q: "Can you ___ a look at my new bike? It's really cool.", opts: ["take", "see", "make", "do"], ans: 0, tag: "take a look", why: "Can you take a look at... ? 是請對方看一下。也可以直接說 Can you look at... ?see、make、do 都不和 a look 搭配成「看一下」。" },
    { q: "A: Is your mom at home? B: No. She’s ___ work now. You can call her after six.", opts: ["at","by","on","to"], ans: 0, tag: "at work", why: "A 問媽媽是否在家。B 說她正在上班，六點以後才方便打。at work 表示「在工作」。go to work 才表示去上班。" },
    { q: "My sister is ___ the phone with her classmate right now.", opts: ["on", "in", "at", "with"], ans: 0, tag: "on the phone", why: "on the phone with her classmate 表示正在和同學通電話。這裡的 is 後面接片語，沒有 V-ing。" },
    { q: "Hurry ___! The school bus is coming.", opts: ["up", "on", "in", "down"], ans: 0, tag: "hurry up", why: "Hurry up 是「快一點」。也可以單說 Hurry!。這裡用 up 組成常見的催促語。in、down 會加上「進來、下去」的方向，on 是「趕著繼續」，都不是單純催人快一點。" },
    { q: "Our music class is ___ Monday and Wednesday.", opts: ["on", "in", "at", "of"], ans: 0, tag: "on + 星期", why: "星期前面用 on（on Monday）；月份、年份用 in；鐘點用 at。這是一年級最常被扣分的介系詞三分法。" },
    { q: "Welcome ___ my home! Come in, please.", opts: ["to", "in", "at", "for"], ans: 0, tag: "welcome to", why: "welcome to + 地方 是固定說法。注意 welcome 後面不是 in，雖然中文講「歡迎來我家」。" },
    { q: "A: Are these flowers for me? B: No, they’re ___ Ms. Lin. It’s her birthday.", opts: ["for","from","with","of"], ans: 0, tag: "for 表示對象", why: "今天是林老師的生日，所以花是要送給她。for 表示收花的人。from 會把她變成送花的人。" },
    { q: "Let's ___ a picture in front of the big tree.", opts: ["take", "do", "make", "give"], ans: 0, tag: "take a picture", why: "「拍照」是 take a picture / take a photo，動詞固定用 take。另外 Let's 後面一定接原形動詞。do、make、give 都不是「拍照」的搭配動詞。" },
    { q: "Don't be afraid ___ the dog. It's very friendly.", opts: ["of", "at", "in", "for"], ans: 0, tag: "be afraid of", why: "be afraid of the dog 是「怕這隻狗」。of 後面接害怕的人或事物。at、in 不和 afraid 搭配；afraid for 是「替某人擔心」，不是怕牠。" },
    { q: "The bookstore is ___ the coffee shop. You can't miss it.", opts: ["next to", "next at", "close in", "near of"], ans: 0, tag: "next to", why: "「在…旁邊」是 next to，介系詞固定是 to。其他三個都不是正確的英文片語。" },
    { q: "Stand ___ the teacher, please. She can see you there.", opts: ["in front of","at front of","on front of","in the front"], ans: 0, tag: "位置", why: "in front of 後面可以直接接 the teacher，表示站到老師前面。" },
    { q: "A banana is a kind ___ fruit.", opts: ["of", "for", "with", "in"], ans: 0, tag: "a kind of", why: "a kind of 是「一種…」，of 不能換成其他介系詞。" },
    { q: "Please wait ___ me here. I am at the door now.", opts: ["for", "to", "at", "on"], ans: 0, tag: "wait for", why: "「等某人」是 wait for someone，介系詞固定用 for。" },
    { q: "I can ___ music in my room.", opts: ["listen to","hear to","listen","listens to"], ans: 0, tag: "listen to", why: "listen 強調主動聽，後面若有 music，兩者用 to 連起來。hear music 則是「聽到音樂」。" }
  ],
  grammar: [
    { q: "___ these your keys? — No, they aren't.", opts: ["Are", "Is", "Am", "Do"], ans: 0, tag: "be 動詞問句", why: "主詞 these 是複數，be 動詞要用 are。答句 they aren't 也提示主詞是複數。Is 配單數、Am 只配 I；Do 是助動詞，句中沒有一般動詞，答句也用 be 動詞 aren't。" },
    { q: "Those ___ my new classmates. They are from Hualien.", opts: ["are", "is", "am", "be"], ans: 0, tag: "指示代名詞", why: "those 是 that 的複數，後面動詞用 are。this / that 用 is，these / those 用 are。" },
    { q: "___ the door, please. It's very cold outside.", opts: ["Close", "Closes", "Closing", "To close"], ans: 0, tag: "祈使句", why: "祈使句省略主詞 you，動詞直接用原形 Close。加 please 更客氣，但動詞形式不變。" },
    { q: "There ___ some juice in the bottle, but there are no cups.", opts: ["is", "are", "have", "has"], ans: 0, tag: "There is / are", why: "juice 是不可數名詞，所以用 There is。There 句型的 be 動詞要看後面緊接的名詞，不是看 there。" },
    { q: "Look at my sisters! They ___ TV in the living room.", opts: ["are watching","watches","is watching","are watch"], ans: 0, tag: "現在進行式", why: "Look at my sisters! 請你看她們此刻在做什麼。They 是複數，現在進行式用 are watching，不能選 is watching。" },
    { q: "Nick can ___ three languages: Chinese, English, and Japanese.", opts: ["speak", "speaks", "speaking", "to speak"], ans: 0, tag: "助動詞 can", why: "can 是助動詞，後面一定接原形動詞，不管主詞是誰都不加 s。" },
    { q: "Look at ___. They are my new running shoes.", opts: ["these", "this", "that", "it"], ans: 0, tag: "指示代名詞", why: "後面說 They are，表示指的是複數的鞋子，所以要用複數的 these。this / that / it 都是單數。" },
    { q: "What time ___ it now? — It's half past seven.", opts: ["is", "are", "does", "do"], ans: 0, tag: "時間問答", why: "問時間用 What time is it?，主詞 it 配 is。回答也用 It's + 時間。are 不配單數的 it；does、do 是助動詞，句中沒有可搭配的原形動詞。" },
    { q: "Whose bag is this on the floor? — It's ___.", opts: ["mine", "my", "I", "me"], ans: 0, tag: "所有格代名詞", why: "回答「這是誰的」要用所有格代名詞 mine（= my bag），單獨使用時不能說 my，因為 my 一定要接名詞。" },
    { q: "How many ___ are there in your classroom?", opts: ["windows", "window", "a window", "the window"], ans: 0, tag: "How many + 複數名詞", why: "How many 後面要接可數名詞的複數形 windows。問數量的句型常跟 There is / are 一起考。" },
    { q: "Don't ___ noise in the library, please.", opts: ["make", "making", "makes", "to make"], ans: 0, tag: "否定祈使句", why: "否定祈使句是 Don't + 原形動詞，make noise 是「發出噪音」的固定說法。" },
    { q: "My brother and I ___ good friends. We play basketball together every day.", opts: ["are", "is", "am", "be"], ans: 0, tag: "be 動詞人稱變化", why: "My brother and I 等於 we，是複數主詞，be 動詞要用 are。" },
    { q: "My cousins are from Japan. ___ can speak Chinese very well.", opts: ["They", "He", "It", "She"], ans: 0, tag: "代名詞指涉", why: "前一句的 My cousins 是複數的人，第二句要用複數主格 They。He 和 She 是單數，It 用在事物。" },
    { q: "I have a new bike. ___ is blue and very light.", opts: ["It", "They", "He", "She"], ans: 0, tag: "代名詞指涉", why: "指的是前一句的 a new bike，單數的事物用 It。They 是複數，He 和 She 用在人。" },
    { q: "Look at the cat! It ___ the fish on the table right now.", opts: ["is watching", "watches", "watch", "watched"], ans: 0, tag: "時態判斷", why: "句首的 Look! 表示此刻正在發生，用現在進行式 is watching。watches 講的是平常的習慣，watched 是過去。" },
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
        { opts: ["There", "They", "These", "It"], ans: 0, tag: "There is / are", why: "前兩句只出現 my room 和 It，整段沒有任何複數名詞可以讓 They 或 These 指涉，所以這兩個都接不上。這裡要用 There are two windows 說「有兩扇窗」。" },
        { opts: ["by", "during", "of", "to"], ans: 0, tag: "位置介系詞", why: "by the window 是「在窗邊」。by 在這裡表示靠近窗戶。during 表示一段時間，不能說位置；of、to 放在這裡也不能表示「在窗邊」。" },
        { opts: ["is sleeping","is sleeps","sleep","is sleep"], ans: 0, tag: "現在進行式", why: "後面有 now，而且叫人別講話，表示貓此刻正在睡，用 is sleeping。is sleep 是錯的，be 動詞後面要用 V-ing。" },
        { opts: ["sleep", "sleeps", "sleeping", "to sleep"], ans: 0, tag: "助動詞 can", why: "can 後面接原形動詞 sleep。這句講的是貓的能力與習慣，不是現在正在做。" }
      ]
    },
    {
      title: "社團公告",
      passage: "Welcome to the Guitar Club! __1__ to Room 203 on Thursdays after school. There __2__ ten guitars here. You can use one. __3__ afraid! Our teacher is nice. He can __4__ you. See you in Room 203!",
      items: [
        { opts: ["Come","Comes","Coming","To come"], ans: 0, tag: "祈使句", why: "公告直接邀請讀者星期四來社團，祈使句用原形 Come。" },
        { opts: ["are", "is", "have", "has"], ans: 0, tag: "There is / are", why: "後面是複數 ten guitars，所以用 There are。is 配單數；have、has 不能接在 There 後面表示「有」。" },
        { opts: ["Don't be", "Not be", "Don't", "No be"], ans: 0, tag: "否定祈使句", why: "否定祈使句是 Don't + 原形動詞；因為後面是形容詞 afraid，需要 be 動詞，所以是 Don't be afraid。" },
        { opts: ["teach", "teaches", "teaching", "to teach"], ans: 0, tag: "助動詞 can", why: "can 後面一定是原形動詞 teach。" }
      ]
    },
    {
      title: "生日派對",
      passage: "Today is Saturday, and it __1__ my sister's birthday. There __2__ ten balloons on the wall, and the cake is on the table. My sister is wearing a pink dress. She __3__ to her friends now, and they are all laughing. \"__4__ a candle for me,\" she says to our mother. \"I want to make a wish.\"",
      gloss: "candle 蠟燭；balloon 氣球",
      items: [
        { opts: ["is", "are", "be", "am"], ans: 0, tag: "be 動詞", why: "這裡的 it 指「今天」，是單數，用 is，跟 It's Monday 的用法一樣。are 配複數、am 只配 I，be 是原形，不能直接接在主詞 it 後面。" },
        { opts: ["are", "is", "have", "has"], ans: 0, tag: "There is / are", why: "後面是複數 ten balloons，所以用 There are。is 配單數；have、has 不能接在 There 後面表示「有」。" },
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
        { q: "English is on three days. What are they?", opts: ["Mon, Wed, and Fri.","Mon, Tue, and Fri.","Tue, Wed, and Thu.","Wed, Thu, and Fri."], ans: 0, tag: "讀課表", why: "在 10:10 那列找 English。同一時段的星期二與星期四是 P.E.。其他三個答案都含有星期二或星期四，那兩天這個時段上的是 P.E.。" },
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
        { q: "Where is Lisa in the photo?", opts: ["In front of her parents.","Next to the camera.","Behind her father in the black shirt.","Under a table."], ans: 0, tag: "代名詞指涉", why: "Mia 和 Lisa 是 in front of them 的兩個女孩。them 指爸爸和媽媽，所以 Lisa 不在爸爸後面。" }
      ]
    },
    {
      title: "圖書館規則",
      passage: "City Library — Please Remember\n\n1. Don't eat or drink in the reading room. Water is OK.\n2. Please be quiet. Don't talk on the phone here.\n3. You can borrow five books at a time.\n4. Books are for two weeks.\n5. The library is open from 9 a.m. to 8 p.m. It is closed on Mondays.\n\nQuestions? The front desk is on your right.",
      items: [
        { q: "What can you do in the reading room?", opts: ["Drink water.", "Eat a sandwich.", "Talk on the phone.", "Drink milk tea."], ans: 0, tag: "找細節", why: "第 1 條說不能吃東西喝飲料，但 Water is OK，所以只有喝水可以。" },
        { q: "How long can you keep a library book?", opts: ["For two weeks.","For two days.","For five days.","For one month."], ans: 0, tag: "定位規則", why: "第 4 條用 two weeks 表示借閱期限。第 3 條的 five 是同時可借的本數。" },
        { q: "It is 10 a.m. on Monday. Can Dan use the library?", opts: ["No. Monday is a closed day.","No. It opens at 8 p.m.","Yes. It is open on Mondays.","Yes. It stays open until noon."], ans: 0, tag: "一般時間與例外", why: "上午十點在一般開館時間內，但第 5 條也說週一閉館。8 p.m. 是平常的關門時間，不能當成開門時間。" }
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
    "why": "把 take care of 當一整組記，後面接需要照顧的人。to、at、for 都不能接在 take care 後面表示照顧某人。",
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
        "why": "先找數量。窗邊有兩隻鳥，two birds 要配 are。am 只配 I，is 配單數，be 是原形，都不能接 two birds。"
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
        "why": "先找 shirt，再看箱子顏色。黑色是衣服的顏色，裝衣服的箱子是藍色。red box 裝的是帽子，green box 只放了三個 red bags，文中沒有衣服放在袋子或這兩個箱子裡。",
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
module.exports.phrase.push({"q": "The cat is ___ the middle of the bed.", "opts": ["in", "at", "for", "to"], "ans": 0, "tag": "in the middle of", "why": "把 in the middle of 當成一組，表示在某個範圍的正中央。at、for、to 都不能和 the middle of 組成「在…正中央」的固定說法。"});
module.exports.grammar.push({"q": "A: ___ is your math teacher? B: The tall man in red.", "opts": ["Who","When","How many","What time"], "ans": 0, "tag": "問人", "why": "回答指出是哪一個人，所以用 Who。問時間才用 When。"});
module.exports.grammar.push({"q": "A: My hands are full. Can you open the door for ___? B: Sure.", "opts": ["me","I","my","mine"], "ans": 0, "tag": "代名詞受格", "why": "請求幫忙的人是說話的 A。for 後面用受格 me。my 表示「我的」，後面要接名詞。"});

module.exports.cloze.push({
  "title": "失物桌",
  "passage": "At our school play, Sam cannot find his red hat. “__1__,” says his friend Jo. There are three things on the Lost and Found table: a blue hat, a red bag, and a black coat.\n\n“__2__ these your things?” asks the teacher. Sam looks at the red bag. “The bag is not mine,” he says. Then Jo sees a red hat on Sam’s head. “Sam, look in the mirror by the door!” Sam looks. __3__.\n\nThe teacher smiles. “Please __4__ the blue hat here. It is for the next student.”",
      gloss: "mirror 鏡子",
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
      "why": "Jo 看到紅帽在 Sam 頭上，請他照門旁的鏡子。桌上只有藍帽，紅袋也不是 Sam 的，反射中看到的是他戴著的紅帽。"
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
  "passage": "Ms. Wu is at the whiteboard. She draws a box. “Look! __1__ a green turtle in the box. Now please __2__ a black line under its feet.”\n\nIan draws the line over the turtle. Ms. Wu says, “Look at its feet again. __3__.” Ian moves the line. This time the turtle’s feet touch it.\n\n“Now the turtle is standing __4__ the line,” says Ian. “The line is the floor!”",
  "gloss": "whiteboard 白板；line 線",
  "items": [
    {
      "opts": ["There is","There are","They are","There am"],
      "ans": 0,
      "tag": "There is / are",
      "why": "老師用 Look! 引導大家看新畫出的東西。後面的 a green turtle 是單數，用 There is；There are 要接複數。"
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
      "opts": ["Put the line below the turtle","Keep the line over the turtle","Draw another turtle by the box","Move the box to the door"],
      "ans": 0,
      "tag": "依前文找不一致",
      "why": "老師原先說黑線要在龜腳下方。Ian 卻畫在上方，後來又移到龜腳碰得到的地方，因此選把線移到烏龜下方。Keep the line over the turtle 和老師的要求相反；文中也沒有再畫一隻烏龜或搬動方框的事。"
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
      "why": "龜的腳碰到線，Ian 又把線叫作地板。站在地板上用 on。如果選 under，就成了地板在龜的上面。"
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
        "The red box with two pens.",
        "The board."
      ],
      "ans": 0,
      "tag": "代名詞指涉",
      "why": "Lia 先指出那是鉛筆盒，再說板擦在它下面。it 回指前一句的鉛筆盒。The eraser 是壓在下面的東西，不是 it；紅盒裡只有筆，黑板旁也沒有板擦，都不是 it 所指。"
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
      "why": "Lia 回答盒裡的是兩支筆；鉛筆盒和板擦是在書附近找到的。A book and a pen 物品和數量都不合；A pencil case 和 The eraser 都不在紅盒裡。"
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
  "passage": "PHOTO DAY · STAND HERE\n\nFront row, left to right: Bo | Ana | Li\nBack row, left to right: Sam | Ivy | Ray\n\nTeacher: Can Ivy and Ana change places? Please keep everyone else in the same place.\nAna and Ivy change places.\nSam: I am still in the back row.\nLi: And I am still in the front row.",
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
      "why": "Ana 走到 Ivy 原先的位置，也就是後排中間。前排中間是她原先站的地方。前排左邊是 Bo、後排右邊是 Ray，兩人都沒有換位置。"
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
  "why": "答句 On Friday 提供星期幾，對應 What day。若問 What time，通常要回答幾點，比如 At two o’clock。題目中的 Friday 是星期的線索。"
});

module.exports.phrase.push({
  "q": "I want to take a photo, but the room is too dark. Can you ___ the light, please?",
  "opts": [
    "turn on",
    "turn off",
    "look after",
    "sit down"
  ],
  "ans": 0,
  "tag": "turn on",
  "why": "畫面太暗，需要打開燈。turn off 會關掉燈；look after 表照顧；sit down 表坐下。"
});

module.exports.phrase.push({
  "q": "It is 7:20. The sign says, “Next bus: 7:30.” Let’s ___ it here.",
  "opts": [
    "wait for",
    "look at",
    "listen to",
    "take care of"
  ],
  "ans": 0,
  "tag": "wait for",
  "why": "現在比下一班車早十分鐘，留在原地等車用 wait for。look at 是看；listen to 是聽；take care of 是照顧。"
});

module.exports.phrase.push({
  "q": "Lia is at the school gate. Her father is at work. She holds her phone to her ear and says, “Hi, Dad.” How are they talking? They are talking ___.",
  "opts": [
    "on the phone",
    "by email",
    "in the same room",
    "in class"
  ],
  "ans": 0,
  "tag": "on the phone",
  "why": "題目問兩人怎麼交談。Lia 把手機靠耳朵，人在校門口，爸爸人在工作，on the phone 表通電話。她直接對著手機說話，所以不是在寫電子郵件。兩人在不同地方，也沒有在上課。"
});

module.exports.phrase.push({
  "q": "The hall is small. From left to right, I see the door, the table for drinks, and then the office. The table is ___ the door and the office.",
  "opts": [
    "between",
    "under",
    "behind",
    "across from"
  ],
  "ans": 0,
  "tag": "between A and B",
  "why": "左邊與右邊當兩個端點，between 配 A and B。under 表在下方，behind 表在後面，across from 表在對面，均無法指兩者之間的位置。"
});

module.exports.phrase.push({
  "q": "There is a big chair by the window. The photo is ___ the wall just over the chair.",
  "opts": [
    "on",
    "between",
    "under",
    "into"
  ],
  "ans": 0,
  "tag": "位置介系詞",
  "why": "照片貼在牆面上，用 on the wall。between 需兩個對象；under 會在牆下；into 表往裡移動。"
});

module.exports.phrase.push({
  "q": "Lia has a gift box. The card on it says “To Tom, from Lia.” The gift is ___ Tom.",
  "opts": [
    "for",
    "from",
    "under",
    "near"
  ],
  "ans": 0,
  "tag": "for 表示對象",
  "why": "卡片的 To Tom 表示 Tom 是收件人，因此用 for。from 會指送出的人；under、near 則只說位置。"
});

module.exports.phrase.push({
  "q": "The card is too far away. Can I come over and ___ at it?",
  "opts": [
    "take a look",
    "take care",
    "wait for",
    "turn on"
  ],
  "ans": 0,
  "tag": "take a look",
  "why": "對方想看看卡片上的字，take a look at 是「看一下」。take care 配 of 表照顧；wait for 是等某人或事物；turn on 是開啟。"
});

module.exports.phrase.push({
  "q": "Your little cat is alone in the house. I can ___ it while you are at work.",
  "opts": [
    "take care of",
    "come from",
    "sit down",
    "hurry up"
  ],
  "ans": 0,
  "tag": "take care of",
  "why": "小貓獨處，可以幫忙照顧，接 it。come from 說來源，sit down 指坐下，hurry up 是催促，均無法表照料。"
});

module.exports.grammar.push({
  "q": "A: Is this Ben’s hat? B: No. Ben’s is black. Look, your name is inside this one! It’s ___.",
  "opts": [
    "yours",
    "your",
    "you",
    "his"
  ],
  "ans": 0,
  "tag": "所有格代名詞",
  "why": "帽子上寫的是 A 的名字。B 對 A 說話，用 yours 代替 your hat。your 後面要有名詞；you 指人；his 指他的。"
});

module.exports.grammar.push({
  "q": "A: It is 9:40 now. The club starts in twenty minutes. B: So it starts at ___.",
  "opts": [
    "ten o’clock",
    "nine forty",
    "ten twenty",
    "nine twenty"
  ],
  "ans": 0,
  "tag": "時間問答",
  "why": "九點四十分再加二十分鐘是十點。九點四十是現在，十點二十多加一次，九點二十是倒扣。"
});

module.exports.grammar.push({
  "q": "My cousins are in the school band. There are four of ___ by the door.",
  "opts": [
    "them",
    "they",
    "their",
    "theirs"
  ],
  "ans": 0,
  "tag": "代名詞受格",
  "why": "介系詞 of 後面用受格 them。they 是主格，their 要接名詞，theirs 表他們的東西。"
});

module.exports.grammar.push({
  "q": "A: ___ is the man in the white shirt? B: He is our new art teacher.",
  "opts": [
    "Who",
    "Where",
    "When",
    "How many"
  ],
  "ans": 0,
  "tag": "問人",
  "why": "答句說他身分是新美術老師，問人用 Who。其他用於地點、時間及數量。"
});

module.exports.grammar.push({
  "q": "A: There are two chairs in this room and one in the hall. ___ chairs are there in all? B: Three.",
  "opts": [
    "How many",
    "How much",
    "How old",
    "What time"
  ],
  "ans": 0,
  "tag": "How many + 複數名詞",
  "why": "three 回答可數椅子的總數，使用 How many。How much 問不可數數量或價錢；How old 問年紀；What time 問幾點。"
});

module.exports.grammar.push({
  "q": "A: Today is Tuesday. The next meeting is the day after tomorrow. B: Then it is on ___.",
  "opts": [
    "Thursday",
    "Wednesday",
    "Friday",
    "Monday"
  ],
  "ans": 0,
  "tag": "星期與時間問答",
  "why": "週二的明天是週三，後天是週四。週三只加一天；週五加三天；週一是前一天。"
});

module.exports.cloze.push({
  "title": "你看的是哪張照片？",
  "passage": "Ava and her dad are at a photo table. __1__ two photos by the window. One shows a boy in a yellow hat. The other shows a girl with a yellow bag. Ava points to the girl. “Dad, __2__ this one. Her bag is just like mine.”\n\nDad looks at the boy first. “Yes, yellow is a good color for a hat,” he says. Ava shakes her head. “__3__.” She puts her own yellow bag next to the photo of the girl.\n\nDad looks again. “Oh, now I see which bag you mean,” he says. “__4__.”",
  "gloss": "shake one’s head 搖頭",
  "items": [
    {
      "opts": [
        "There are",
        "There is",
        "It is",
        "They are"
      ],
      "ans": 0,
      "tag": "There are",
      "why": "在桌旁介紹有兩張照片，there are 接複數。There is 要接單數。It is 的主詞是單數；They are 沒有先出現的複數主詞可以指，也不能用來介紹窗邊有什麼。"
    },
    {
      "opts": [
        "look at",
        "looks at",
        "looking at",
        "are looking at"
      ],
      "ans": 0,
      "tag": "祈使句",
      "why": "Ava 請爸爸看，祈使句用原形 look at。looks at 是三單；looking at 要與 be 搭；are looking at 不是指令。"
    },
    {
      "opts": [
        "I mean the bag, not the boy’s hat",
        "I want a hat like the boy’s",
        "I can see the boy’s bag on the table",
        "I have no yellow things with me"
      ],
      "ans": 0,
      "tag": "依對話選整句",
      "why": "爸爸先看帽子，Ava 卻拿自己的包比女孩的，顯示她說的是女孩的物件。要帽子、男孩有包或自己沒黃東西，都缺證據或矛盾。"
    },
    {
      "opts": [
        "The two bags look the same",
        "The boy is in both photos",
        "The girl has no bag in her photo",
        "Your hat is the same color as his"
      ],
      "ans": 0,
      "tag": "用後文排除",
      "why": "Ava 把自己的黃色包包放到女孩照片旁邊。爸爸說「現在我知道你說哪個包了」，所以他比的是兩個包包。黃色帽子是爸爸先前看錯照片時提到的。"
    }
  ]
});

module.exports.cloze.push({
  "title": "四點的電話是給誰？",
  "passage": "On the board the teacher writes, “Call Ms. Li at four o’clock. Ask her to come to our room when everyone is here.” There are three students in the group. Kim has the school phone. Her friend Bo’s phone is in his bag, but he __1__ only here to help with the number. The teacher says to use the school phone today.\n\nAt four, Kim picks up the phone. “What is the number?” she asks. Bo is holding a card __2__ his hand. He reads it. Kim listens. “That is Mr. Lee’s number,” she says. __3__.\n\nThe teacher shows Kim a different card. Now she has the right number. She calls. “Hello, Ms. Li. All three of us are here. __4__.”",
  "items": [
    {
      "opts": [
        "is",
        "are",
        "am",
        "be"
      ],
      "ans": 0,
      "tag": "be 動詞人稱變化",
      "why": "he 指 Bo，是第三人稱單數，be 動詞用 is。are 會配複數或 you；am 配 I；單獨的 be 不能作這句的動詞。"
    },
    {
      "opts": [
        "in",
        "under",
        "behind",
        "at"
      ],
      "ans": 0,
      "tag": "位置介系詞",
      "why": "手裡拿一張卡是 in his hand。under 放在手下；behind 指手的後方；at 不可表握在手中。"
    },
    {
      "opts": [
        "We need a different number",
        "We can call him first for the meeting",
        "I am reading from the right card now",
        "You can leave the school phone on my chair"
      ],
      "ans": 0,
      "tag": "前後變化",
      "why": "白板寫打給 Ms. Li，但這個號碼屬 Mr. Lee，下句老師拿另一張，所以要換號碼。無先打 Lee 的安排，現在號碼不對，放電話也無法解決。"
    },
    {
      "opts": [
        "You can come to our room now",
        "Mr. Lee is on the phone with me",
        "I am not with any students",
        "My next call is to the shop"
      ],
      "ans": 0,
      "tag": "對話目的",
      "why": "白板交代人到齊時打電話請 Ms. Li 過來，Kim 確認小組三人到齊，因此請她來教室。對方是 Ms. Li，Kim 身邊有其他學生，沒有提到商店電話。"
    }
  ]
});

module.exports.reading.push({
  "title": "餐盤要放到哪張桌子？",
  "passage": "LUNCH ROOM · Three tables\n\nBlue table: clean plates\nGreen table: cups with no water in them\nRed table: used plates and bowls\n\nNora: My plate is clean. Is this the right table?\nLee: This is the red table. Look for the one with the same color as your bag.\nNora: My bag is blue. And where is the table for my cup?\nLee: Is there water in it?\nNora: No. It’s empty.",
  "items": [
    {
      "q": "Where should Nora leave her plate?",
      "opts": [
        "On the blue table.",
        "On the red table.",
        "On the green table.",
        "In her blue bag."
      ],
      "ans": 0,
      "tag": "整合兩項線索",
      "why": "盤是乾淨的，藍桌才收乾淨餐盤。紅桌收用過的，綠桌收空杯，藍書包只是顏色線索。"
    },
    {
      "q": "Which table is right for Nora’s cup?",
      "opts": [
        "The green one.",
        "The blue one.",
        "The red one.",
        "Any of the three."
      ],
      "ans": 0,
      "tag": "定位規則",
      "why": "杯內沒水，符合綠桌的空杯條件。藍、紅桌的標示都談盤碗，沒有任一桌都可放。"
    },
    {
      "q": "Why does Lee ask about water?",
      "opts": [
        "The cup must be empty for the cup table.",
        "The red table is for cups of water.",
        "The plate needs more water to be clean.",
        "The blue bag has water in it."
      ],
      "ans": 0,
      "tag": "對話目的",
      "why": "Lee 要確認空杯條件。紅桌收用過的盤碗，盤已乾淨，書包是否有水與規則無關。"
    }
  ]
});

module.exports.reading.push({
  "title": "樂器盒旁邊的字卡",
  "passage": "The music room has three black boxes. The box by the door has a white card. The one by the window has a yellow card. The one under the table has no card.\n\nIvy: Our new drum is in the box with no card. Can you get it?\nBo: Yes. Is it the box by the window?\nIvy: Look at the yellow card first. That box has our old drum.\nBo: Oh, I see it now. There is nothing on the box I want.",
  "items": [
    {
      "q": "Where is the box Bo needs?",
      "opts": [
        "Under the table.",
        "By the window.",
        "By the door.",
        "On top of the table."
      ],
      "ans": 0,
      "tag": "核對物件的位置",
      "why": "新鼓在無色卡盒，只有桌下的盒無卡。窗旁黃卡是舊鼓；門旁盒有白卡；桌上無盒。"
    },
    {
      "q": "What does “That box” in Ivy’s last line refer to?",
      "opts": [
        "The one with a yellow card.",
        "The one under the table.",
        "The one next to the door.",
        "The table by the window."
      ],
      "ans": 0,
      "tag": "代名詞指涉",
      "why": "前一句叫他先看黃卡，下一句的 That box 指黃卡的盒。桌下無卡盒裝新鼓；門旁的盒是白卡；That box 指盒子，與桌子無關。"
    },
    {
      "q": "What is true about the two drums?",
      "opts": [
        "They are in separate boxes.",
        "They are in the same box.",
        "They both have white cards.",
        "They are both by the window."
      ],
      "ans": 0,
      "tag": "整合線索",
      "why": "新鼓在桌下無卡盒，舊鼓在窗旁黃卡盒，必然是兩盒。只有門邊盒有白卡，並未裝這兩面鼓。"
    }
  ]
});

module.exports.reading.push({
  "title": "午休前借不到球",
  "passage": "SCHOOL GYM · BORROW A BALL\n\nBefore 12:20: Borrowing is for teachers only.\n12:20–12:50: Students may borrow a ball. Show your school card.\nPlease bring the ball back by 12:50.\n\nIt is 11:50. Ana has no school card with her. Her friend Lou has his own school card. Both are students. They want to play at 12:30.",
  "gloss": "borrow 借入；bring back 歸還",
  "items": [
    {
      "q": "When can Lou first borrow a ball under the rules?",
      "opts": [
        "At 12:20.",
        "At 11:50.",
        "At 12:50.",
        "At 12:05."
      ],
      "ans": 0,
      "tag": "比對時間與條件",
      "why": "有證的學生最早 12:20 開始可借，11:50 和 12:05 都只給老師。12:50 是結束時刻。"
    },
    {
      "q": "Why can Ana not borrow a ball herself at 12:30?",
      "opts": [
        "She needs her school card.",
        "The gym is for teachers at 12:30.",
        "The gym closes before 12:30.",
        "She needs to return a ball at 11:50."
      ],
      "ans": 0,
      "tag": "整合兩項線索",
      "why": "12:30 在學生時間內，但規則明示帶學生證，Ana 沒證。其餘三項把時段或還球規則讀錯。"
    },
    {
      "q": "Which plan follows all the rules?",
      "opts": [
        "Lou borrows at 12:30 and returns the ball at 12:45.",
        "Lou borrows at 11:50 and returns the ball at noon.",
        "Ana borrows at 12:30 and returns the ball at 12:40.",
        "Lou borrows at 12:30 and returns the ball at 1:00."
      ],
      "ans": 0,
      "tag": "套用例外條件",
      "why": "Lou 有證，12:30 可借，12:45 前還符合 12:50 限制。11:50 不對學生開放；Ana 無卡；1 點已過還球時間。"
    }
  ]
});

module.exports.reading.push({
  "title": "教室留言板的兩面",
  "passage": "The classroom has a small message board. One side says “For Class 701.” The other side says “For the next class.”\n\nOn the first side: “Your book bags are by the door. Please take them home.”\nOn the other side: “Put your book bags under your chairs. Keep the door area clear.”\n\nMia comes in with Class 702. She reads the second side and moves her bag under her chair. One of her friends reads the first side, takes a bag by the door, and walks toward the hall. Mia says, “That message is for a different class.”",
  "gloss": "area 區域；keep … clear 保持……暢通",
  "items": [
    {
      "q": "Which message should Mia follow?",
      "opts": [
        "The one about placing bags under chairs.",
        "The one about bringing the bags by the door home.",
        "Both messages at once.",
        "Neither message on the board."
      ],
      "ans": 0,
      "tag": "定位規則",
      "why": "她是下一班 702，適用第二面。拿門邊書包回家寫給 701，兩面分屬不同對象，並非都要做或都不用做。"
    },
    {
      "q": "Why does Mia speak to her friend?",
      "opts": [
        "The friend is using directions for Class 701.",
        "The friend is taking Mia’s bag out of her chair.",
        "The friend needs a chair near the board.",
        "The friend has no bag to take home."
      ],
      "ans": 0,
      "tag": "根據對話推論",
      "why": "朋友讀了第一面、拿門口的包，Mia 提醒那是別班的留言。她的包在椅下；沒有提到找椅，也沒有說朋友自己沒有包。所以 taking Mia’s bag、needs a chair、has no bag 這三個說法都不成立。"
    },
    {
      "q": "What is the purpose of the second message?",
      "opts": [
        "To keep bags out of the doorway.",
        "To ask students to leave class early.",
        "To put two classes in the same room at once.",
        "To tell the next class to put bags by the door."
      ],
      "ans": 0,
      "tag": "對話目的",
      "why": "下一班把包放椅下，公告要讓門邊有空間。沒請人早退、兩班同時進，也不是要下一班把包放門邊。"
    }
  ]
});

module.exports.cloze.push({
  "title": "誰手上的拼圖少一塊？",
  "passage": "Two students are at the table. Nia has a boat puzzle. Bo has a bird puzzle. “My boat puzzle is almost done, but I need one more piece,” Nia says. “Can you help __1__?” Bo points to a white box __2__ the table. The box is on the floor. “Look down there. There are two pieces in it.”\n\nNia takes out a blue piece and a yellow piece. On the blue piece, she can see part of a boat. On the yellow piece, she can see a bird's foot. “__3__,” she says, and she gives Bo the yellow piece. Bo puts it in his puzzle. “Now my bird has two feet.” Nia looks at the empty place in her puzzle. “__4__.”",
  "gloss": "puzzle 拼圖；piece 片",
  "items": [
    {
      "opts": [
        "me",
        "I",
        "my",
        "mine"
      ],
      "ans": 0,
      "tag": "代名詞受格",
      "why": "Nia 直接請對方幫自己，help 後用受格 me。I 作主詞，my 後要有名詞，mine 表我的物品。"
    },
    {
      "opts": [
        "under",
        "over",
        "on",
        "between"
      ],
      "ans": 0,
      "tag": "位置介系詞",
      "why": "Bo 指向地板上的盒子，又說往下看，盒在桌底下，用 under。over 和 on 都是較高的位置；between 需要兩個端點。"
    },
    {
      "opts": [
        "This yellow one is for your puzzle",
        "My boat can use the piece with a foot",
        "We only need one piece for both puzzles",
        "The blue piece can give your bird its foot"
      ],
      "ans": 0,
      "tag": "用後文排除",
      "why": "黃片畫了鳥腳，Bo 的鳥因此有兩隻腳。藍片是船的一部分，不能補鳥腳；兩張拼圖各少一片，無法共用。"
    },
    {
      "opts": [
        "The blue one can finish my boat",
        "Your bird still needs one more foot",
        "I can see both pieces in the box now",
        "The boat is in the white box under the table"
      ],
      "ans": 0,
      "tag": "段落連貫",
      "why": "Nia 開頭說船只少一片，找到帶船圖的藍片後可以拼完。鳥已有兩隻腳，兩片已取出，船的拼圖在桌上。"
    }
  ]
});

module.exports.cloze.push({
  "title": "週五的班級合照",
  "passage": "It is Friday. Class 701 is on the playground for a class photo. Ms. Liu has six name cards. “Please __1__ your name card in both hands,” she says. “Keep it in front of you.” Bo is late. There __2__ five students in the line now. His name card is still in Ms. Liu's hand.\n\nKim is standing at the left end. She is very tall. She says, “I can stand at the back.” Ms. Liu says, “__3__. The back is for tall students, and the front is for short students.” Kim goes to the back. Then Bo comes with a red bag. He is the shortest student. Ms. Liu gives him his card and says, “__4__.”",
  "gloss": "line 排成一列；class photo 班級合照",
  "items": [
    {
      "opts": [
        "hold",
        "holds",
        "holding",
        "to hold"
      ],
      "ans": 0,
      "tag": "祈使句",
      "why": "老師用 please 請學生雙手拿好卡片，祈使句接原形 hold。其他是第三人稱變化、分詞或不定詞。"
    },
    {
      "opts": [
        "are",
        "is",
        "am",
        "be"
      ],
      "ans": 0,
      "tag": "There is / are",
      "why": "five students 是複數，表示現場有五人用 there are。is 接單數，am 配 I，be 原形不能當這句謂語。"
    },
    {
      "opts": [
        "Yes, that is a good place for you",
        "No, I need you to hold Bo's bag",
        "No, the back is only for short students",
        "Yes, you can take the photo for us"
      ],
      "ans": 0,
      "tag": "依對話選整句",
      "why": "Kim 很高，後排按規則給高的人。沒有請她拿包或拍照；說後排給矮的人和下一句矛盾。"
    },
    {
      "opts": [
        "Please stand in the front row",
        "The back row is the place for you",
        "Put your card back in my hand",
        "Please take Kim out of the photo"
      ],
      "ans": 0,
      "tag": "段落連貫",
      "why": "Bo 最矮，按規則站前排。後排是高的人；名字卡要自己拿；沒有請 Kim 離開。"
    }
  ]
});

module.exports.cloze.push({
  "title": "耳機裡的鼓聲",
  "passage": "Leo and his sister Amy are in their room. Leo has a small drum. Amy is at the desk, and she __1__ a picture for class now. “Please don't play here,” Amy says. “I need a quiet place.” Leo puts the drum on his bed.\n\n“Can I use these earphones?” Leo asks. Amy looks at __2__. “Yes. They are mine. You can listen to the drum song with them.” Leo puts them on and starts the song on his phone. Amy works on her picture. After a minute, she smiles. “__3__.”\n\nThen Leo takes off the earphones and gives them back. Amy says, “I am done. __4__.” Leo picks up his drum and they play together.",
  "gloss": "earphones 耳機；draw 畫畫",
  "items": [
    {
      "opts": [
        "is drawing",
        "are drawing",
        "am drawing",
        "be drawing"
      ],
      "ans": 0,
      "tag": "現在進行式",
      "why": "now 指正在畫，主詞 Amy 是第三人稱單數，用 is drawing。are 配複數或 you，am 配 I，單獨的 be 不能當這句謂語。"
    },
    {
      "opts": [
        "them",
        "it",
        "they",
        "their"
      ],
      "ans": 0,
      "tag": "代名詞受格",
      "why": "前文 these earphones 是複數，在介系詞 at 後用受格 them。it 是單數，they 是主格，their 要接名詞。"
    },
    {
      "opts": [
        "I can work in a quiet room now",
        "The drums are still very loud in here",
        "There is a picture on your phone",
        "You can draw my picture with the drum"
      ],
      "ans": 0,
      "tag": "用後文排除",
      "why": "Leo 用耳機聽，Amy 可以安靜完成作品。沒有鼓聲吵她、手機有圖或用鼓畫畫的線索。所以 The drums are still very loud in here 和戴耳機的情節相反，另兩句也沒有根據。"
    },
    {
      "opts": [
        "We can play the drum together now",
        "I still need you to be quiet here",
        "You can put the drum away for today",
        "I want my picture back from you"
      ],
      "ans": 0,
      "tag": "段落連貫",
      "why": "Amy 已畫完，下一句兩人一起打鼓。她不再要求安靜，沒請 Leo 收鼓，圖一直在她手邊。"
    }
  ]
});

module.exports.reading.push({
  "title": "兩張看板要貼哪一張？",
  "passage": "There are two doors at the school library. A big notice is by the front door. It says, “Open at nine on school days.” A small notice is by the side door. It says, “Friday only: come in here. The front door is closed today.”\n\nIt is Friday at nine. The front door is closed. Ben is outside with a new student. She sees the big notice and says, “Are we too early?” Ben takes her to the other door. Before he goes in, he puts a copy of the small notice next to the big one.",
  "gloss": "notice 告示；side door 側門",
  "items": [
    {
      "q": "Where can the students go in that morning?",
      "opts": [
        "Through the side door.",
        "Through the front door.",
        "Through both doors.",
        "Through a classroom door."
      ],
      "ans": 0,
      "tag": "套用例外條件",
      "why": "星期五小告示明示側門可進、正門關閉。兩門都開不合，沒提教室門。"
    },
    {
      "q": "Why does the new student think they are too early?",
      "opts": [
        "She sees the usual time but not the change of door.",
        "She reads the small notice and sees that it says ten.",
        "She knows today is not a school day.",
        "She is waiting for Ben to bring a school card."
      ],
      "ans": 0,
      "tag": "根據對話推論",
      "why": "她在關閉的正門看到一般九點開放，以為時間太早。小告示沒寫十點，週五有上課，未提等證件。"
    },
    {
      "q": "What does Ben's copy help people do?",
      "opts": [
        "Find the door to use before they walk away.",
        "See that Friday is the first day of school.",
        "Find out when the side door closes on Monday.",
        "Read about things they can do inside the library."
      ],
      "ans": 0,
      "tag": "對話目的",
      "why": "把小告示移到正門附近，讓來客知道當天要去側門。告示沒有開學日、例行關門時間或館內活動。"
    }
  ]
});

module.exports.reading.push({
  "title": "水壺上的兩個名字",
  "passage": "A blue bottle is on a school bench. There is white tape on it. The tape says “Kim.” Kim looks at the bottle. “My bottle is green,” she says. “This one is not mine.” Her brother Dan has a blue bottle. He looks at the bottom. There is a small D on it. “This is my bottle,” he says.\n\nKim has a new name card on her desk. It is for her library book. She looks at it and says, “Oh! The tape on your bottle is just like the tape from my desk.” Dan puts the blue bottle in his bag and gives the tape back to Kim.",
  "gloss": "bottle 水壺；tape 膠帶",
  "items": [
    {
      "q": "Which detail helps Dan identify the bottle?",
      "opts": [
        "The small letter on its bottom.",
        "The white tape with Kim's name.",
        "The book on the school desk.",
        "The place where Kim keeps her green bottle."
      ],
      "ans": 0,
      "tag": "核對物件的位置",
      "why": "Dan 查看底部的 D 後認出水壺。貼有 Kim 名字的膠帶會誤導；書和綠水壺位置不是證據。"
    },
    {
      "q": "What can we tell about the name on the white tape?",
      "opts": [
        "It does not name the owner of this bottle.",
        "It is the same letter Dan sees on the bottom.",
        "It tells people the bottle is for the library.",
        "It gives the name of Kim's brother."
      ],
      "ans": 0,
      "tag": "整合兩項線索",
      "why": "膠帶寫 Kim，但她的壺是綠色，藍壺由 Dan 認領。底部是 D，膠帶沒有說供圖書館使用，也不是 Dan 的名字。"
    },
    {
      "q": "What does Dan do at the end?",
      "opts": [
        "He keeps his bottle and returns the tape.",
        "He puts both bottles in his school bag.",
        "He gives Kim the bottle from the bench.",
        "He sticks the white tape over the letter D."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "Dan 把自己的藍壺放進包裡，把膠帶還 Kim。沒有把兩壺都放包、把壺給 Kim 或蓋住 D。"
    }
  ]
});

module.exports.reading.push({
  "title": "同色的兩本書",
  "passage": "Jill and Tim need their books for art class. Both books have green covers. There is a picture of a dog on Jill’s book. Tim’s book has a cat. Ms. Wu holds up the book with the cat. “Is this yours, Jill?” “No,” says Jill. “The green cover is right, but please look at the picture.” Ms. Wu puts the book in front of Tim.",
  "gloss": "cover 封面；name card 名牌",
  "items": [
    {
      "q": "What is on the front of Jill’s book?",
      "opts": [
        "A dog.",
        "A cat.",
        "Ms. Wu.",
        "Tim."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "正文直說 Jill 的綠封面有狗圖。貓圖屬 Tim，另外兩個人物有出現但都沒有畫在封面上。"
    },
    {
      "q": "What does “right” mean in Jill’s answer?",
      "opts": [
        "It matches the color of her book.",
        "It is on Jill’s right.",
        "It is the only one on the table.",
        "It has Tim’s name on the front."
      ],
      "ans": 0,
      "tag": "根據對話推論",
      "why": "Jill 先說 “The green cover is right”，表示綠色確實符合她的書。下一句請老師看圖，因為貓圖屬於 Tim。左右、桌上只剩一本和封面姓名都沒有文內依據。"
    },
    {
      "q": "Why does Ms. Wu give the book to Tim?",
      "opts": [
        "Both books are green, but the cat is on Tim’s book.",
        "The little dog on Jill’s book belongs to him.",
        "Jill says she wants a book with a different color.",
        "Tim already has both books in his school bag."
      ],
      "ans": 0,
      "tag": "整合兩項線索",
      "why": "兩本同色不能辨人；拿起的是貓圖，正好是 Tim 那本。文中沒有狗的實際主人、Jill 想換色或 Tim 已拿兩本。"
    }
  ]
});

module.exports.reading.push({
  "title": "星期四帶哪件東西？",
  "passage": "ART CLUB · THIS WEEK\n\nDAY / GROUP / BRING\nTuesday / Blue / a pencil\nTuesday / Green / paper\nThursday / Blue / paper\nThursday / Green / glue\n\nEveryone uses the same room. The club has scissors in the room. There is no club on Friday. Lynn is in Green Group. She is with her family on Tuesday, so she can go to the club on Thursday.",
  "gloss": "chart 表格；glue 膠水",
  "items": [
    {
      "q": "Which day can Lynn go to the club?",
      "opts": [
        "Thursday.",
        "Tuesday, with her group.",
        "Friday.",
        "Monday."
      ],
      "ans": 0,
      "tag": "比對時間與星期",
      "why": "她週二要和家人在一起，只能去週四。週五停課，表格也沒有週一。"
    },
    {
      "q": "What should Lynn take when she goes?",
      "opts": [
        "Glue.",
        "Paper.",
        "A pencil.",
        "Scissors from home."
      ],
      "ans": 0,
      "tag": "比對清單",
      "why": "Green 組、週四交會處是膠水。紙分別對應 Green 週二與 Blue 週四，鉛筆是 Blue 週二，剪刀由社團提供。所以 Paper、A pencil 是別天或別組要帶的，Scissors from home 不必帶。"
    },
    {
      "q": "What is the same for the two groups?",
      "opts": [
        "The place where they meet.",
        "The thing they bring on Thursday.",
        "The thing they bring on Tuesday.",
        "The number of pencils they bring."
      ],
      "ans": 0,
      "tag": "整合線索",
      "why": "表後說 everyone 用同一教室。兩日的自備物各組不同，只有藍組週二要帶鉛筆。"
    }
  ]
});

module.exports.reading.push({
  "title": "告示裡的「我們」是誰？",
  "passage": "A note by the gate says, “We are putting pictures on the hall wall today. Please bring your class pictures to us before ten. — Class 701.” At nine, May from Class 702 has two pictures in her school bag. She reads the note to Leo. “We can put our pictures on the wall now,” she says.\n\nLeo points to the bottom of the note. “Can you see the class number? That's the group at the wall. It isn't our class.” May looks at the hall. Three students from Class 701 are at the wall with tape. She gives them the two pictures. Her own class is ready to see the pictures at lunch.",
  "gloss": "wall 牆；draw 畫",
  "items": [
    {
      "q": "Who wrote the note by the gate?",
      "opts": [
        "Class 701.",
        "Class 702.",
        "May and Leo.",
        "The people at the gate."
      ],
      "ans": 0,
      "tag": "代名詞指涉",
      "why": "看署名 Class 701。May 和 Leo 都是讀者，非作者；文中沒有說門口的人寫。"
    },
    {
      "q": "What mistake does May make at first?",
      "opts": [
        "She thinks her class will put the pictures up.",
        "She thinks the note asks for the pictures at lunch.",
        "She thinks she has to leave her bag by the gate.",
        "She thinks Leo already took the pictures to the hall."
      ],
      "ans": 0,
      "tag": "根據對話推論",
      "why": "May 把公告 We 當成自己的班，才說「我們」現在可以貼。十點前交，與午餐不同；她沒有被要求留書包，也沒說 Leo 已送去。"
    },
    {
      "q": "Why is the class number important to Leo?",
      "opts": [
        "It tells him which students have the job at the wall.",
        "It tells him how many pictures the hall needs today.",
        "It tells him when his own class can go to lunch.",
        "It tells him where May keeps the two pictures."
      ],
      "ans": 0,
      "tag": "對話目的",
      "why": "Leo 指署名為了釐清負責貼畫的班級。署名是身分，不能當張數、午餐時間或畫的存放地。"
    }
  ]
});

module.exports.reading.push({
  "title": "舞台上的兩句台詞",
  "passage": "The school show is today. Miki has two lines. “Where is my red cap?” is her first line. “It is by the door,” is her second. She can say both lines at home. On the stage, she sees many people and cannot say the first one.\n\nHer friend Ken is waiting by the door. He has her red cap in his hand. He puts the cap on a chair beside the door. Miki sees the cap and says her first line. The people laugh because the cap is easy to see. Miki sees the people smile. She says the second line, points to the door, and looks at Ken. They both smile. After the show, Miki puts the cap in her bag. “I need this for our next show, too,” she says.",
  "gloss": "stage 舞台；line 台詞",
  "items": [
    {
      "q": "Where is Ken when Miki first sees the people?",
      "opts": [
        "By the door.",
        "In a seat with the people.",
        "At her home.",
        "Behind Miki on the stage."
      ],
      "ans": 0,
      "tag": "找細節",
      "why": "開演後 Ken 在門邊等。台下有觀眾，Miki 在舞台上，她能在家背台詞但 Ken 當時不在她家。"
    },
    {
      "q": "What helps Miki say her first line?",
      "opts": [
        "Seeing something that is part of her line.",
        "Hearing Ken say both lines in her place.",
        "Looking for a chair among the people.",
        "Reading a note Ken puts in her school bag."
      ],
      "ans": 0,
      "tag": "整合兩項線索",
      "why": "Ken 放下紅帽，Miki 看到帽子才念出問紅帽在哪的台詞。沒有人代念，也沒有找椅子或讀書包裡的紙。"
    },
    {
      "q": "Which title fits the whole story best?",
      "opts": [
        "A Cap Brings Back the Words.",
        "Ken’s First Lines on the Stage.",
        "Ken Sits on a Chair at the Show.",
        "A Girl Leaves Before the Show Ends."
      ],
      "ans": 0,
      "tag": "整合線索",
      "why": "開頭交代上台忘詞，中段紅帽提醒，結尾 her next show 也要帶。Ken 沒念自己的台詞；他沒坐椅子，椅子非主旨；女孩在演完後才走。"
    }
  ]
});
