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
    { q: "The manager had no choice ___ to apologize in public.", opts: ["but", "except for", "than", "rather"], ans: 0, tag: "have no choice but to V", why: "have no choice but to + 原形動詞是「除了…別無選擇」。but 在這裡等於 except，後面保留 to。" }
  ],
  grammar: [
    { q: "The novel, ___ was written in three months, became a bestseller.", opts: ["which", "that", "what", "it"], ans: 0, tag: "非限定關係子句", why: "逗號後的非限定子句不能用 that，先行詞是物，所以用 which。what 本身含先行詞，不能再接在名詞後。" },
    { q: "The audience sat quietly, ___ by the ending.", opts: ["moved", "moving", "move", "to move"], ans: 0, tag: "分詞當形容詞", why: "觀眾是「被感動的」，用過去分詞 moved。moving 會變成觀眾很感人。" },
    { q: "This summer was ___ than any other summer on record.", opts: ["hotter", "hottest", "more hot", "as hot"], ans: 0, tag: "比較級 + than any other", why: "than 前面要用比較級 hotter。than any other + 單數名詞是用比較級表達最高級的常見寫法。" },
    { q: "___ surprised everyone was that the youngest player scored the most points.", opts: ["What", "That", "Which", "It"], ans: 0, tag: "what 名詞子句當主詞", why: "空格起的子句當整句的主詞，而子句裡缺主詞，要用含先行詞的 what。That 子句不缺成分時才用。" }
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
    }
  ],
  structure: [],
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
    }
  ]
};
