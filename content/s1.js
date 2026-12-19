// 英文1（高一上）國中到高中的銜接：時態複習、現在完成式、不定詞與動名詞、對等連接詞、形容詞子句入門
module.exports = {
  vol: 1,
  label: "英文1（高一上）",
  focus: "時態複習與現在完成式、不定詞與動名詞、對等連接詞、形容詞子句入門",
  phrase: [
    { q: "Bring an umbrella ___ it rains this afternoon.", opts: ["in case", "in case of", "in the case", "for case"], ans: 0, tag: "in case 子句", why: "in case 後面接一個完整子句，表示「以防萬一」。in case of 是介系詞片語，後面只能接名詞，例如 in case of fire。" },
    { q: "She had to ___ up with a new title for her report overnight.", opts: ["come", "take", "make", "bring"], ans: 0, tag: "come up with", why: "come up with 是「想出（辦法、點子）」。take up 是「開始從事」，make up 是「編造、和好」。" },
    { q: "The team practiced every morning, and their effort finally ___ off.", opts: ["paid", "took", "turned", "went"], ans: 0, tag: "pay off", why: "pay off 指努力「有了回報」。turn off 是關掉，go off 是響起或離開。" },
    { q: "I am looking forward ___ my cousin in Tainan next month.", opts: ["to visiting", "to visit", "visiting", "for visiting"], ans: 0, tag: "look forward to V-ing", why: "look forward to 的 to 是介系詞，後面要接動名詞 visiting。這是高一最常被扣分的一題。" },
    { q: "Please ___ attention to the notes on the last page.", opts: ["pay", "take", "give", "put"], ans: 0, tag: "pay attention to", why: "pay attention to 是固定搭配。注意 to 後面接名詞或動名詞。" },
    { q: "He is good ___ explaining difficult ideas in simple words.", opts: ["at", "in", "on", "with"], ans: 0, tag: "be good at", why: "be good at + 名詞或動名詞，表示擅長某事。be good for 是「對…有益」，意思不同。" },
    { q: "The concert was put ___ because of the typhoon.", opts: ["off", "on", "up", "down"], ans: 0, tag: "put off", why: "put off 是「延期」。put on 是穿上或上演，put up 是搭起或張貼。" },
    { q: "Instead of giving up, she ___ advantage of the extra week to rewrite the essay.", opts: ["took", "made", "did", "got"], ans: 0, tag: "take advantage of", why: "take advantage of 是「善加利用」。這個片語只跟 take 連用。" }
  ],
  grammar: [
    { q: "My grandmother ___ in this neighborhood since she got married.", opts: ["has lived", "lived", "lives", "is living"], ans: 0, tag: "現在完成式 since", why: "since + 過去時間點，表示從過去持續到現在，主句要用現在完成式 has lived。" },
    { q: "He stopped ___ his phone and looked up at the sign.", opts: ["checking", "to check", "check", "checked"], ans: 0, tag: "stop V-ing / to V", why: "stop + V-ing 是「停止做某事」。抬頭看告示表示他不再看手機，所以用 checking。stop to check 會變成「停下來去看手機」。" },
    { q: "The man ___ fixed our air conditioner left his card on the table.", opts: ["who", "whom", "which", "whose"], ans: 0, tag: "關係代名詞主格", why: "先行詞是人，關係子句裡缺的是 fixed 的主詞，所以用主格 who。whom 是受格。" },
    { q: "Neither the students nor the teacher ___ aware of the change.", opts: ["was", "were", "are", "have been"], ans: 0, tag: "neither…nor 動詞一致", why: "neither A nor B 的動詞跟最靠近的主詞一致。最近的是單數 the teacher，所以用 was。" }
  ],
  cloze: [
    {
      title: "為什麼高一的第一次段考最難",
      passage: "Many students do worse on their first senior high exam than they expected. The reason is rarely laziness. In junior high, a unit test covers six or seven pages, and most students can __1__ everything the night before. A senior high exam covers three whole lessons and several hundred new words.\n\nTeachers notice the same pattern every year. Students who did well by memorizing suddenly find that memorizing __2__ enough. The questions ask them to use a word in a new sentence, not to recall its Chinese meaning.\n\nThe students who adjust fastest are not always the ones with the best junior high scores. They are the ones who start reviewing __3__ the lesson is finished, rather than the week before the exam. Spreading the work out feels slower at first. __4__ , by the third exam it takes less time than one long night, and far less of the panic that __5__ with it.",
      gloss: "unit test 小考；memorize 背誦；panic 慌亂",
      items: [
        { opts: ["cover", "discover", "recover", "uncover"], ans: 0, tag: "依上下文選字", why: "指考前一晚把內容「唸完」，用 cover。discover 是發現，recover 是康復，uncover 是揭開。" },
        { opts: ["is no longer", "is not longer", "has no long", "no longer is"], ans: 0, tag: "no longer 用法", why: "no longer 表示「不再」，放在 be 動詞之後：is no longer enough。not longer 是比較級的否定，語意不同。" },
        { opts: ["as soon as", "as long as", "as far as", "as well as"], ans: 0, tag: "as soon as", why: "指課一上完就開始複習，用 as soon as。as long as 是「只要」，as far as 是「就…而言」。" },
        { opts: ["However", "Therefore", "In short", "That is"], ans: 0, tag: "篇章銜接：轉折", why: "前句說分散複習一開始感覺比較慢，後句說到第三次段考反而更省時，前後相反，用 However。" },
        { opts: ["comes", "brings", "takes", "makes"], ans: 0, tag: "come with", why: "come with 是「隨之而來」，the panic that comes with it 指熬夜帶來的慌亂。bring 要接受詞。" }
      ]
    }
  ],
  structure: [],
  reading: [
    {
      title: "社團博覽會的攤位規則",
      passage: "Club Fair — Rules for Booths (Senior High Student Union)\n\n1. Each club gets one table and two chairs. Clubs may bring their own banner, but nothing may be taped to the walls.\n2. Set-up starts at 8:00 a.m. Any booth not ready by 8:40 a.m. loses its table to the waiting list.\n3. Food may be given away but not sold. Clubs giving away food must list the ingredients on a card.\n4. Electricity is available only at tables 1 to 6. Clubs needing power must apply by Friday.\n5. Each club must clear its table by 4:00 p.m. The Student Union will keep the deposit of any club that leaves its area dirty.\n\nQuestions: student.union@example.edu.tw",
      gloss: "booth 攤位；banner 布條；ingredient 成分；deposit 押金",
      items: [
        { q: "A club plans to give out free cookies at the fair. What must it do?", opts: ["Write down what the cookies are made of.", "Apply for electricity by Friday.", "Pay a deposit to the Student Union.", "Sell the cookies at a low price."], ans: 0, tag: "條件判讀", why: "第 3 條規定免費發放食物要列出成分。申請電力只在需要用電時，押金是全部社團都有、不是因為食物。" },
        { q: "What happens to a club that is still setting up at 8:50 a.m.?", opts: ["It may lose its table.", "It must pay a fine.", "It is moved to table 1.", "It has to close at 4:00 p.m."], ans: 0, tag: "找細節", why: "第 2 條寫 8:40 前沒準備好就把桌子讓給候補名單。" },
        { q: "Which club does NOT need to apply by Friday?", opts: ["A club that only hangs its own banner.", "A club that will use a rice cooker.", "A club that needs a microphone.", "A club that will play a video on a laptop."], ans: 0, tag: "推論適用條款", why: "只掛自己的布條不必用電，第 4 條的申請只針對需要電力的攤位。電鍋、麥克風與筆電都要插電。" },
        { q: "What is the purpose of the last line of the notice?", opts: ["To tell clubs where to send questions.", "To remind clubs of the deposit.", "To announce the table numbers.", "To ask clubs to reply by email."], ans: 0, tag: "理解文末功能", why: "最後一行只給了詢問用的信箱，不是要求回覆，也沒有公布桌號。" }
      ]
    }
  ]
};
