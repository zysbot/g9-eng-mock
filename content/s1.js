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
    { q: "Instead of giving up, she ___ advantage of the extra week to rewrite the essay.", opts: ["took", "made", "did", "got"], ans: 0, tag: "take advantage of", why: "take advantage of 是「善加利用」。這個片語只跟 take 連用。" },
    { q: "It took her weeks to get ___ waking up at six every morning.", opts: ["used to", "use to", "used with", "using to"], ans: 0, tag: "get used to V-ing", why: "get used to 後面接名詞或動名詞，表示「逐漸習慣」。used to + 原形動詞是「過去習慣（現在已不做）」，意思不同。" },
    { q: "In addition ___ swimming, she practices the piano every evening.", opts: ["to", "for", "with", "of"], ans: 0, tag: "in addition to", why: "in addition to 是「除了…之外（還有）」，後面接名詞或動名詞，等於 besides。不要和句首副詞 In addition, 混淆。" },
    { q: "As the oldest student in the group, he was ___ for locking the clubroom every evening.", opts: ["responsible", "responsive", "response", "respectful"], ans: 0, tag: "be responsible for", why: "be responsible for 是「負責」。responsive 是「反應迅速的」，response 是名詞，意思都不符合。" },
    { q: "They argued about the route so long that they ___ up missing the first bus.", opts: ["ended", "finished", "stopped", "completed"], ans: 0, tag: "end up V-ing", why: "end up + V-ing 是「最後落得…的下場」。finish/stop/complete up 都不是固定搭配。" },
    { q: "We ___ out of paper towels halfway through the experiment.", opts: ["ran", "went", "got", "came"], ans: 0, tag: "run out of", why: "run out of 是「用完、耗盡」。go out 是外出，都不符合「東西用完」的意思。" },
    { q: "The lifeguard was told to keep ___ eye on the children near the deep end.", opts: ["an", "the", "his", "one"], ans: 0, tag: "keep an eye on", why: "keep an eye on 是「留意、看著」的固定片語，eye 前面固定用不定冠詞 an。" },
    { q: "He finally decided to give ___ his part-time job and focus on the exam.", opts: ["up", "out", "in", "off"], ans: 0, tag: "give up V-ing/N", why: "give up 是「放棄」，受詞可以是名詞或動名詞。put up 是張貼或搭起，不符合這裡的語意。" }
  ],
  grammar: [
    { q: "My grandmother ___ in this neighborhood since she got married.", opts: ["has lived", "lived", "lives", "is living"], ans: 0, tag: "現在完成式 since", why: "since + 過去時間點，表示從過去持續到現在，主句要用現在完成式 has lived。" },
    { q: "He stopped ___ his phone and looked up at the sign.", opts: ["checking", "to check", "check", "checked"], ans: 0, tag: "stop V-ing / to V", why: "stop + V-ing 是「停止做某事」。抬頭看告示表示他不再看手機，所以用 checking。stop to check 會變成「停下來去看手機」。" },
    { q: "The man ___ fixed our air conditioner left his card on the table.", opts: ["who", "whom", "which", "whose"], ans: 0, tag: "關係代名詞主格", why: "先行詞是人，關係子句裡缺的是 fixed 的主詞，所以用主格 who。whom 是受格。" },
    { q: "Neither the students nor the teacher ___ aware of the change.", opts: ["was", "were", "are", "have been"], ans: 0, tag: "neither…nor 動詞一致", why: "neither A nor B 的動詞跟最靠近的主詞一致。最近的是單數 the teacher，所以用 was。" },
    { q: "She ___ the violin for almost ten years, and she still practices every day.", opts: ["has played", "played", "is playing", "plays"], ans: 0, tag: "現在完成式 for+期間", why: "for + 一段時間，搭配現在完成式表示從過去持續到現在，所以用 has played。" },
    { q: "Remember ___ the window before you leave; it might rain this afternoon.", opts: ["to close", "closing", "close", "closed"], ans: 0, tag: "remember to V", why: "remember to V 指「記得要做（尚未做的事）」。remember V-ing 則是「記得曾經做過某事」，語意不同。" },
    { q: "Both the coach ___ the players stayed behind after practice to review the video.", opts: ["and", "or", "but", "nor"], ans: 0, tag: "both…and 對等結構", why: "both A and B 是固定的對等連接結構，表示「A 和 B 兩者都」。" },
    { q: "The novel ___ I borrowed from the library is due back next Friday.", opts: ["that", "who", "whose", "what"], ans: 0, tag: "關係代名詞受格", why: "先行詞 the novel 是物，關係子句裡缺的是 borrowed 的受詞，用受格關係代名詞 that（也可用 which）。what 不能接在先行詞後面。" }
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
    },
    {
      title: "超商打工：高一生的第一堂社會課",
      passage: "Many senior high freshmen take their first part-time job at a convenience store near school. The schedule looks simple on paper: four hours after school, twice a week. __1__ the simple schedule, the job turns out to involve far more than ringing up drinks and instant noodles.\n\nNew hires are often surprised that a ten-minute late arrival can leave a shift short-staffed, and that a customer's complaint about cold coffee is, in the manager's eyes, __2__ serious as a cash register that does not balance. Students who treat the job casually usually quit within a month.\n\nThose who stay longer say the job teaches a lesson __3__ no textbook can replace: how to stay calm when three customers are waiting and the machine jams. One student, now in her second year at the same store, says she __4__ dread the evening rush; now she treats it as a short, timed puzzle.\n\nManagers at several chains report that students who keep a part-time job through senior high __5__ to describe themselves, in later job interviews, as people who do not panic under pressure.",
      gloss: "ring up 結帳；short-staffed 人手不足；balance (收支)兜得攏",
      items: [
        { opts: ["Despite", "Although", "Because of", "Due to"], ans: 0, tag: "despite + 名詞", why: "despite 後面直接接名詞片語 the simple schedule，表示「儘管」。although 是連接詞，後面要接一個完整子句，不能直接接名詞。" },
        { opts: ["as", "so", "too", "very"], ans: 0, tag: "as…as 同等比較", why: "此處要完成 as serious as（和…一樣嚴重）的同等比較句型。so…as 只用於否定句，不能用於肯定句。" },
        { opts: ["that", "what", "whom", "whose"], ans: 0, tag: "關係代名詞受格（可省略）", why: "先行詞 a lesson 是物，關係子句裡省略的是 replace 的受詞，用受格 that（也可用 which，或整個省略）。what 不能接在先行詞後面。" },
        { opts: ["used to", "is used to", "use to", "was used to"], ans: 0, tag: "used to V 過去習慣", why: "used to + 原形動詞表示「過去的習慣（現在已不同）」，與後句 now she treats it 形成今昔對比。is used to 是「已經習慣」，語意相反。" },
        { opts: ["have come", "came", "come", "had come"], ans: 0, tag: "現在完成式 come to V", why: "come to V 是「逐漸開始（相信、覺得）」，此處指經理們長期觀察後持續累積的印象，用現在完成式 have come。" }
      ]
    }
  ],
  wordbank: [
    {
      title: "畢業生留下來的制服",
      passage: "Every June, as the school year ends, a corner of the activity center at one senior high school in Taichung fills with uniforms. Graduating students bring in shirts and jackets they will never wear again, and first-year students come looking for a second set that they cannot __1__ to buy new.\n\nThe swap began four years ago, when a homeroom teacher noticed that several students owned only one winter jacket. Washing it on a rainy weekend meant arriving at school the next Monday __2__ warm enough. A second jacket cost more than a thousand dollars, which not every family could spare.\n\nThe rules are simple. Anything brought in must be clean and in reasonable __3__ \u2014 a missing button is fine, a torn sleeve is not. Clothes that are badly __4__ are set aside and sent for recycling instead. Student __5__ sort everything by size over two afternoons.\n\nWhat surprised the organizers was the __6__. In the first year they expected perhaps thirty students; more than two hundred came. Some were there to __7__ a jacket that no longer fit, others simply to take one home.\n\nThe teacher who started it says the point was never only to __8__ costs. Students who had never spoken to each other ended up folding shirts side by side, and a few __9__ joined the club that runs the swap. Several who came in their first year to take a jacket home now return each June to __10__ one of their own.",
      gloss: "swap \u4ea4\u63db\uff1bhomeroom teacher \u5c0e\u5e2b\uff1bsleeve \u8896\u5b50\uff1borganizer \u4e3b\u8fa6\u8005\uff1bset aside \u6514\u5728\u4e00\u65c1",
      pool: ["afford", "barely", "condition", "demand", "donate", "eventually", "reduce", "replace", "volunteers", "worn"],
      items: [
        { ans: 0, tag: "\u6587\u610f\u9078\u586b\uff1a\u642d\u914d\u8a5e", why: "cannot afford to V \u662f\u300c\u8ca0\u64d4\u4e0d\u8d77\u300d\u7684\u56fa\u5b9a\u7528\u6cd5\uff0c\u8207\u5f8c\u6587\u300c\u4e00\u4ef6\u5916\u5957\u4e00\u5343\u591a\u584a\u300d\u547c\u61c9\u3002\u5176\u4ed6\u52d5\u8a5e\u90fd\u4e0d\u80fd\u63a5 to V \u8868\u300c\u8ca0\u64d4\u5f97\u8d77\u300d\u3002" },
        { ans: 1, tag: "\u6587\u610f\u9078\u586b\uff1a\u8a5e\u6027\u5224\u65b7\uff08\u526f\u8a5e\uff09", why: "\u7a7a\u683c\u5f8c\u63a5\u5f62\u5bb9\u8a5e warm\uff0c\u8981\u526f\u8a5e\u4fee\u98fe\u3002barely warm enough \u662f\u300c\u5e7e\u4e4e\u4e0d\u5920\u6696\u300d\uff1beventually \u662f\u6642\u9593\u526f\u8a5e\uff0c\u653e\u9032\u53bb\u8a9e\u610f\u4e0d\u901a\u3002" },
        { ans: 2, tag: "\u6587\u610f\u9078\u586b\uff1a\u642d\u914d\u8a5e", why: "in reasonable condition \u662f\u300c\u72c0\u6cc1\u9084\u7b97\u597d\u300d\u7684\u56fa\u5b9a\u8aaa\u6cd5\uff0c\u5f8c\u6587\u7528\u6389\u6263\u5b50\u8207\u7834\u8896\u5b50\u4f86\u89e3\u91cb\u4ec0\u9ebc\u53eb reasonable\u3002" },
        { ans: 9, tag: "\u6587\u610f\u9078\u586b\uff1a\u8a5e\u6027\u5224\u65b7\uff08\u5f62\u5bb9\u8a5e\uff09", why: "badly worn \u662f\u300c\u78e8\u640d\u56b4\u91cd\u300d\u3002\u9019\u4e00\u683c\u8981\u4e00\u500b\u80fd\u88ab badly \u4fee\u98fe\u3001\u4e14\u8aaa\u660e\u8863\u670d\u72c0\u614b\u7684\u5f62\u5bb9\u8a5e\uff0c\u8207\u524d\u4e00\u6bb5 in reasonable condition \u6b63\u597d\u76f8\u53cd\u3002" },
        { ans: 8, tag: "\u6587\u610f\u9078\u586b\uff1a\u8a5e\u6027\u5224\u65b7\uff08\u540d\u8a5e\uff09", why: "Student \u5f8c\u9762\u8981\u4e00\u500b\u8907\u6578\u540d\u8a5e\u7576\u4e3b\u8a5e\uff0c\u914d\u5f8c\u9762\u7684\u52d5\u8a5e sort\u3002\u53ea\u6709 volunteers \u662f\u8907\u6578\u4eba\u7269\u540d\u8a5e\u3002" },
        { ans: 3, tag: "\u6587\u610f\u9078\u586b\uff1a\u4e0a\u4e0b\u6587\u908f\u8f2f", why: "\u5f8c\u6587\u300c\u672c\u4f86\u4f30\u8a08\u4e09\u5341\u4eba\uff0c\u7d50\u679c\u4f86\u4e86\u5169\u767e\u591a\u4eba\u300d\uff0c\u8b93\u4e3b\u8fa6\u8005\u610f\u5916\u7684\u662f\u300c\u9700\u6c42\u300d\u3002condition \u96d6\u7136\u4e5f\u662f\u540d\u8a5e\uff0c\u4f46\u5df2\u5728\u7b2c 3 \u683c\u7528\u904e\uff0c\u4e14\u8207\u4eba\u6578\u7121\u95dc\u3002" },
        { ans: 7, tag: "\u6587\u610f\u9078\u586b\uff1a\u4e0a\u4e0b\u6587\u908f\u8f2f", why: "\u300c\u66ff\u63db\u4e00\u4ef6\u5df2\u7d93\u4e0d\u5408\u8eab\u7684\u5916\u5957\u300d\u7528 replace\u3002donate \u662f\u6350\u51fa\uff0c\u8207\u300c\u4f86\u627e\u8863\u670d\u300d\u7684\u8a9e\u5883\u76f8\u53cd\u3002" },
        { ans: 6, tag: "\u6587\u610f\u9078\u586b\uff1a\u642d\u914d\u8a5e", why: "reduce costs \u662f\u300c\u964d\u4f4e\u6210\u672c\u300d\u7684\u56fa\u5b9a\u640d\u914d\u3002replace costs \u4e0d\u6210\u8a71\uff0c\u4e14 replace \u5df2\u5728\u524d\u4e00\u683c\u7528\u904e\u3002" },
        { ans: 5, tag: "\u6587\u610f\u9078\u586b\uff1a\u8a5e\u6027\u5224\u65b7\uff08\u526f\u8a5e\uff09", why: "\u300c\u5f8c\u4f86\u6709\u5e7e\u500b\u4eba\u52a0\u5165\u4e86\u793e\u5718\u300d\uff0c\u7528 eventually \u8868\u7d93\u904e\u4e00\u6bb5\u6642\u9593\u5f8c\u3002barely \u5df2\u5728\u7b2c 2 \u683c\u7528\u904e\uff0c\u610f\u601d\u4e5f\u4e0d\u5408\u3002" },
        { ans: 4, tag: "\u6587\u610f\u9078\u586b\uff1a\u4e0a\u4e0b\u6587\u908f\u8f2f", why: "\u7576\u5e74\u4f86\u62ff\u8863\u670d\u7684\u4eba\uff0c\u73fe\u5728\u56de\u4f86\u300c\u6350\u51fa\u300d\u81ea\u5df1\u7684\u5236\u670d\uff0c\u7528 donate\uff0c\u5168\u6587\u4ee5\u6b64\u6536\u5c3e\u3002" }
      ]
    }
  ],
  structure: [
    {
      title: "為什麼教室開始把座位排成ㄇ字形",
      passage: "A growing number of senior high classrooms in Taiwan have swapped straight rows of desks for a U-shape, with students facing the center rather than the back of the person in front. __1__\n\nThe change followed a small classroom study at a teacher-training college. Students in U-shaped rooms asked twice as many questions during discussion periods as students taught the same subject in straight rows. __2__\n\nTeachers who adopted the layout point to a simple reason: in a U-shape, every student can see every other student's face, not just the back of their head. __3__\n\nNot every teacher is convinced. __4__ A U-shape also takes up more floor space, which is a real problem in older buildings with smaller rooms.\n\nSeveral schools have settled on a middle path. __5__ The straight rows return whenever a test is being given.",
      gloss: "swap 替換；layout 排列方式；discussion period 討論時段",
      items: [
        { q: "空格 1", opts: ["The seats are not just rearranged; the goal is to make it easier for students to see one another.", "The desks were donated by a furniture company last year.", "Most schools have shortened each class period by ten minutes.", "Teachers now grade class participation instead of homework."], ans: 0, tag: "篇章結構：引出主旨", why: "首句描述座位改成ㄇ字形，這一格要點出改排座位背後真正的目的——讓學生彼此看得到，才能接到下一段的研究結果。" },
        { q: "空格 2", opts: ["The pattern held across three different subjects, not just one.", "The college later closed its teacher-training program.", "Only transfer students took part in the study.", "The rows were measured with a tape before class began."], ans: 0, tag: "篇章結構：補強研究細節", why: "前句說提問次數多了一倍，這一格要補一個細節證明這不是單一科目的偶然，才能支撐後面教師採用這個排法的理由。" },
        { q: "空格 3", opts: ["Hesitation to speak often comes from imagining the reaction of classmates sitting behind you, and a U-shape removes that worry.", "Students in the back row often fall asleep during long lectures.", "The desks in a U-shape are easier to clean after class.", "Teachers can walk to the board more quickly in a U-shape."], ans: 0, tag: "篇章結構：承接解釋", why: "前句說每個學生都能看到彼此的臉，這一格要接續解釋「看得到臉」為什麼能讓學生更敢發言。" },
        { q: "空格 4", opts: ["Some argue that facing classmates directly can be distracting for students who are easily embarrassed.", "Some argue that the furniture is too expensive to replace.", "Some argue that the study was conducted too long ago to matter.", "Some argue that straight rows look neater to visitors."], ans: 0, tag: "篇章結構：引出反對意見", why: "本句開頭說不是所有老師都認同，這一格要先給出一個具體的反對理由，才能和後面「佔用更多空間」這個另一個缺點並列。" },
        { q: "空格 5", opts: ["Classrooms switch to the U-shape for discussion lessons and back to straight rows for lectures and exams.", "Classrooms keep the U-shape every day except Monday.", "Classrooms let each student choose a layout individually.", "Classrooms removed desks altogether to save space."], ans: 0, tag: "篇章結構：收束回應", why: "段首說學校找到折衷辦法，末句說考試時會換回直排，中間要先說明這個折衷辦法的具體內容，前後才連得起來。" }
      ]
    }
  ],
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
    },
    {
      title: "自習教室借用辦法",
      passage: "Quiet Study Room — Reservation Rules (Library, 2nd Floor)\n\n1. The room holds up to six students and may be booked only by a group of three or more.\n2. Bookings open on the library website every Monday at 8:00 a.m. for the following week.\n3. A group may book at most two one-hour slots per week. A group that misses a booked slot without canceling it at least one hour in advance loses booking rights for two weeks.\n4. Food is not allowed, but a sealed water bottle is fine.\n5. The last booking each day ends at 8:30 p.m., when the library closes the floor for cleaning.\n6. Groups must leave the whiteboard as they found it; a photo is taken by staff before and after each booking.\n\nContact: library@example.edu.tw",
      gloss: "reservation 預約；slot 時段；in advance 事先",
      items: [
        { q: "A group of two students wants to use the room together. What will happen?", opts: ["Their request will not be accepted.", "They must bring a third student within the hour.", "They will be charged a fee.", "They may use the room for only thirty minutes."], ans: 0, tag: "條件判讀", why: "第 1 條規定預約至少要三人以上的小組，兩個人不符合最低人數。" },
        { q: "A group booked a slot for Tuesday at 4 p.m. but decided at 3:50 p.m. not to come. What is the result?", opts: ["They lose their booking rights for two weeks.", "They are asked to pay for the cleaning.", "Nothing happens because they are still in the library.", "They may use the room the next day instead."], ans: 0, tag: "找細節", why: "第 3 條規定取消要在一小時前，這裡只提前十分鐘，算是未取消而缺席，會被取消兩週的預約資格。" },
        { q: "Why does the library take photos of the whiteboard?", opts: ["To check that each group leaves it the way they found it.", "To record who used the room each day.", "To advertise the room on the website.", "To count how many students attend."], ans: 0, tag: "推論用途", why: "第 6 條把拍照直接與「保持白板原狀」的規定連在一起，拍照是用來對照使用前後，不是出勤紀錄。" },
        { q: "What time does the room become unavailable for the day?", opts: ["8:30 p.m.", "8:00 a.m.", "Whenever the last group leaves.", "After two one-hour slots."], ans: 0, tag: "找細節", why: "第 5 條寫最後一個預約時段到 8:30 p.m. 結束、圖書館隨即清場。8:00 a.m. 是開放線上預約的時間，不是關閉時間。" }
      ]
    },
    {
      title: "置物櫃抽籤公告",
      passage: "Locker Draw — Notice to All First-Year Students\n\nThere are 420 lockers in the first-year corridor and 462 students, so not everyone who applies will get one. Please read before you apply.\n\n1. Apply online between March 3 and March 10. One application per student. A second application from the same student cancels both.\n2. Students who travel to school by train or by intercity bus are placed in Group A and are drawn first. Everyone else is in Group B.\n3. Group A students must upload a photo of a monthly pass. An expired pass is not accepted. Applications without a valid photo move to Group B.\n4. The draw is held on March 12 in the student activity center. Any student may watch.\n5. Students who are not drawn join a waiting list in draw order. Lockers that open up during the year go to the waiting list, not to a new draw.\n6. A locker left unlocked twice is taken back and passed to the waiting list.\n\nQuestions: ask your homeroom teacher first. The student affairs office answers only questions your teacher cannot.",
      gloss: "locker 置物櫃；draw 抽籤；intercity bus 國道客運；monthly pass 月票；expired 過期的；waiting list 候補名單",
      items: [
        { q: "A student who takes the train to school uploads a photo of a pass that ran out last month. What happens to her application?", opts: ["It is moved to Group B.", "It is cancelled completely.", "It is drawn first with the rest of Group A.", "She is asked to upload a new photo before March 12."], ans: 0, tag: "條件判讀", why: "第 3 條寫得很直接：過期月票不算，沒有有效照片的申請「移到 B 組」。申請沒有被取消，只是失去優先權；補件與延期在公告裡都沒有提到。" },
        { q: "Why does the notice say the draw will be held in the student activity center?", opts: ["Because the lockers are stored there.", "Because students are allowed to watch it.", "Because the office is too small for 462 students.", "Because applications are collected there on the day."], ans: 1, tag: "理解文末功能", why: "第 4 條在講完地點後只補一句 Any student may watch，可見提到場地是為了說明開放旁觀。公告從頭到尾沒有提置物櫃存放地點，申請也是線上進行。" },
        { q: "A locker becomes free in October because a student transfers to another school. According to the notice, who gets it?", opts: ["Nobody, until the next school year.", "The first student on the waiting list.", "Any student who applies again in October.", "A student in Group A who was not drawn."], ans: 1, tag: "推論適用條款", why: "第 5 條規定學期中空出來的櫃子給候補名單，而且特別寫明 not to a new draw。候補順序是依抽籤順序排的，與原本在哪一組無關。" },
        { q: "What does the last line tell students to do?", opts: ["Email the student affairs office with any question.", "Check the notice again before asking anything.", "Go to their homeroom teacher before the office.", "Bring questions to the draw on March 12."], ans: 2, tag: "理解文末功能", why: "最後一行要學生先問導師，學務處只回答導師答不出來的問題，等於設了一道先後順序。公告沒有提供 email，也沒有說可以在抽籤當天發問。" }
      ]
    }
  ]
};
