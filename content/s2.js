// 英文2（高一下）關係子句（限定與非限定）、分詞當形容詞、比較結構、名詞子句
module.exports = {
  vol: 2,
  label: "英文2（高一下）",
  focus: "關係子句、分詞當形容詞、比較結構、名詞子句",
  phrase: [
    { q: "The design was rejected ___ the grounds that it cost too much.", opts: ["on", "in", "for", "by"], ans: 0, tag: "on the grounds that", why: "on the grounds that 是「以…為理由」，後面接子句說明理由。介系詞固定用 on。" },
    { q: "She was ___ charge of the recycling project last semester.", opts: ["in", "on", "at", "under"], ans: 0, tag: "in charge of", why: "in charge of 是「負責」。注意 in the charge of 反而是「受…管理」，主詞變成被管的一方。" },
    { q: "His explanation didn't ___ sense until she drew a diagram.", opts: ["make", "take", "do", "have"], ans: 0, tag: "make sense", why: "make sense 是「說得通、合理」。這個搭配只能用 make。" },
    { q: "The two paintings look alike ___ first glance.", opts: ["at", "in", "on", "by"], ans: 0, tag: "at first glance", why: "at first glance 是「乍看之下」的固定片語，介系詞用 at。" },
    { q: "Our class is ___ charge of cleaning the stairs this week, and we take turns ___ the task.", opts: ["in; doing", "on; to do", "at; doing", "in; to do"], ans: 0, tag: "take turns V-ing", why: "in charge of 負責；take turns + V-ing 是「輪流做」。兩個空格各自有固定搭配。" },
    { q: "The lecture was so long that the audience began to ___ interest.", opts: ["lose", "miss", "drop", "fall"], ans: 0, tag: "lose interest", why: "lose interest 是「失去興趣」。miss 是錯過，drop 不與 interest 連用。" },
    { q: "Thanks ___ the new bus route, students no longer need to change trains.", opts: ["to", "for", "of", "with"], ans: 0, tag: "thanks to", why: "thanks to 是「多虧、由於」，後面接名詞。thanks for 用在道謝，不是說明原因。" },
    { q: "The manager had no choice ___ to apologize in public.", opts: ["but", "except for", "than", "rather"], ans: 0, tag: "have no choice but to V", why: "have no choice but to + 原形動詞是「除了…別無選擇」。but 在這裡等於 except，後面保留 to。" },
    { q: "Cutting corners might save time now, but ___ the long run it usually costs more.", opts: ["in", "on", "at", "for"], ans: 0, tag: "in the long run", why: "in the long run 是「長遠來看」的固定片語，介系詞固定用 in。" },
    { q: "___ far as the schedule is concerned, nothing will change before the holiday.", opts: ["As", "So", "By", "For"], ans: 0, tag: "as far as…is concerned", why: "as far as…is concerned 是「就…而言」的固定句型，far 前面固定搭配 as，不能換成 so。" },
    { q: "We tend to ___ clean water for granted until a typhoon cuts off the supply.", opts: ["take", "make", "give", "hold"], ans: 0, tag: "take sth for granted", why: "take something for granted 是「視…為理所當然」。這個片語只跟 take 連用。" },
    { q: "While cleaning the attic, she ___ across a letter her grandfather had written in 1965.", opts: ["came", "went", "got", "ran"], ans: 0, tag: "come across", why: "come across 是「偶然發現、碰到」，受詞是信件這類物品時最常用 come across。" },
    { q: "It took him a while to get along ___ his new roommate's habit of singing in the shower.", opts: ["with", "to", "for", "on"], ans: 0, tag: "get along with", why: "get along with 是「與…相處融洽、容忍」。介系詞固定用 with。" },
    { q: "The quiet transfer student ___ out to be the strongest debater in the class.", opts: ["turned", "became", "grew", "proved"], ans: 0, tag: "turn out to be", why: "turn out to be 是「結果證明是」的固定片語，考的就是 turn 這個動詞的搭配。" }
  ],
  grammar: [
    { q: "The novel, ___ was written in three months, became a bestseller.", opts: ["which", "that", "what", "it"], ans: 0, tag: "非限定關係子句", why: "逗號後的非限定子句不能用 that，先行詞是物，所以用 which。what 本身含先行詞，不能再接在名詞後。" },
    { q: "The audience sat quietly, ___ by the ending.", opts: ["moved", "moving", "move", "to move"], ans: 0, tag: "分詞當形容詞", why: "觀眾是「被感動的」，用過去分詞 moved。moving 會變成觀眾很感人。" },
    { q: "This summer was ___ than any other summer on record.", opts: ["hotter", "hottest", "more hot", "as hot"], ans: 0, tag: "比較級 + than any other", why: "than 前面要用比較級 hotter。than any other + 單數名詞是用比較級表達最高級的常見寫法。" },
    { q: "___ surprised everyone was that the youngest player scored the most points.", opts: ["What", "That", "Which", "It"], ans: 0, tag: "what 名詞子句當主詞", why: "空格起的子句當整句的主詞，而子句裡缺主詞，要用含先行詞的 what。That 子句不缺成分時才用。" },
    { q: "The author, ___ latest novel won three awards, will visit our school next month.", opts: ["whose", "who's", "which", "that"], ans: 0, tag: "關係代名詞所有格 whose", why: "whose + 名詞表所屬關係，非限定子句逗號後可以用 whose。who's 是 who is 的縮寫，不是所有格。" },
    { q: "The ending of the film was so ___ that nobody spoke on the way home.", opts: ["surprising", "surprised", "surprise", "to surprise"], ans: 0, tag: "現在分詞當形容詞（事物本身）", why: "事物本身「令人驚訝」，用現在分詞 surprising。surprised 用於描述人的感受，這裡主詞是 the ending（事物）。" },
    { q: "This smartphone is not ___ expensive than the previous model, yet it has a better camera.", opts: ["more", "as", "too", "such"], ans: 0, tag: "比較級的否定", why: "than 前面要用比較級，所以用 more expensive than。as 要搭配 as 而非 than，too/such 不能直接修飾比較級。" },
    { q: "Nobody was sure ___ the flight would be delayed again.", opts: ["whether", "that", "what", "how"], ans: 0, tag: "whether 名詞子句作受詞", why: "whether 引導的名詞子句表示「是否」，接在 be sure 這類表達不確定的詞語後面當受詞。that 子句不表疑問，what/how 則要求子句本身缺成分。" }
  ],
  cloze: [
    {
      title: "一張被退回的設計圖",
      passage: "In 1958, a young engineer submitted a design for a bridge that could be built in half the usual time. The committee returned it with one line: too new. For six years the drawing sat in a drawer. __1__ the city faced a flood that washed away two old bridges, the design was pulled out again.\n\nWhat had changed was not the drawing. It was the cost of doing nothing. The committee, __2__ members were mostly the same people, now read the same pages as a solution rather than a risk.\n\nThe engineer later said the lesson was not that he had been right. It was that a good idea presented at the wrong moment is, in practice, __3__ no idea at all. He spent the rest of his career teaching students to ask who would read a proposal and what that reader was __4__ about. The drawing itself, now framed in the city office, is __5__ the most boring object in the building.",
      gloss: "submit 提交；committee 委員會；proposal 提案",
      items: [
        { opts: ["Only when", "Only if", "As soon", "No sooner"], ans: 0, tag: "Only when 時間", why: "指「直到城市遇上洪水，設計才又被拿出來」，用 Only when 引導的時間子句。Only if 是條件，No sooner 要搭 than。" },
        { opts: ["whose", "which", "of whom the", "that its"], ans: 0, tag: "非限定子句 whose", why: "members 是委員會的成員，表所屬，逗號後用 whose。which 後面不能直接接名詞。" },
        { opts: ["as good as", "as good than", "so good as", "good as"], ans: 0, tag: "as good as 幾乎等於", why: "as good as 在這裡是「幾乎等於」，說好點子在錯的時機幾乎等於沒點子。so…as 只用於否定句。" },
        { opts: ["worried", "worrying", "worry", "to worry"], ans: 0, tag: "be worried about", why: "指讀者「擔心」什麼，人用過去分詞 worried，搭配介系詞 about。worrying 是令人擔憂的。" },
        { opts: ["by far", "by now", "by then", "by much"], ans: 0, tag: "by far 強調最高級", why: "by far 用來加強最高級，意思是「遠遠是最…的」。這裡作者自嘲那張圖是辦公室裡最無趣的東西。" }
      ]
    },
    {
      title: "一間週末限定的舊書攤",
      passage: "Every Saturday morning, a retired teacher sets up three folding tables of used books outside a temple in Tainan. He has no store, no website, and no cash register — __1__ he insists is better than owning any of them.\n\nRegular customers know that the books are not sorted by subject but by the order he happens to unpack them, which __2__ browsing feel closer to a treasure hunt than a trip to a bookstore. Prices are written in pencil and can be erased for students who look, in his words, 'more curious than rich.'\n\nWhat keeps people coming back is not the low prices alone. Readers describe something they find hard __3__ : the chance that a particular book will not be there next weekend if it rains. The uncertainty, oddly, makes the books feel more worth finding.\n\nAsked why he does not simply sell online, the teacher said a website would make the books __4__ to find and just as easy to ignore. In person, a customer has to pick a book up, __5__ than scroll past a photograph of it, before deciding whether to take it home.",
      gloss: "fold table 折疊桌；unpack 拆箱、取出；browse 瀏覽、隨意翻看",
      items: [
        { opts: ["which", "what", "that", "it"], ans: 0, tag: "非限定關係子句 which（指前述事物）", why: "破折號後補充說明前面整件事（沒有店面、網站、收銀機），先行詞是整個概念，用 which。that 不能用在破折號引導的非限定子句。" },
        { opts: ["makes", "made", "making", "to make"], ans: 0, tag: "which 子句當主詞時動詞用單數", why: "which 代替前面整件事（書不照主題分類）當主詞，動詞要用第三人稱單數 makes。" },
        { opts: ["to name", "naming", "name", "named"], ans: 0, tag: "形容詞 + to V（hard to V）", why: "hard to V 是「難以…」的固定句型，後面接原形動詞 to name。" },
        { opts: ["easier", "easy", "easiest", "more easy"], ans: 0, tag: "make + O + 比較級受詞補語", why: "make + 受詞 + 形容詞比較級作受詞補語，意思是網站會讓書「更容易被找到，也更容易被忽略」。easy 是原級，easiest 是最高級，more easy 不符合單音節形容詞的比較級規則（應為 easier）。" },
        { opts: ["rather", "sooner", "other", "more"], ans: 0, tag: "rather than 對等省略", why: "rather than 用來對比兩個動作（撿起書 vs. 滑過照片），後面動詞維持原形，是對等結構的省略。" }
      ]
    }
  ],
  wordbank: [
    {
      title: "自備容器的折扣為什麼第一年失敗",
      passage: "A night market in Tainan has spent two years trying to cut the number of plastic bags it hands out. The idea sounds simple: customers who bring their own __1__ get a small __2__ on whatever they order. Making it work has been harder than anyone expected.\n\nThe first year was discouraging. Vendors were __3__ to join, partly because handing over a bag takes three seconds while checking a customer's box takes twenty. During the busiest hours, a line that moves slowly costs a stall real money. Several vendors chose to __4__ outright.\n\nWhat changed things was a decision to __5__ the numbers properly. The market office gave twelve stalls a simple counter and asked them to record, for one month, how many customers arrived with a box of their own. The figure was higher than the vendors had guessed, and it rose in a __6__ way from week to week as regular customers formed the __7__.\n\nThe office then adjusted the design. Instead of taking money off the bill, stalls now give a slightly larger __8__ of food, which costs the vendor less and pleases the customer more. That single change did more to __9__ the remaining stalls than any poster on the wall had.\n\nPlastic bag use across the market has fallen by about a third. The office does not __10__ customers who forget; the reward is simply there for those who remember.",
      gloss: "vendor \u651d\u8ca9\uff1bstall \u651d\u4f4d\uff1boutright \u4e7e\u8106\u5730\uff1bcounter \u8a08\u6578\u5668\uff1btake money off the bill \u5f9e\u5e33\u55ae\u6263\u9322",
      pool: ["charge", "container", "discount", "encourage", "habit", "portion", "reluctant", "refuse", "steady", "track"],
      items: [
        { ans: 1, tag: "\u6587\u610f\u9078\u586b\uff1a\u8a5e\u6027\u5224\u65b7\uff08\u540d\u8a5e\uff09", why: "bring their own \u5f8c\u9762\u8981\u4e00\u500b\u5177\u9ad4\u7269\u54c1\uff0c\u4e14\u5f8c\u6587\u53cd\u8986\u7528 box \u6307\u7a31\u5b83\u3002container \u662f\u300c\u5bb9\u5668\u300d\u3002" },
        { ans: 2, tag: "\u6587\u610f\u9078\u586b\uff1a\u4e0a\u4e0b\u6587\u908f\u8f2f", why: "get a small discount on \u662f\u300c\u62ff\u5230\u5c0f\u6298\u6263\u300d\u3002portion \u96d6\u7136\u4e5f\u662f\u540d\u8a5e\uff0c\u4f46\u8981\u5230\u7b2c\u56db\u6bb5\u6539\u6210\u7d66\u5206\u91cf\u6642\u624d\u767b\u5834\uff0c\u9019\u88e1\u9084\u662f\u6298\u9322\u3002" },
        { ans: 6, tag: "\u6587\u610f\u9078\u586b\uff1a\u8a5e\u6027\u5224\u65b7\uff08\u5f62\u5bb9\u8a5e\uff09", why: "be reluctant to V \u662f\u300c\u4e0d\u592a\u9858\u610f\u300d\u3002steady \u4e5f\u662f\u5f62\u5bb9\u8a5e\uff0c\u4f46 be steady to join \u4e0d\u6210\u8a71\u3002" },
        { ans: 7, tag: "\u6587\u610f\u9078\u586b\uff1a\u4e0a\u4e0b\u6587\u908f\u8f2f", why: "chose to \u5f8c\u9762\u63a5\u539f\u5f62\u52d5\u8a5e\uff0c\u914d\u4e0a outright\uff08\u4e7e\u8106\u5730\uff09\u53ea\u6709 refuse \u5408\u7406\uff0c\u8207\u524d\u4e00\u53e5 reluctant \u5f62\u6210\u7a0b\u5ea6\u905e\u589e\u3002" },
        { ans: 9, tag: "\u6587\u610f\u9078\u586b\uff1a\u642d\u914d\u8a5e", why: "track the numbers \u662f\u300c\u628a\u6578\u5b57\u8ffd\u8e64\u8a18\u9304\u4e0b\u4f86\u300d\uff0c\u5f8c\u6587\u767c\u8a08\u6578\u5668\u3001\u8981\u6c42\u8a18\u9304\u4e00\u500b\u6708\u5c31\u662f\u5728\u89e3\u91cb\u5b83\u3002" },
        { ans: 8, tag: "\u6587\u610f\u9078\u586b\uff1a\u8a5e\u6027\u5224\u65b7\uff08\u5f62\u5bb9\u8a5e\uff09", why: "in a steady way \u662f\u300c\u7a69\u5b9a\u5730\u300d\uff0c\u914d from week to week \u7684\u9010\u9031\u4e0a\u5347\u3002reluctant \u5df2\u5728\u7b2c 3 \u683c\u7528\u904e\u3002" },
        { ans: 4, tag: "\u6587\u610f\u9078\u586b\uff1a\u642d\u914d\u8a5e", why: "form the habit \u662f\u300c\u990a\u6210\u7fd2\u6163\u300d\u3002\u9019\u4e00\u683c\u8981\u89e3\u91cb\u300c\u70ba\u4ec0\u9ebc\u4eba\u6578\u6703\u9010\u9031\u4e0a\u5347\u300d\u3002" },
        { ans: 5, tag: "\u6587\u610f\u9078\u586b\uff1a\u4e0a\u4e0b\u6587\u908f\u8f2f", why: "\u6539\u6210\u300c\u591a\u7d66\u4e00\u9ede\u5206\u91cf\u300d\u800c\u4e0d\u662f\u6263\u9322\uff0c\u7528 portion\uff08\u4efd\u91cf\uff09\uff0c\u8207 Instead of taking money off the bill \u5c0d\u7167\u3002" },
        { ans: 3, tag: "\u6587\u610f\u9078\u586b\uff1a\u4e0a\u4e0b\u6587\u908f\u8f2f", why: "\u9019\u500b\u6539\u8b8a\u6bd4\u6d77\u5831\u66f4\u80fd\u300c\u9f13\u52f5\u300d\u5176\u4ed6\u651d\u4f4d\u52a0\u5165\uff0c\u7528 encourage\u3002charge \u662f\u6536\u8cbb\uff0c\u8a9e\u610f\u76f8\u53cd\u3002" },
        { ans: 0, tag: "\u6587\u610f\u9078\u586b\uff1a\u642d\u914d\u8a5e", why: "charge customers \u662f\u300c\u5411\u9867\u5ba2\u6536\u8cbb\u300d\u3002\u6700\u5f8c\u4e00\u53e5\u5f37\u8abf\u5fd8\u8a18\u5e36\u5bb9\u5668\u4e0d\u6703\u88ab\u7f70\uff0c\u53ea\u662f\u62ff\u4e0d\u5230\u734e\u52f5\u3002" }
      ]
    }
  ],
  structure: [
    {
      title: "為什麼有些學校把導師時間挪到放學後",
      passage: "A number of senior high schools have moved their daily homeroom period from early morning to the last ten minutes of the school day. __1__\n\nThe schedule began as a one-semester trial at three schools after a survey found that most morning announcements were, in practice, repeated during afternoon classes anyway. __2__\n\nTeachers who support the change say the real benefit is timing, not length. A reminder given at 7:40 a.m. competes with half-awake students checking their phones one last time before the first bell. __3__\n\nNot every parent is pleased. __4__ They worry that students will simply leave the moment the bell rings, before any announcement is finished.\n\nSchools that have kept the new schedule for more than a year report a middle solution. __5__ Teachers now save only the next day's plans for the end-of-day slot, and leave anything urgent for the morning.",
      gloss: "homeroom 導師時間；dismissal 放學；trial 試行",
      items: [
        { q: "空格 1", opts: ["Not the amount of homeroom time, but the moment it happens, is what changed.", "The length of each class period was shortened by five minutes.", "Students now take attendance using a phone app.", "Morning announcements have been read by students instead of teachers."], ans: 0, tag: "篇章結構：引出主旨", why: "首句說導師時間被移到放學前十分鐘，這一格要點出改變的重點其實是「時機」而不是「長度」，才能接到下一段的試行緣由。" },
        { q: "空格 2", opts: ["The same information, the survey found, was being said twice.", "The trial was later extended to every school in the district.", "The survey only asked teachers, not students.", "Three schools had already removed homeroom entirely."], ans: 0, tag: "篇章結構：補強背景細節", why: "前句說試行是因為調查發現早上公告常在下午課重複講，這一格要具體點出調查的發現內容。" },
        { q: "空格 3", opts: ["A reminder given just before dismissal, by contrast, is the last thing students hear before they leave.", "Students are more alert in the morning than in the afternoon.", "Afternoon classes are usually shorter than morning classes.", "Teachers prefer to finish homeroom quickly in the morning."], ans: 0, tag: "篇章結構：承接解釋", why: "前句說早上七點四十分的提醒要和學生滑手機競爭注意力，這一格要用 by contrast 對比出放學前提醒的優勢，呼應支持者的論點。" },
        { q: "空格 4", opts: ["Some argue that the end of the day is already rushed, with students eager to catch a bus or a ride.", "Some argue that students arrive late to school more often now.", "Some argue that the change was made without any survey at all.", "Some argue that morning announcements were too short to matter."], ans: 0, tag: "篇章結構：引出反對意見", why: "本句說不是所有家長都滿意，這一格要先給出具體的反對理由，才能和後面「擔心學生鐘響就走」這點銜接。" },
        { q: "空格 5", opts: ["Rather than moving every announcement to one time, they split the two kinds of information between morning and afternoon.", "They have gone back to the original morning schedule completely.", "They have removed homeroom from the schedule altogether.", "They now hold homeroom twice a day instead of once."], ans: 0, tag: "篇章結構：收束回應（具體作法）", why: "段首說學校找到折衷做法，末句具體說明「明天的計畫留到放學前、緊急事項留到早上」，中間這一格要先點出折衷的原則，前後才連貫。" }
      ]
    }
  ],
  reading: [
    {
      title: "兩種夜市調查結果",
      passage: "Two groups surveyed visitors at the same night market on the same weekend, and reached different conclusions.\n\nGroup A stood at the main entrance from 6 p.m. to 8 p.m. and asked every tenth visitor where they came from. Of 120 answers, 62% were from other cities. Group A concluded that the market depends on tourists.\n\nGroup B asked stall owners instead. Owners said that most of their regular customers come on weekday evenings, when the market is quieter, and that weekend crowds buy snacks but rarely the more expensive cooked dishes.\n\nBoth reports were submitted to the district office. The office noted that neither group had surveyed a weekday, and that Group A's method missed anyone who entered from the two side lanes, which are closer to the train station.",
      gloss: "stall 攤位；regular customer 常客；lane 巷弄；district office 區公所",
      items: [
        { q: "Why might Group A's figure of 62% be too high?", opts: ["Visitors entering from the side lanes were not counted.", "Only stall owners were asked.", "The survey lasted the whole weekend.", "Every visitor was asked the same question."], ans: 0, tag: "評估研究方法", why: "區公所指出 A 組漏掉從兩條靠近車站的側巷進場的人。只問攤商的是 B 組。" },
        { q: "What do the stall owners suggest about weekend crowds?", opts: ["They spend less per person than regular customers.", "They come mainly from other cities.", "They prefer the side lanes.", "They visit earlier in the evening."], ans: 0, tag: "理解受訪者說法", why: "攤商說週末人潮買小吃、很少買較貴的熱食，暗示人均消費較低。遊客來源是 A 組的結論。" },
        { q: "What was the district office's main criticism of both reports?", opts: ["Neither covered a weekday.", "Neither asked about prices.", "Both surveyed too few people.", "Both were submitted late."], ans: 0, tag: "找共同問題", why: "區公所先指出兩組都沒有調查平日，接著才另外指出 A 組的取樣漏洞。" },
        { q: "What is the best title for this passage?", opts: ["Same Market, Two Methods, Two Answers", "How to Run a Successful Night Market", "Why Tourists Love Taiwanese Snacks", "The Cost of Opening a Food Stall"], ans: 0, tag: "選標題", why: "全文對比兩組的調查方法與結論差異，標題要能涵蓋方法差異，而不是夜市經營或觀光。" }
      ]
    },
    {
      title: "兩則背單字 App 的心得",
      passage: "Two students in the same class tried different vocabulary apps for one semester and compared notes before the term test.\n\nApp A relies on flashcards. Each word appears with a picture and an example sentence, and the app shows a word more often if the student answers it wrong. After three months, the student using App A could recognize most words quickly on a multiple-choice quiz, but struggled to use several of them correctly in her own sentences.\n\nApp B asks the student to write a full sentence using the new word every time it appears, and gives a short explanation if the sentence is marked wrong. Progress felt slower at first; the student using App B reviewed fewer new words per week. By the end of the semester, however, he could use most of the words correctly in writing, even though he sometimes paused before recognizing a word on a quick multiple-choice quiz.\n\nBoth students agreed on one point: neither app alone had prepared them for a timed reading passage, since neither app had included one.",
      gloss: "flashcard 單字卡；multiple-choice quiz 選擇題測驗；timed 計時的",
      items: [
        { q: "What was the main weakness of App A, according to the passage?", opts: ["The student could recognize words but had trouble using them in sentences.", "The student forgot most of the words within a week.", "The app only worked for words with pictures.", "The app never repeated words the student got wrong."], ans: 0, tag: "理解個別缺點", why: "文中說 App A 的使用者能在選擇題中快速辨認單字，但用自己的句子正確使用時有困難，這正是她的弱點。" },
        { q: "Why did App B feel slower for the student using it?", opts: ["It required writing a full sentence for every new word.", "It showed fewer example sentences than App A.", "It did not explain wrong answers.", "It only introduced one new word per day."], ans: 0, tag: "找原因", why: "文中說 App B 要求每個新字出現時都要造句，所以進度感覺比較慢。" },
        { q: "What do both students agree on?", opts: ["Neither app prepared them for a timed reading passage.", "App B is better for every student.", "Pictures help more than written explanations.", "Multiple-choice quizzes are the best way to test vocabulary."], ans: 0, tag: "找出共同結論", why: "末句明確寫兩人都同意：沒有一個 app 讓他們準備好應付計時閱讀測驗。" },
        { q: "What can be inferred about App A's example sentences?", opts: ["They were not enough, by themselves, to teach correct usage.", "They were written by the students themselves.", "They appeared only after a quiz.", "They were longer than App B's sentences."], ans: 0, tag: "由文本推論", why: "App A 雖然附有例句，使用者卻仍無法在自己的句子中正確使用單字，可推論光看例句不足以教會正確用法。" }
      ]
    },
    {
      title: "兩個社團的招生說明",
      passage: "【Photography Club】\nMeets Tuesdays, 4:10–5:30 p.m., Room 203.\nNo camera needed — a phone is fine, and the club owns four cameras that members may borrow for up to three days.\nNew members spend the first month on one assignment a week. We do not grade them; you simply bring the photo and talk about what you were trying to do.\nTwo outdoor shoots a semester, on Saturdays. Transport is shared; the club covers half.\nFee: NT$300 a semester, mainly for printing.\n\n【Film Club】\nMeets Thursdays, 4:10–6:00 p.m., AV Room.\nThe first half of each meeting is a screening, the second a discussion. Members take turns choosing what we watch, and the person who chooses leads the discussion.\nOne short film per year, made by the whole club. Everyone takes at least one role off camera.\nNo equipment of our own — we borrow from the school, so shooting dates depend on the AV office.\nFee: none, but members pay for their own snacks.\n\nBoth clubs welcome students with no experience. Neither accepts new members after the third week of the semester.",
      gloss: "assignment 作業；shoot 拍攝活動；screening 放映；off camera 鏡頭外的工作；AV room 視聽教室",
      items: [
        { q: "What do the two clubs have in common?", opts: ["Members take turns leading an activity.", "They both lend equipment to members.", "Neither charges a fee.", "Both are open to beginners."], ans: 3, tag: "找出共同結論", why: "最後一段直接寫兩社都歡迎沒有經驗的學生。輪流主持只有電影社有，攝影社有自己的相機而電影社沒有，社費也只有攝影社要收。" },
        { q: "A student can only stay at school until 5:30 p.m. on weekdays. Which club suits her, and why?", opts: ["Film Club, because the screening comes first.", "Photography Club, because its meeting ends at 5:30.", "Either, because both allow members to leave early.", "Neither, because both meet until 6:00."], ans: 1, tag: "比對條件", why: "攝影社 4:10–5:30 正好在她的時間內，電影社到 6:00 超過。兩篇都沒有提早退的規定，不能自己補上這個條件。" },
        { q: "What does the Film Club's lack of its own equipment lead to?", opts: ["Members have to pay a higher fee.", "The club can only make one short film a year.", "The club cannot decide its own shooting dates.", "Members must bring their own cameras."], ans: 2, tag: "理解因果推論", why: "原文說器材向學校借，所以 shooting dates depend on the AV office，受制的是檔期。電影社不收社費，一年一部片是社團自己的規劃，也沒有要求自備器材。" },
        { q: "What is the purpose of the sentence about the first month in the Photography Club?", opts: ["To warn that new members are tested every week.", "To explain that the weekly work is not scored.", "To list the topics beginners must cover.", "To show that beginners need their own camera."], ans: 1, tag: "理解寫作意圖", why: "那一段寫 We do not grade them，接著說只要帶照片來談自己想拍什麼，重點在降低新手的壓力。前一句雖然提到每週一份作業，但整段的語氣是「不評分」。" }
      ]
    }
  ]
};
