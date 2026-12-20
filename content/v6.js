// 第六冊（九下）as soon as / as long as / while、too...to、so...that、either or / neither nor、附和句、片語動詞、總複習
module.exports = {
  vol: 6,
  label: "第六冊（九下）",
  focus: "連接詞總整理、too...to、so...that、either / neither、附和句、片語動詞",
  phrase: [
    { q: "I will call you ___ I get to the station.", opts: ["as soon as","as much","as well as","as far as"], ans: 0, tag: "as soon as", why: "到站這個動作一發生就打電話，用 as soon as。這裡談時間點；as far as 可用於距離或所知範圍。" },
    { q: "You can borrow my notes on one condition. You can keep them tonight ___ you give them back tomorrow.", opts: ["as long as","so that","as soon as","unless"], ans: 0, tag: "as long as", why: "on one condition 指借筆記有一個條件，也就是明天還。as long as 是「只要」。as soon as 說的是時間，so that 引出目的，unless 會把歸還這個條件反過來。" },
    { practiceKind: "grammar", q: "The soup was ___ hot to drink, so I waited a while.", opts: ["too", "so", "very", "enough"], ans: 0, tag: "too...to", why: "too + 形容詞 + to V 是「太…以致於不能…」。so 要搭 that 子句，very 不能接 to V。" },
    { practiceKind: "grammar", q: "He was ___ tired that he fell asleep on the sofa.", opts: ["so", "too", "very", "such"], ans: 0, tag: "so...that", why: "後半句交代累到什麼程度：他在沙發上睡著了。用 so tired that 表示「累到……」。too tired to 接原形動詞，such 要搭名詞詞組，例如 such a tiring day。" },
    { practiceKind: "grammar", q: "Neither my brother ___ I like durian.", opts: ["nor", "or", "and", "but"], ans: 0, tag: "neither...nor", why: "neither A nor B 表示「A 和 B 都不」。若要表示兩者擇一，可以用 either A or B。" },
    { practiceKind: "grammar", q: "You can pay ___ in cash or by credit card.", opts: ["either", "neither", "both", "not only"], ans: 0, tag: "either...or", why: "現金、信用卡任選一種都可以，可用 either A or B 表示。單用 or 也能連接兩種方式。both 要搭 and，neither 和 not only 在這類成對句型中分別搭 nor 和 but also。" },
    { practiceKind: "grammar", q: "A: I don’t like scary movies. B: Same here. ___.", opts: ["Neither do I", "So do I", "Neither I do", "So am I"], ans: 0, tag: "附和句", why: "對方是否定句，附和要用 Neither + 助動詞 + 主詞，而且要倒裝 → Neither do I。" },
    { practiceKind: "grammar", q: "She has already handed in her report. — ___ .", opts: ["So have I", "So do I", "Neither have I", "So I have"], ans: 0, tag: "附和句", why: "對方用現在完成式的肯定句，附和用 So + have + 主詞，助動詞要跟著前句。" },
    { q: "I’ll be away for three days. Could you ___ my dog and give her food every morning?", opts: ["look after","look for","look at","look up"], ans: 0, tag: "look after", why: "離家三天，需要有人每天餵狗，說的是照顧牠。look for 是到處找牠，沒有餵食照料的意思。" },
    { q: "We ran out ___ paper right before the test.", opts: ["of", "for", "with", "in"], ans: 0, tag: "run out of", why: "run out of 是「用完、耗盡」，of 不能省略。" },
    { q: "He turned ___ the job because the pay was too low.", opts: ["down", "off", "into", "up"], ans: 0, tag: "turn down", why: "turn down 是「拒絕」（也可以是調小聲）。turn off 是關掉，turn into 是變成。" },
    { q: "Don't put ___ your homework until the last day.", opts: ["off", "on", "out", "away"], ans: 0, tag: "put off", why: "put off 是「拖延」。put on 是穿上，put away 是收起來。" },
    { q: "I came ___ an old photo while I was cleaning my desk.", opts: ["across", "over", "into", "along"], ans: 0, tag: "come across", why: "come across 是「偶然發現、碰見」。come over 是過來，come along 是一起來。" },
    { q: "She grew ___ in Tainan and moved to Taipei after college.", opts: ["up", "on", "out", "into"], ans: 0, tag: "grow up", why: "grow up 是「長大」。注意跟 grow 單獨用（種植、成長）意思不同。" },
    { q: "Please ___ off your shoes before you come in.", opts: ["take", "call", "put", "turn"], ans: 0, tag: "take off", why: "take off 是「脫掉」。call off 是取消，put off 是延期，turn off 是關掉，都不能用在鞋子。" },
    { practiceKind: "grammar", q: "___ I was waiting for the bus, I read two chapters of my book.", opts: ["While","As soon as","During","Until"], ans: 0, tag: "while", why: "while 引導一段持續的時間，搭配進行式 was waiting。as soon as 是瞬間，意思不合。" },
    { q: "He wanted to be a doctor, but he ___ up becoming a teacher.", opts: ["ended", "finished", "stopped", "turned"], ans: 0, tag: "end up V-ing", why: "end up + V-ing 是「最後演變成…」的固定說法。stop up 是塞住、turn up 是出現，都不合語意；finished 也不是這個固定說法用的動詞。" },
    { q: "I finally figured ___ how to fix the bike.", opts: ["out", "up", "off", "into"], ans: 0, tag: "figure out", why: "figure out 是「想通、弄清楚」。up、off、into 和 figure 搭配都沒有「想通、弄清楚」的意思。" },
    { q: "The teacher pointed ___ three mistakes in my writing.", opts: ["out","up","away","off"], ans: 0, tag: "point out", why: "point out 是「指出」。up、away、off 和 point 搭配都不是「指出（錯誤）」。" },
    { q: "Only half of the class showed ___ for the extra class on Saturday.", opts: ["up", "off", "out", "over"], ans: 0, tag: "show up", why: "show up 是「出現、現身」。show off 是炫耀；out、over 和 show 搭配也沒有「出席」的意思。" },
    { q: "My computer broke ___ right before the deadline.", opts: ["down", "off", "out", "up"], ans: 0, tag: "break down", why: "break down 是「（機器）故障」。break off 是折斷或中斷，break out 是爆發，break up 是分手或打碎，都不是機器故障。" },
    { q: "Study hard this week so you can catch ___ with the class.", opts: ["up", "on", "off", "out"], ans: 0, tag: "catch up with", why: "catch up with 是「趕上」。catch on 是流行或聽懂，catch out 是抓到別人的錯，off 也組不成「趕上」的意思。" },
    { q: "I don't ___ waiting a few more minutes; we're not in a hurry.", opts: ["mind", "mean", "miss", "matter"], ans: 0, tag: "一字多義 mind", why: "mind 在這裡是「介意」，don't mind + V-ing 是不介意做某事。mean 是意思或打算，miss 是錯過或想念，matter 當動詞的主詞要是事情（It doesn't matter）。" },
  ],
  grammar: [
    { q: "Moai statues ___ by people all over the world for many years.", opts: ["have been visited", "have visited", "were visiting", "visit"], ans: 0, tag: "現在完成被動", why: "for many years 要用現在完成式，而雕像是被參觀的，所以是 have been + 過去分詞。" },
    { q: "This question is too hard ___ .", opts: ["to answer", "answering", "answer", "answered"], ans: 0, tag: "too...to", why: "too + 形容詞 + to + 原形動詞。這個句型本身就有否定意味，不用再加 not。" },
    { q: "It was ___ a boring speech that half of the students fell asleep.", opts: ["such", "so", "too", "very"], ans: 0, tag: "such...that", why: "such + a/an + 形容詞 + 名詞 + that。如果要用 so，就要寫 so boring a speech。" },
    { q: "A: Your sister can play the piano, right? B: Yes, she can, and ___.", opts: ["so can I","so do I","neither can I","so am I"], ans: 0, tag: "肯定附和", why: "B 先肯定姊妹會彈，and 後面補充自己也會。前句的助動詞是 can，所以用 so can I。neither 用在否定附和。" },
    { q: "He is a famous writer, ___ he?", opts: ["isn't", "doesn't", "is", "wasn't"], ans: 0, tag: "附加問句", why: "前句用 be 動詞 is 的肯定，附加問句用 isn't he。助動詞要跟著前句的動詞類型。" },
    { q: "My sister and I have been in the same club ___ three years.", opts: ["for","since","in","from"], ans: 0, tag: "for + 期間", why: "three years 是時間長度，用 for。若是起點才用 since，例如 since last April。" },
    { q: "Either you or your brother ___ to help Mom tonight.", opts: ["has", "have", "having", "are"], ans: 0, tag: "either...or 的動詞", why: "either A or B 當主詞時，動詞跟著較近的 B（your brother，單數），所以用 has。have、are 是跟著 you 或複數的形式，不合較近的 your brother；having 不能單獨當句子的動詞。" },
    { q: "One answer says the meeting is on Friday, and the other says it is on Sunday. The meeting is on Saturday. ___ answer is correct.", opts: ["Neither","Either","Both","Each"], ans: 0, tag: "neither 表兩者皆否", why: "兩個答案分別是週五、週日，和真正的週六都不同，所以 Neither。Either 指兩者可擇一，這裡兩個都不合。" },
    { q: "The lights will go out as soon as the movie ___.", opts: ["starts","will start","starting","start"], ans: 0, tag: "時間子句", why: "電影還沒開始，但 as soon as 引導的時間子句用現在式表示未來。movie 是單數，所以用 starts。" },
    { q: "The homework ___ in before Friday, or you will lose points.", opts: ["must be handed", "must hand", "must handing", "must to hand"], ans: 0, tag: "助動詞 + 被動", why: "作業是被交的，助動詞 must 後面接 be + 過去分詞。" },
    { q: "The hall was so full ___ we had to stand outside.", opts: ["that","to","as","than"], ans: 0, tag: "so…that", why: "大廳擠到大家只好站在外面。後面是完整句子，用 so 加形容詞再接 that。" },
    { q: "Not only the students ___ also the teachers enjoyed the trip.", opts: ["but", "and", "or", "so"], ans: 0, tag: "not only...but also", why: "not only the students but also the teachers 表示享受這趟旅行的，除了學生還有老師。看到 not only 和 also 分別帶出兩群人，就用 but also 接第二群。" },
    { q: "She is ___ young to drive a car.", opts: ["too", "so", "very", "such"], ans: 0, tag: "too...to", why: "too + 形容詞 + to V，表示「太年輕以致於不能開車」。" },
    { q: "I like tea, and my sister does ___.", opts: ["too", "either", "neither", "so"], ans: 0, tag: "附和句（肯定句尾 too）", why: "肯定句的附和除了用 So + 助動詞 + 主詞的倒裝形式，也可以直接在句尾加 too，兩種都是「也是」的意思。" },
    { q: "The library lent six tablets to our class. The librarian asked us to return ___ together in one box.", opts: ["them", "it", "one", "ourselves"], ans: 0, tag: "代名詞指涉", why: "six tablets 是要一起歸還的六台平板，受格用 them。it 只能指單一事物，one 會變成僅還一台，ourselves 會把要歸還的物品變成我們自己。" },
    { q: "The reason ___ he was late is that his bike broke down.", opts: ["why", "because", "what", "for"], ans: 0, tag: "關係副詞 why", why: "先行詞是 the reason，後面接完整子句說明原因，用關係副詞 why。because 不能直接接在 the reason 後面修飾它。" },
    { q: "I ___ English for six years, and I still study it every day.", opts: ["have studied", "studied", "study", "am studying"], ans: 0, tag: "時態判斷", why: "for six years 加上 still study every day，表示從過去持續到現在，用現在完成式。studied 只講過去，和「現在還在學」衝突。" },
    { q: "Tell me ___ , and I will help you carry it.", opts: ["which bag is yours", "which is your bag?", "which bag yours is", "is which bag yours"], ans: 0, tag: "間接問句", why: "間接問句放進句子裡要用陳述語序：疑問詞 + 主詞 + 動詞，所以是 which bag is yours，而且不加問號。" },
  ],
  cloze: [
    {
      title: "一則被取消的旅行",
      passage: "Our class trip to Green Island __1__ off last week because of the typhoon. We spent three months planning it, so everyone was disappointed. \"We will go __2__ the sea is safe again,\" our teacher said. Some students wanted to go anyway, but the ferry was __3__ dangerous to take. Neither the teacher __4__ the parents would agree to that. In the end, we watched a film about the island in the classroom.",
      gloss: "ferry 渡輪",
      items: [
        { opts: ["was called", "called", "has called", "is calling"], ans: 0, tag: "被動 + 片語動詞", why: "旅行是被取消的，過去時間，所以是 was called off。片語動詞變被動時，介副詞 off 留在後面。" },
        { opts: ["as soon as","so that","while","though"], ans: 0, tag: "as soon as", why: "「海一安全就去」用 as soon as 表示一…就…。so that 表目的，while 表同時進行，though 表讓步，都接不上「海安全了就去」。" },
        { opts: ["too", "so", "very", "such"], ans: 0, tag: "too...to", why: "too + 形容詞 + to V：太危險以致不能搭。so 要配 that 子句。" },
        { opts: ["nor", "or", "and", "but"], ans: 0, tag: "neither...nor", why: "Neither A nor B 是固定搭配，表示兩者都不同意。" }
      ]
    },
    {
      title: "專心的方法",
      passage: "Many students say they can focus __1__ in the morning nor at night. If that sounds like you, try this. Put your phone in another room __2__ you sit down. Then work for twenty-five minutes and rest for five. The method is __3__ simple that anyone can try it today. My friend Ray has used it since September, and he now finishes his homework earlier. “I used to spend the whole evening on it. __4__,” he says. I have tried it too, and so has my sister.",
      items: [
        { opts: ["neither", "either", "both", "not only"], ans: 0, tag: "neither...nor", why: "後面有 nor，前面就要用 neither，組成 neither A nor B（兩者都不）。either 要配 or，both 要配 and。" },
        { opts: ["as soon as", "as long as", "because", "so that"], ans: 0, tag: "as soon as", why: "「一坐下來就把手機放到別的房間」用 as soon as 表示緊接的時間。as long as 表條件「只要」，because 表原因，so that 表目的，都說明不了放手機和坐下的先後。" },
        { opts: ["so", "too", "very", "such"], ans: 0, tag: "so...that", why: "so + 形容詞 + that + 子句。such 後面需要名詞。" },
        { opts: ["Now I have time to read before bed","Now my homework takes even longer","Now I only work when my phone is near me","Now I never get any rest between tasks"], ans: 0, tag: "從比較選句", why: "前文說他現在較早完成作業，且練習有五分鐘休息。多出睡前閱讀時間符合這個改變。takes even longer 和較早寫完矛盾；phone is near me 違反把手機放別間；never get any rest 不符休息五分鐘。" }
      ]
    },
    {
      title: "感謝那些幫過你的人",
      passage: "Last month, our school started a project called \"Thank You Notes.\" Each student wrote to someone __1__ helped them that year. I wrote to Mr. Chang, the guard at the back gate. He has stood there every morning __2__ I was in the seventh grade. When it rains, he lends umbrellas to students who forget theirs, and he never asks for them __3__ . My note was short, but he read it twice and smiled. \"__4__ the note is from a student, it means a lot to me,\" he said.",
      items: [
        { opts: ["who", "which", "whose", "what"], ans: 0, tag: "關係代名詞主格", why: "先行詞 someone 是人，子句裡缺主詞，用 who。" },
        { opts: ["since", "for", "while", "until"], ans: 0, tag: "since 子句", why: "主句是現在完成式 has stood，後面接「自從我七年級以來」，用 since。for 後面接一段時間，不接子句；while 表同時進行，until 表「直到」，都不能配現在完成式說明起點。" },
        { opts: ["back", "up", "off", "over"], ans: 0, tag: "ask back", why: "ask for them back 是「要回來」。這裡強調他從不催還傘。" },
        { opts: ["As long as", "As soon as", "So that", "Even"], ans: 0, tag: "as long as", why: "「只要是學生寫的，就很有意義」用 As long as 表示條件。" }
      ]
    },
    {
      title: "減少手機使用時間",
      passage: "My parents decided we __1__ not use our phones before dinner because that was the new rule at home. At first I was upset, but after a week, I found I had more time to read. My little brother was __2__ angry that he refused to eat dinner with us. \"__3__ I finish my homework early, I don't want any rules,\" he said. My mother told him, \"Neither you __4__ your brother will get a new game this month if you keep talking like that.\"",
      items: [
        { opts: ["could","might","must to","were"], ans: 0, tag: "過去的許可", why: "父母訂下吃飯前不能用手機的家規。could not 指過去的限制。might not 只說可能不做，與家規不合。" },
        { opts: ["so", "too", "such", "very"], ans: 0, tag: "so...that", why: "so + 形容詞 + that + 子句：so angry that he refused to eat dinner with us。too 要用 too…to，不接 that 子句；such 後面要接名詞；very 不能和 that 子句構成結果句。" },
        { opts: ["Even if","As long as","So that","In spite of"], ans: 0, tag: "even if", why: "「就算我提早寫完功課，我也不想要有規定」是一種讓步語氣，用 Even if 表示「就算」。" },
        { opts: ["nor", "or", "and", "but"], ans: 0, tag: "neither...nor", why: "Neither A nor B 是固定搭配。這句是 Neither you nor your brother will get...，表示兩個人都拿不到。either 才配 or。" }
      ]
    }
  ],
  reading: [
    {
      title: "一則新聞與兩則留言",
      passage: "Fictional school news: A video of a stray dog \"saving\" a child at a beach in Yilan has been shared more than two hundred thousand times this week. In the video, a dog runs into the water and pulls a boy's shirt. The boy walks back to the beach. Many people called the dog a hero.\n\nComment 1 (Lin): I was there that day. The water was shallow, and the boy's father was only three meters away. The dog often plays like that with everyone. That’s why I don’t think the dog rescued him.\n\nComment 2 (Amy): Even if the boy was not in danger, the video made thousands of people smile. Is that not enough? But I agree that we should not call it a rescue.\n\nEditor's note: We have added Lin's information to the article. We are sorry that our first title said \"Dog Saves Boy from Drowning.\"",
      gloss: "rescue 救援；shallow 淺的",
      items: [
        { q: "Which best describes Lin’s view of the video?", opts: ["The boy was not really in danger.", "The dog belongs to her.", "The video was made by a company.", "The water was very deep."], ans: 0, tag: "找觀點", why: "Lin 說水淺、爸爸在旁，又說狗平常會這樣玩。這些是支持 Lin 看法的線索。狗是流浪狗，belongs to her 沒有根據；made by a company 文中沒提；Lin 明說水淺，The water was very deep 正好相反。" },
        { q: "What do Lin and Amy agree on?", opts: ["The event should not be called a rescue.","The dog was a hero because it pulled the boy out.","The video should be deleted.","The boy's father should have stayed closer to him."], ans: 0, tag: "比較觀點", why: "Amy 最後說 I agree that we should not call it a rescue，這是兩人唯一的共識。這類題要找兩段裡重疊的部分。" },
        { q: "Why did the editor write the note?", opts: ["Because the first title was not accurate.","Because Lin wanted the dog to be called a hero.","Because the video was deleted.","Because the dog was taken home."], ans: 0, tag: "理解目的", why: "編輯為第一版標題「救人」道歉，並補上 Lin 的說法，表示承認原標題不準確。" }
      ]
    },
    {
      title: "十個舊時鐘",
      passage: "At a school repair day, students could bring in an old clock that no longer worked. The repair team did not promise to fix every clock. “Some clocks only need a new battery,” said team member Ivy. “Others can help us fix another clock.”\n\nAt the morning table, the team received ten clocks. Six needed only a new battery. Two could not be fixed, but the team took some good parts from them. The other two needed those very parts.\n\nIn the afternoon, a visitor wanted to take the two broken clocks to the trash can without opening them. Ivy pointed to the eight working clocks on the table. “Look again,” she said.",
      items: [
        { q: "How many clocks were made to work without getting parts from another clock?", opts: ["Six.","Two.","Eight.","Ten."], ans: 0, tag: "區分子集合與總數", why: "六個只換新電池。八個是總修好數，其中兩個用了其他鐘的零件。" },
        { q: "Why were the two clocks that could not be fixed useful?", opts: ["They provided parts for two other clocks.","They showed students how to make new batteries.","They helped the team find the missing clocks.","They could still show the correct time."], ans: 0, tag: "連結指涉與因果", why: "第二段先說拆到好零件，再說另外兩個正需要 those very parts。兩句一起讀即可得知用途。" },
        { q: "What does Ivy most likely mean by “Look again”?", opts: ["Even broken things can help us repair other things.","The clocks on the table all show the wrong time.","Those clocks should go into the trash can now.","The visitor did not bring enough clocks."], ans: 0, tag: "推敲話中用意", why: "Ivy 指著修好的鐘，提醒訪客想起其中兩個受益於拆下的零件。should go into the trash can now 正是 Ivy 想阻止的；show the wrong time、did not bring enough clocks 文中都沒提到。" }
      ]
    },
    {
      title: "畢業前的信",
      passage: "To the person who will sit at this desk next year,\n\nI am leaving this note in the drawer because I have wanted to read one like it for three years. Nobody left me anything, so I am starting it.\n\nFirst, the window next to you will not close all the way in winter. Bring a thick jacket in December, or you will be too cold to write.\n\nSecond, the school library is quiet after four o'clock. I did most of my work there. Neither my house nor the classroom was quiet enough for me.\n\nThird, you will meet a teacher who talks very fast. Don't be afraid to raise your hand. I waited until the second semester to ask my first question, and I still think about how much time I wasted.\n\nLast, as long as you try, nobody here will laugh at you. I was wrong about that for a whole year.\n\nGood luck.\nA ninth grader, June",
      items: [
        { q: "Why did the writer leave this note?", opts: ["Because nobody left one for them.", "Because a teacher asked them to.", "Because they lost something in the drawer.", "Because they will come back next year."], ans: 0, tag: "理解原因", why: "Nobody left me anything, so I am starting it——他想開始一個自己當年沒收到的傳統。a teacher asked them、lost something in the drawer 文中都沒提；寫信人是要畢業的九年級生，不是 will come back next year。" },
        { q: "Where did the writer usually study?", opts: ["In the school library.","At home after four o'clock.","In the classroom near the window.","At a cram school."], ans: 0, tag: "找細節", why: "I did most of my work there（指圖書館）。家裡和教室都被他說不夠安靜。" },
        { q: "What does the writer regret?", opts: ["Waiting too long to ask questions.","Not joining a club.","Sitting next to the window that will not close.","Leaving the note too late."], ans: 0, tag: "情感推論", why: "I still think about how much time I wasted 表達後悔太晚舉手發問。regret 類的題目要找表示遺憾的句子。Not joining a club 文中沒提；Sitting next to the window 只是提醒帶外套，不是後悔；也沒說 Leaving the note too late。" }
      ]
    },
    {
      title: "考前最後一週",
      passage: "With the exam one week away, our homeroom teacher gave us some advice. \"Don't stay up so late that you can't focus the next day,\" she said. \"Sleep is as important as reviewing.\" She also said that neither cramming the night before nor skipping breakfast would help our scores. Instead, she suggested reviewing old tests as soon as we finished dinner, before we felt too tired to think clearly. On the last day, she told us, \"As long as you have tried your best, the result doesn't decide who you are.\" Many students felt calmer after hearing this, including a boy who cried during the mock test two weeks before.",
      gloss: "cram 臨時用功；mock test 模擬考",
      items: [
        { q: "What does the teacher say about sleep?", opts: ["It is as important as reviewing.", "It matters less than reviewing.", "Students should sleep less before the exam.", "Sleep has nothing to do with scores."], ans: 0, tag: "找細節", why: "老師說 Sleep is as important as reviewing。" },
        { q: "Which student follows the teacher’s advice most closely?", opts: ["A student who reviews after dinner and goes to bed on time.","A student who crams the night before the exam.","A student who skips breakfast to read an old test.","A student who reviews late at night when too tired to think."], ans: 0, tag: "把建議應用到新情境", why: "老師建議晚餐後趁有精神複習，並提醒睡眠也很重要。晚餐後複習並準時睡覺，兩項建議都有做到。考前一晚猛讀、不吃早餐趕著讀舊考卷、太累還熬夜讀，都是老師說沒有幫助或要避免的做法。" },
        { q: "How did the boy who cried during the mock test probably feel after the teacher's talk?", opts: ["Calmer than before.", "More nervous.", "Angry at the teacher.", "Confused about the exam date."], ans: 0, tag: "情緒推論", why: "文章說 Many students felt calmer after hearing this, including a boy who cried，表示那位男孩聽完後也比較平靜了。More nervous 與 calmer 相反；Angry at the teacher、Confused about the exam date 文中都沒寫。" }
      ]
    }
  ]
};

module.exports.phrase.push(...[
  {
    "opts": [
      "away",
      "apart",
      "around",
      "along"
    ],
    "ans": 1,
    "tag": "tell apart",
    "why": "連聲音都一樣，所以很難分辨兩人。tell A and B apart 就是分清誰是誰。away、around、along 接在 tell…後面都沒有「分辨」的意思。",
    "q": "I can't tell these twins ___. Even their voices sound the same."
  },
  {
    "opts": [
      "away from",
      "up with",
      "down with",
      "out of"
    ],
    "ans": 1,
    "tag": "come up with",
    "why": "原來的地點不能用了，得想出新計畫。come up with 後面常接 idea 或 plan。",
    "q": "We have to come ___ a new plan. The park is closed, so we can't have our picnic there."
  }
]);

module.exports.cloze.push(...[
  {
    "title": "一分鐘的空白",
    "passage": "Our class made a sound map of the city. Each team could send in __1__ a photo or a short note with its recording, but not both. We chose a note. The station was full of people. It was __2__ noisy that we could hardly hear the birds above us. We tried again at five the next morning. As soon as we pressed the red button, the birds began to sing.\nBack at school, we played the recording. Nothing. The microphone wasn't connected. “Let's leave that minute on the map,” said Jo. “__3__ we explain what happened, people will think the station is always quiet.” So we added a note: “The birds sang. Our machine didn't listen.” Now visitors often stop at our spot __4__ they hear nothing at all.",
      gloss: "microphone 麥克風",
    "items": [
      {
        "opts": [
          "both",
          "not only",
          "either",
          "neither"
        ],
        "ans": 2,
        "tag": "either…or",
        "why": "照片和短文只能二選一。後面有 or，搭配 either。neither 要配 nor，意思是兩個都不要。"
      },
      {
        "opts": [
          "such",
          "very",
          "so",
          "too"
        ],
        "ans": 2,
        "tag": "so…that",
        "why": "空格後是形容詞 noisy，接著交代吵到什麼程度，用 so noisy that。too 常搭配 to 加原形。"
      },
      {
        "opts": ["Unless","Because","Even after","As soon as"],
        "ans": 0,
        "tag": "條件推論",
        "why": "錄音無聲，但鳥實際有唱。Unless we explain 表示「如果我們不解釋」，聽眾才會誤會車站一向安靜。Because 會變成解釋本身造成誤會；Even after 等於說解釋也沒用，和下一句他們真的加上說明的做法互相矛盾。"
      },
      {
        "opts": [
          "despite",
          "because of",
          "even though",
          "in order to"
        ],
        "ans": 2,
        "tag": "讓步語氣",
        "why": "訪客聽不到聲音，卻還是停在這一站。even though 接完整子句，表示「即使如此」；despite 後面不能直接接 they hear 這種子句。"
      }
    ]
  }
]);

module.exports.reading.push(...[
  {
    "title": "借傘計畫",
    "passage": "A ROOF FOR THE WALK HOME\nAt East School, you can borrow an umbrella by the gate. Just bring it back the next school day. In May, the student team tried two ways to get more umbrellas back on time.\n\nWeek 1: A sign by the gate said, “Please return your umbrella tomorrow.” Of the 50 umbrellas borrowed, 30 came back on time.\nWeek 2: The team took down the sign and tied a small reminder to each umbrella handle. Of the 20 umbrellas borrowed, 16 came back on time.\n\nKai: The sign worked better. We got 30 back on time that week and only 16 the next.\nMay: But how many went out each week? Also, in Week 2, only ninth graders were at school. The other grades were away on trips. Let's try both ideas again.",
      gloss: "reminder 提醒物；handle 把手",
    "items": [
      {
        "opts": ["She wants to compare the share returned on time.","She wants to compare only the total returned on time.","She wants to check which week had the first return.","She wants to know who borrowed the most umbrellas."],
        "ans": 0,
        "tag": "理解反問",
        "why": "第一週 30／50＝60%，第二週 16／20＝80%。只比 30 和 16 會忽略借出數不同。May 還指出兩週學生不同，所以也不能光憑這個差距斷定是哪種提醒更有效。",
        "q": "Why does May ask how many umbrellas went out?"
      },
      {
        "opts": [
          "Every ninth grader borrowed an umbrella.",
          "More umbrellas went out in Week 2.",
          "Four umbrellas from Week 2 were not back on time.",
          "Twenty umbrellas from Week 1 were lost forever."
        ],
        "ans": 2,
        "tag": "證據界線",
        "why": "第二週借出 20 把，準時還 16 把，差 4 把。逾時有可能後來才還，不能說永久遺失。",
        "q": "Which statement is supported by the records?"
      },
      {
        "opts": [
          "On the same day, give every other borrower an umbrella with a reminder and compare the two groups.",
          "Ask the ninth graders from Week 2 whether they liked the reminders on the handles better than the sign by the gate.",
          "Compare the price of the signs with the price of the umbrellas.",
          "Ask only students who returned umbrellas on time."
        ],
        "ans": 0,
        "tag": "設計公平比較",
        "why": "兩週的借傘人群不同。同一天交錯發兩種傘再比較各組準時歸還比例，才能排除差異。問學生喜好或只問準時歸還的人，都看不出提醒的效果。",
        "q": "What would help the team find out whether the reminders made a difference?"
      }
    ]
  }
]);

module.exports.phrase.push({"q": "We need to find ___ why the clock stops at noon every day.", "opts": ["out", "off", "up", "over"], "ans": 0, "tag": "find out", "why": "後面接一個待解的問題，find out 是查明原因。off、up、over 和 find 搭配都不是「查明」的片語。"});
module.exports.phrase.push({"q": "I missed two classes. Can you help me catch ___ with the others?", "opts": ["up", "off", "away", "through"], "ans": 0, "tag": "catch up with", "why": "漏掉兩堂課，需要追上其他人的進度。把 catch up with 一起記。"});
module.exports.grammar.push({"q": "I don't like loud music, and ___ does my sister.", "opts": ["neither", "so", "either", "too"], "ans": 0, "tag": "否定附和", "why": "前面說不喜歡，妹妹也不喜歡，用 neither does my sister。用 either 要說 my sister doesn't either。"});
module.exports.grammar.push({"q": "The box was ___ heavy for one person to carry, so we lifted it together.", "opts": ["too", "enough", "such", "many"], "ans": 0, "tag": "too…to", "why": "一個人搬不動，才要合力搬。too heavy for one person to carry 表示重到一個人搬不了。"});
module.exports.reading.push({
 title:"沒有字的那一頁",
 passage:"On Friday, our class finished a picture book for the children next door. On the last page, a girl stood by a river with a paper boat in her hand. Under the picture I wrote, “She was sad to say goodbye.”\n\nWhen I read the book to my little brother, he covered the words with his hand. “She's not saying goodbye,” he said. “She's sending a letter to a friend.”\n\nI took the words off the page on Sunday and tried the book with six children on Monday. I came home with six endings. On Tuesday I asked our teacher for six more pages.\n\n“Which ending did you choose?” she asked.\n\nI handed her six colored pencils.",
 items:[
 {q:"What did the writer change before Monday?",opts:["The words below the last picture were removed.","The paper boat in the girl's hand was changed into a letter.","A friend was added to the picture.","The last picture was taken out."],ans:0,tag:"區分畫面和解讀",why:"作者拿掉圖下的文字。紙船變成信、朋友入畫都只是弟弟的想像，作者沒有改圖。"},
 {q:"Why did the writer most likely ask for six more pages?",opts:["To give each child room for an ending.","To make six copies of the same picture.","To put the original sentence on every page.","To teach the children six color words."],ans:0,tag:"前後線索",why:"六個孩子想出六種結局，接著出現六頁紙和六枝筆。每個孩子都能畫出自己的版本。六頁不是為了印同一張圖、在每頁放原本那句話，或教六個顏色單字。"},
 {q:"Which idea best explains the writer's last action?",opts:["A single picture can tell different stories.","Children need help choosing the right color.","A story should have one clear ending.","Writing a story is easier than drawing."],ans:0,tag:"理解結尾",why:"作者把圖下的句子拿掉後，六位孩子各想出不同結局。老師問選哪一個，他卻拿出六枝筆，暗示六種解讀都可以畫下來。"}
 ]});

module.exports.cloze.push({
  "title": "因為有一點時間",
  "passage": "The student newspaper used to close its comment box as soon as Friday classes ended. This kept the editors from having to read comments all weekend. Most weeks the box was almost empty. Then Nia noticed a pattern: a few students started writing at lunch but __1__.\n\nNia asked the editors to leave the box open for ten extra minutes after class. “If the only problem is time, __2__,” she said. The editors agreed to try it once.\n\nThat week, they received five comments during the extra time. All five writers were still at school. Two said they needed help finding the box. Another said she wanted to talk over her idea with a friend before writing it down.\n\n“So extra time did help,” Nia said. “But we have learned something else as well. __3__.” The next week, the team moved the box into the hall and put a clear sign above it. They kept the extra ten minutes, __4__.",
  "items": [
    {
      "opts": [
        "did not finish before the box closed",
        "gave the editors their finished comments on Monday",
        "read every issue of the newspaper over the weekend",
        "wrote a sign to show others where the box was"
      ],
      "ans": 0,
      "tag": "段落因果",
      "why": "前面說有同學午餐就開始寫，but 帶出問題。下一段要求延長時間，所以他們遇到的是關箱前沒寫完。gave… on Monday 和 read every issue… 文中沒提到，也解釋不了為何要延長時間；wrote a sign 也不對，告示是編輯後來放的。"
    },
    {
      "opts": [
        "these extra minutes should help",
        "the editors should stop taking comments",
        "everyone should write during class instead",
        "ten more minutes will make the box harder to find"
      ],
      "ans": 0,
      "tag": "條件與可檢驗結果",
      "why": "她說假如唯一障礙是時間，那多給十分鐘就應該能幫忙。後面正是試一次看成果。她沒有要編輯停收意見或改在課堂上寫，多十分鐘也不會讓箱子更難找。"
    },
    {
      "opts": [
        "Some people had trouble finding where to leave their comments",
        "Most students wanted the box to close earlier",
        "Students needed a whole weekend to write each comment",
        "Our editors no longer read the comments at all"
      ],
      "ans": 0,
      "tag": "再讀證據",
      "why": "前段兩人反映難找箱子，後段小組搬到走廊並掛告示。另一個問題是箱子不容易被找到。"
    },
    {
      "opts": [
        "so students had both more time and a clearer place to go",
        "because the editors had never tried the extra time",
        "but they moved the box back into the same dark corner",
        "so no students could write after their last class"
      ],
      "ans": 0,
      "tag": "全文收束",
      "why": "延長時間維持不變，再加上清楚的新位置。結尾要把兩次改善合在一起；文章沒有移回原處。"
    }
  ]
});

module.exports.reading.push({
  "title": "展覽裡刻意留白的一格",
  "passage": "The neighborhood museum asked local families to bring one old object and a short story about it. The display included a toy truck, a train ticket, and a kitchen clock. Each object had a card with a name and a date. There was also an empty space in the middle. Its card said, “Tell us what belongs here.”\n\nThe museum's guide, Min, told visitors, “We could fill the space today, but then we would only have stories from people who saw our first notice.” In the first week, four visitors left ideas. Only one of them planned to lend an object. The other three told stories about things their families no longer owned.\n\nMin did not ask those three visitors to bring in different objects. He put their stories in the empty space and left room for more cards.",
  "gloss": "display 展覽；lend 出借；belong 屬於",
  "items": [
    {
      "q": "Why did the museum leave a space open at first?",
      "opts": [
        "To invite stories from people who missed the first notice.",
        "To put the toy truck, the train ticket, and the kitchen clock there later.",
        "To save room for visitors to sit down.",
        "To find out which object visitors liked most."
      ],
      "ans": 0,
      "tag": "由說明推敲目的",
      "why": "Min 說如果一開始就填滿，只會有看見第一份公告的人提供的故事。留下空間是要後續來館的人也能加入。"
    },
    {
      "q": "How many of the four visitors planned to lend an object?",
      "opts": [
        "One.",
        "Three.",
        "Four.",
        "None."
      ],
      "ans": 0,
      "tag": "直接細節與相近數字",
      "why": "第二段中四人都留下點子，其中只有一人打算出借物件。其餘三人只留下故事。"
    },
    {
      "q": "Which idea is best supported by Min’s final choice?",
      "opts": [
        "People can add to the display even if they no longer have the object.",
        "A story has value only when the museum knows its date.",
        "Visitors should bring in a different object if they no longer own the old one.",
        "A museum should display fewer stories than objects."
      ],
      "ans": 0,
      "tag": "以結尾推論主旨",
      "why": "三家已無法帶來舊物，Min 沒要他們改帶別的東西，仍把故事放進展覽，說明人可透過故事參與。"
    }
  ]
});

module.exports.cloze.push({
  "title": "一張地圖的第二版",
  "passage": "To welcome exchange students, the school made a map that showed the names of every building. It looked clear to us __1__ we already knew the school. On the first day, two visitors followed the map to the gym but stopped at a locked door. They called the office for help.\n\n“I can mark the gym in a bigger font,” Tom said. “__2__,” said Jia. “They found the building. They need to know which door is open.”\n\nThe second map showed one open door and a path from the gate. Tom added a picture of the entrance. A third visitor reached the gym without calling.\n\nJia says the first map told people __3__. The new one also tells them how to get in. “Next month the entrance may change,” Tom says. “__4__.”",
  "gloss": "entrance 入口；font 字體",
  "items": [
    {
      "opts": [
        "because",
        "unless",
        "even though",
        "as soon as"
      ],
      "ans": 0,
      "tag": "因果連接詞",
      "why": "對熟悉校園的人，地圖看起來清楚，原因是他們已經知道環境。because 引原因；even though 會製造文中沒有的反差。"
    },
    {
      "opts": [
        "That will not solve their problem",
        "Then they can find out which door was locked",
        "The visitors could not read the gym name",
        "We should draw fewer buildings next time"
      ],
      "ans": 0,
      "tag": "依對話定位問題",
      "why": "兩位訪客確實找到了體育館，所以放大校名無法解決問題。接著 Jia 指出關鍵是可用入口。"
    },
    {
      "opts": [
        "where the gym was",
        "how to open the locked door",
        "why the entrance would change",
        "when a visitor should call home"
      ],
      "ans": 0,
      "tag": "辨別資訊的有無",
      "why": "第一版已標出建築名稱和位置，訪客才找得到體育館。開哪扇門及怎麼走是第二版新增的。"
    },
    {
      "opts": [
        "Then we’ll need to update the path and entrance picture",
        "Then we should remove all the building names",
        "Then the third visitor will never find any building",
        "Then no visitor will need a map again"
      ],
      "ans": 0,
      "tag": "把修訂理由用於未來",
      "why": "如果入口更換，舊指示可能又把人帶錯門，路線和入口照片都應更新。第一版留下的建築資訊仍有用途。"
    }
  ]
});

module.exports.reading.push({
  "title": "免費導覽之後少了哪些人？",
  "passage": "A local museum tried a free guided tour on Sunday and asked people to sign up online. Forty people signed up. Twenty came. All twenty stayed until the end.\n\nLater, the museum offered another tour. It cost NT$50. People signed up at the front desk just before it started. Twenty-four people signed up and joined the tour. Twenty stayed until the end.\n\n“Free tours make more people stay,” said the guide. “Everyone stayed on Sunday.”\n\nThe new manager answered, “How did we count people who never came? The sign-up rules were different, too. Let’s keep better records next month.”",
  "items": [
    {
      "q": "What does “everyone” mean in the guide’s remark about Sunday?",
      "opts": [
        "The twenty people who came on Sunday.",
        "The forty people who signed up online.",
        "The twenty people who finished the second tour.",
        "The people who visited the museum that week."
      ],
      "ans": 0,
      "tag": "限定指涉對象",
      "why": "導覽員說大家都留到最後，前段明說週日實際出現的是 20 人。線上報名的 40 人之中，另有 20 人未到。"
    },
    {
      "q": "What is true about the two tours?",
      "opts": [
        "Both had twenty people at the end.",
        "Both had forty people sign up.",
        "Twenty-four people finished the paid tour.",
        "More people finished the free tour."
      ],
      "ans": 0,
      "tag": "統一比較指標",
      "why": "免費場 20 人到並都留到最後；付費場有 24 人報名、20 人留到最後。兩場的最終人數一樣。付費場報名 24 人、免費場更少，不是都 40 人；完成付費場的是 20 人而非 24 人；免費場留下的人也沒有比較多。"
    },
    {
      "q": "Why does the manager question the guide’s idea?",
      "opts": [
        "The different sign-up methods make the groups hard to compare.",
        "The museum did not count anyone on Sunday.",
        "People who paid NT$50 stayed longer than people on the free tour.",
        "The guide was not at the Sunday tour and heard about it from others."
      ],
      "ans": 0,
      "tag": "評估證據的限制",
      "why": "免費場是先線上報名，有 40 人報名、20 人到場；付費場現場報名的 24 人都到了。若要解釋免費是否讓人比較願意留到最後，兩場要用相同的起算方式，並排除其他條件差異。"
    }
  ]
});

module.exports.reading.push({
  "title": "新聞稿的兩種寫法",
  "passage": "For the school paper, Nao wrote: “Our new garden saved water. In June the garden used 40 liters less than in May.”\n\nKen checked the records. “In May it hardly rained. In June it rained on six garden days,” he said. “The numbers tell us how much tap water we used. They do not tell us why we used less.”\n\nNao asked whether they should leave the numbers out. Ken said, “Keep them. Change the words around them.” The final story said: “The garden used 40 liters less tap water in June than in May. We will record the rain next month as well.”",
  "items": [
    {
      "q": "What does Ken accept from Nao’s first story?",
      "opts": [
        "The difference in the recorded use of tap water.",
        "The idea that the garden design caused the difference.",
        "The claim that it rained more in May.",
        "The idea that the records already explain the reason."
      ],
      "ans": 0,
      "tag": "分離觀察與解釋",
      "why": "Ken 要保留數字，表示他接受測得的用量差。反對的是把差距直接歸功於新花園。The idea that the garden design caused the difference 正是他反對的；五月幾乎沒下雨，rained more in May 不對；他也明說數字不能說明原因。"
    },
    {
      "q": "Why did the final story mention recording rain next month?",
      "opts": [
        "Rain may help explain changes in tap water use.",
        "The school plans to stop caring for the garden.",
        "They need to check whether May comes before June.",
        "The students want to use more tap water on rainy days."
      ],
      "ans": 0,
      "tag": "理解新增資料的目的",
      "why": "文中說五月幾乎沒下雨，六月有六個照顧花園的日子下雨。降雨可能減少自來水用量。下個月把下雨情形和用水量一起記下來，就能多一項線索。stop caring for the garden、use more tap water on rainy days 文中都沒提；May comes before June 本來就不需要查證。"
    },
    {
      "q": "Which title fits the final story best?",
      "opts": [
        "Less Tap Water in June, With the Reason Still Open",
        "Our New Garden Saved 40 Liters of Water for the School in June",
        "The Month When No Rain Fell at School",
        "Why We Stopped Keeping Water Records"
      ],
      "ans": 0,
      "tag": "找出符合證據的摘要",
      "why": "最終稿確認六月少用 40 公升自來水，並打算記錄降雨查明原因。說花園省了水是 Nao 初稿的說法，已被改掉；說沒下雨或停止記錄也不符。"
    }
  ]
});

module.exports.phrase.push({
  "q": "The children’s bus never arrived. We had to ___ another way to get them to the game.",
  "opts": [
    "come up with",
    "get away from",
    "look up to",
    "run out of"
  ],
  "ans": 0,
  "tag": "come up with",
  "why": "原本的交通安排失敗，因此得想出另一個方法。come up with 後可接 a plan 或 another way。get away from 是逃離，look up to 是尊敬，run out of 是用完，都接不上「找另一個辦法」。"
});

module.exports.grammar.push({
  "q": "The younger group didn’t have enough paint. The older group didn’t have enough, ___.",
  "opts": [
    "either",
    "too",
    "neither",
    "so"
  ],
  "ans": 0,
  "tag": "否定附和",
  "why": "兩組都沒有足夠顏料。否定句尾用 either 表示「也不」。too 通常用在肯定句。"
});

// ---- 新增一批（補足長回合題量）：5 片語、3 文法 ----
module.exports.phrase.push(...[
  {
    "q": "We ran ___ of paper halfway through printing, so the last ten copies are missing.",
    "opts": ["out", "off", "over", "away"],
    "ans": 0,
    "tag": "run out of",
    "why": "印到一半紙不夠了，後面十份才印不出來，run out of 是把存量用完。run off 是跑開，run over 是輾過，都不能表示東西用光。"
  },
  {
    "q": "Eight people said they would come, but only three ___ up, so we moved to a smaller room.",
    "opts": ["showed", "took", "looked", "put"],
    "ans": 0,
    "tag": "show up",
    "why": "說要來的有八個，實際到場只有三個，show up 就是現身、出席。take up 是占用，look up 是查找，put up 是張貼，主詞都不會是「人出現」。"
  },
  {
    "q": "The train was canceled, so we ___ up taking a bus for five hours.",
    "opts": ["ended", "gave", "made", "held"],
    "ans": 0,
    "tag": "end up V-ing",
    "why": "火車停駛是原因，最後落得坐五小時客運，end up + V-ing 說的是最後變成什麼結果。give up 後面接的是被放棄的事，不是最後的下場。"
  },
  {
    "q": "The note had no name on it, but from the handwriting we figured ___ who wrote it.",
    "opts": ["out", "on", "over", "along"],
    "ans": 0,
    "tag": "figure out",
    "why": "沒有署名，是靠筆跡推敲出作者，figure out 是想通、弄清楚。figure on 是事先預計，和這裡事後推出來的意思相反。"
  },
  {
    "q": "I had read the sentence ten times, and my sister still had to ___ out the missing word.",
    "opts": ["point", "take", "turn", "leave"],
    "ans": 0,
    "tag": "point out",
    "why": "自己看了十次都沒發現，要靠姊姊指出漏掉的字，point out 是把某處指給人看。leave out 正好是「漏掉」這個被指出的動作本身，放進來句意會重複又不通。"
  }
]);

module.exports.grammar.push(...[
  {
    "q": "It was ___ a long speech that half of the audience fell asleep.",
    "opts": ["such", "so", "very", "too"],
    "ans": 0,
    "tag": "such...that",
    "why": "後面接的是 a long speech 這組「冠詞 + 形容詞 + 名詞」，要用 such...that。so 得直接接形容詞，very 和 too 都不能引導 that 子句。"
  },
  {
    "q": "Either the twins or their father ___ going to pick you up at the station.",
    "opts": ["is", "are", "be", "were"],
    "ans": 0,
    "tag": "either...or 的動詞",
    "why": "either A or B 的動詞跟最靠近的那個主詞一致，離動詞最近的是單數的 their father，所以用 is。如果順序改成 Either their father or the twins，才要改用 are。"
  },
  {
    "q": "The old sign cannot be read from the road, so it ___ next month.",
    "opts": ["will be replaced", "will replace", "is replacing", "has replaced"],
    "ans": 0,
    "tag": "助動詞 + 被動",
    "why": "招牌是被換掉的一方，助動詞後面要接 be + 過去分詞：will be replaced。will replace 會變成招牌自己去換別的東西，和前半句的 be read 被動語氣也不一致。"
  }
]);

module.exports.cloze.push(...[
  {
    "title": "社辦鑰匙誰在保管",
    "passage": "The club room key used to sit in the office drawer, and it __1__ out by anyone who signed the card on the door.\n\nLast term two members lost the key on the same day, __2__ the teacher started keeping it herself. Some members say this is too slow; others say it is safer.\n\nNeither side has changed its mind, __3__ both agree on one thing: the old card told us nothing about who had the key last.\n\nThis term we will try a photo log. __4__ it works, we will keep it; if not, the drawer comes back.",
    "gloss": "log 紀錄簿",
    "items": [
      {
        "opts": ["could be taken", "could take", "was taking", "has taken"],
        "ans": 0,
        "tag": "助動詞 + 被動",
        "why": "鑰匙是被拿走的一方，不會自己拿自己，助動詞後面要接 be + 過去分詞：could be taken。could take 會變成鑰匙去拿別的東西。"
      },
      {
        "opts": ["so", "because", "though", "unless"],
        "ans": 0,
        "tag": "因果連接詞",
        "why": "前半是同一天掉了兩次鑰匙這個原因，後半是老師改為自己保管這個結果，用 so 接。換成 because 會把因果顛倒，變成老師先保管才害他們弄丟。"
      },
      {
        "opts": ["but", "and", "so", "or"],
        "ans": 0,
        "tag": "前後線索",
        "why": "前半說兩邊立場都沒變，後半卻說有一件事有共識，方向相反，要用 but。用 and 會讀成兩件同方向的事，看不出「雖然沒共識，但在這點上一致」。"
      },
      {
        "opts": ["If", "Unless", "Although", "Because"],
        "ans": 0,
        "tag": "條件推論",
        "why": "後半句用 if not 接相反的情況，可見這一格要開出條件，用 If。Unless 本身已經含否定，和後面的 if not 會互相打架。"
      }
    ]
  },
  {
    "title": "停在校門口的那箱書",
    "passage": "A box of old books was left by the school gate on Monday. There was no name on it, __1__ a short note: \"For the reading corner.\"\n\nThe library has asked for picture books for months, so at first we thought the box came from a parent. But these are all novels, and they are __2__ difficult for the younger students to read.\n\nOn Wednesday a graduate came back for her certificate. She asked whether the box had been opened. She did not say it was hers, __3__ she knew exactly how many books were inside.\n\nWe have written to her. If she says yes, the novels will go to the ninth-grade shelf __4__ the reading corner.",
    "gloss": "novel 小說；certificate 證書；graduate 畢業生",
    "items": [
      {
        "opts": ["only", "also", "still", "even"],
        "ans": 0,
        "tag": "辨別資訊的有無",
        "why": "前半說箱子上沒有署名，後半接的是「就只有一張紙條」，用 only。also 會變成除了名字之外還有紙條，和「沒有署名」互相矛盾。"
      },
      {
        "opts": ["too", "so", "very", "such"],
        "ans": 0,
        "tag": "too…to",
        "why": "句尾是 to read，和空格搭成 too...to 的「太難以致讀不了」。so difficult 後面要接 that 子句，very 和 such 都不能帶這個 to V 結構。"
      },
      {
        "opts": ["but", "and", "because", "so"],
        "ans": 0,
        "tag": "連結指涉與因果",
        "why": "她沒承認箱子是她的，卻清楚知道裡面有幾本，兩件事方向相反，用 but 才讀得出可疑之處。because 會變成「因為知道數量所以不承認」，文章沒有這個意思。"
      },
      {
        "opts": ["instead of", "as well as", "because of", "in spite of"],
        "ans": 0,
        "tag": "段落因果",
        "why": "小說對低年級太難，所以會改放九年級書架，而不是紙條指定的閱讀角，用 instead of 表示取代。as well as 會變成兩邊都放，和「太難」這個理由衝突。"
      }
    ]
  }
]);

module.exports.reading.push(...[
  {
    "title": "兩班的回收量",
    "passage": "RECYCLING MONTH - FINAL COUNT\n\nClass 901: 96 kg, 32 students\nClass 902: 72 kg, 18 students\nClass 903: 80 kg, 40 students\n\nClass 901 was named the winner at Monday's assembly because it collected the most.\n\nLetter from Class 902:\n\"We do not want 901's prize. We want the rule written down. If the winner is the class with the biggest pile, say so. If it is the class where each person did the most, the count should be divided by the number of students. One more thing: our class includes the eight students who carry the bins every week, and the paper from their own homes is counted in our total.\"",
    "gloss": "assembly 朝會；divide 除；bin 回收桶",
    "items": [
      {
        "q": "Under the rule Class 902 asks about, which class comes first?",
        "opts": ["Class 902, with four kilograms for each student.", "Class 901, with the largest total of 96 kilograms.", "Class 903, with the most students in the count.", "Class 901, because it was named at the assembly."],
        "ans": 0,
        "tag": "統一比較指標",
        "why": "按每人平均算：902 是 72 除以 18 等於 4 公斤，901 是 96 除以 32 等於 3 公斤，903 是 80 除以 40 等於 2 公斤。總量最多的確實是 901，但那是另一套規則，不是這一題問的。"
      },
      {
        "q": "Why does Class 902 mention the eight students who carry the bins?",
        "opts": ["Their homes add paper that the other classes do not have.", "They should be given the prize instead of the whole class.", "They were absent on the day the bins were weighed.", "They want to stop carrying the bins next month."],
        "ans": 0,
        "tag": "評估證據的限制",
        "why": "這八個人每週搬桶子，他們自己家裡的紙也被算進 902 的總數，等於 902 的數字混進了別班沒有的來源，所以連總量也不是乾淨的比較。文章沒有寫他們缺席或想退出。"
      },
      {
        "q": "What does Class 902 actually ask the school to do?",
        "opts": ["Write down which rule decides the winner.", "Give this year's prize to Class 902.", "Weigh all three classes' bins a second time.", "Count each class's bins on separate days."],
        "ans": 0,
        "tag": "理解目的",
        "why": "信的第一句就說不要 901 的獎品，要的是把規則寫清楚。說要把獎頒給 902，正好和那一句相反；重新過磅或分天計算，文章都沒有提。"
      }
    ]
  },
  {
    "title": "學長的回答",
    "passage": "At the club's question hour, a seventh grader asked the three ninth graders how many hours a week they practice.\n\nKai: \"Six. I wrote it on the board so nobody has to ask again.\"\n\nMei: \"Six if you count only Room 3. Do the songs I play at home count? Does the bus ride where I read the music count?\"\n\nJun: \"I used to answer this question too. Then I noticed that the people who asked it never came back the next term. The ones who stayed asked me which part was hard.\"",
    "gloss": "question hour 提問時間",
    "items": [
      {
        "q": "Why does Mei ask two questions instead of giving one number?",
        "opts": ["She thinks the number depends on what counts as practice.", "She cannot remember how many hours she practiced.", "She wants the seventh grader to practice at home too.", "She disagrees with the six hours that Kai wrote down."],
        "ans": 0,
        "tag": "理解反問",
        "why": "她先說「只算第三教室的話是六小時」，再反問在家彈琴和在公車上看譜算不算，問的是練習的範圍怎麼界定。她自己也給了六小時，所以不是忘了，也沒有否定 Kai。"
      },
      {
        "q": "What is Jun suggesting to the seventh grader?",
        "opts": ["Asking about hours is less useful than asking about difficulties.","Seventh graders should not come to the question hour.","Six hours a week is not enough to stay in the club.","Students who practice at home, like Mei, usually leave the club after one term."],
        "ans": 0,
        "tag": "推敲話中用意",
        "why": "Jun 對照兩群人問的問題，暗示先弄清楚練習哪裡難，比只問每週幾小時更有幫助。他只分享觀察，沒說問時數會使人退出，也沒談在家練習或六小時夠不夠。"
      },
      {
        "q": "How is Kai's answer different from the other two?",
        "opts": ["He gives a number and treats the question as settled.", "He is the only one who practices outside Room 3.", "He refuses to answer the seventh grader's question.", "He asks the seventh grader a question in return."],
        "ans": 0,
        "tag": "比較觀點",
        "why": "Kai 直接給六小時，還說寫在板子上免得再被問，是把問題當成已經解決。反問的是 Mei，在教室外練習的也是 Mei，兩件事都不是 Kai。"
      }
    ]
  },
  {
    "title": "修好的那台腳踏車",
    "passage": "My grandfather's bike broke down three winters ago. Nobody has ridden it since, though my mother oiled the chain every spring.\n\nLast month I took it to a shop near the market. The owner looked at it for a long time and said the frame was fine but the wheels would cost more than a new bike. I said I wanted it fixed anyway. He did not argue. He only asked whether I had ever ridden it.\n\nI had not. I was eight when my grandfather stopped riding.\n\nThe bike came back on a Friday. I rode it around the block twice, and it was heavier and slower than my own. My mother came out and watched from the gate. She did not say anything about the bike. She asked me to ride it once more so she could see it from the other side.",
    "gloss": "frame 車架；chain 鏈條；oil 上油",
    "items": [
      {
        "q": "Why does the writer mention that the mother oiled the chain every spring?",
        "opts": ["To show the family kept the bike ready even when no one rode it.","To explain why the shop owner said the wheels were still in good condition.","To show that the mother wanted to ride the bike herself.","To give the reason the bike broke down three winters ago."],
        "ans": 0,
        "tag": "讓步語氣",
        "why": "三年沒人騎，母親卻年年上油，這個 though 帶出的對比顯示家人一直在維持這台車。輪子後來是要花大錢換掉的部分，可見上油並沒有保住輪子。wanted to ride the bike herself 文中沒提；上油是車壞之後每年春天做的事，不是 the reason the bike broke down。"
      },
      {
        "q": "What does the shop owner's question show?",
        "opts": ["He guessed the bike mattered for a reason other than riding.", "He thought the writer was too young to ride the bike.", "He wanted to buy the old bike from the writer.", "He believed the writer had ridden it many times before."],
        "ans": 0,
        "tag": "由說明推敲目的",
        "why": "他已經算過修輪子比買新車還貴，對方仍堅持要修，於是他問有沒有騎過，是在確認理由不在騎乘本身。他沒有爭辯，也沒有提出要買下來。"
      },
      {
        "q": "What does the last paragraph suggest about the mother?",
        "opts": ["Seeing someone ride the bike matters to her.", "She is disappointed that the bike is slower than it was.", "She thinks the writer paid too much for the repair.", "She wants to ride the bike around the block next."],
        "ans": 0,
        "tag": "全文收束",
        "why": "她在門口看，還請孩子再騎一圈，好從另一邊看。這些動作顯示她想多看一會兒有人騎這輛車的樣子。文章沒有寫她嫌車慢、嫌修太貴，也沒有說她想自己騎。覺得車又重又慢的是作者，母親對車沒說什麼，所以 disappointed 一項不成立。"
      }
    ]
  }
]);

module.exports.cloze.push({
  "title": "午後公車改在哪一站停",
  "passage": "After a storm, workers closed the bridge next to the bookshop. The town put a notice on the bridge: “The 4:15 bus will now stop at the fruit market. This change will last __1__ the bridge is ready to use.”\n\nOn Tuesday, Aki waited outside the bookshop at four. She could not see the notice from there. She called her brother at the market. He said, “I can see your bus turning this way. I’ll send you a message __2__ I know which market entrance it stops at.” The new stop was too far away __3__ the bus before it left. She took a later one.\n\nThe next day the town put a copy of the notice at the old stop. It also put one at the new stop. “__4__,” Aki told her brother. “I needed to see that when I was still at the bookshop.”",
  "gloss": "bridge 橋；stop 公車站",
  "items": [
    {
      "opts": [
        "until",
        "during",
        "as soon as",
        "as if"
      ],
      "ans": 0,
      "tag": "時間子句",
      "why": "改站維持到橋能通行為止，用 until。during 接名詞；as soon as 說事情一發生就採取動作；as if 是彷彿。"
    },
    {
      "opts": [
        "as soon as",
        "even if",
        "until",
        "while"
      ],
      "ans": 0,
      "tag": "as soon as",
      "why": "哥哥要一知道確切站點就傳訊息。even if 表即使，會變成還沒確認也要傳；until 會把傳送當成持續動作；while 表同時，這裡要指出發訊息的起點。"
    },
    {
      "opts": [
        "for Aki to reach",
        "that Aki could reach",
        "as Aki would reach",
        "before Aki could reach"
      ],
      "ans": 0,
      "tag": "too...to",
      "why": "too far away 表示太遠，用 for Aki to reach the bus 表示 Aki 因而趕不上。that 可接在 so far away 後，as 和 before 都無法完成此句型。"
    },
    {
      "opts": [
        "I’m glad they added the notice where people used to wait",
        "They really needed to take the new notice down at once",
        "I think the fruit market should become the only bus stop",
        "I want them to wait until the bridge is already open"
      ],
      "ans": 0,
      "tag": "全文收束",
      "why": "早看到改站資訊就有機會走到新站，補貼在原站能避免重演。無證據顯示她反對公告、要求永久改站或晚點公告。"
    }
  ]
});

module.exports.cloze.push({
  "title": "兩支溫度計少了一個數",
  "passage": "Our science teacher gave both teams the same job: find out how quickly two tanks of water get warm outside. Group A took a first reading. When Group B came out, its thermometer was still in the classroom. The group found it ten minutes after they put the tank in the sun. __1__.\n\nAt the end of the hour, the water was 27°C in each tank. Hao did not write down the first temperature for Group B. “Neither __2__,” said Rin. She added a blank on their record where the number should have been. “We can say that the tanks ended at the same temperature, __3__.”\n\nThey left the blank on the sheet. On the back they wrote what should change the next time. In the next test, __4__.",
  "gloss": "thermometer 溫度計；tank 容器",
  "items": [
    {
      "opts": [
        "The group missed the starting measurement",
        "Its water was already warmer than A’s at the end",
        "The two tanks could not be placed in the same room",
        "The teacher had asked the group to leave its tank inside"
      ],
      "ans": 0,
      "tag": "前後線索",
      "why": "B 取回工具時水已曬十分鐘，漏了開始讀值。結束兩者同溫，沒有房間限制或老師叫留在室內的描述。"
    },
    {
      "opts": [
        "had I",
        "did I",
        "have I",
        "do I"
      ],
      "ans": 1,
      "tag": "否定附和",
      "why": "前句用 did not write down，Rin 附和自己也沒有記下，所以是 Neither did I。had 對應過去完成式，have 對應現在完成式，do 對應現在簡單式。"
    },
    {
      "opts": [
        "but we cannot tell whether they warmed by the same amount",
        "so we can tell that both tanks had exactly the same start",
        "because Hao found the missing number at the end",
        "although A was clearly warmer every minute of the test"
      ],
      "ans": 0,
      "tag": "證據界線",
      "why": "相同終點無法補上 B 未知的起點，所以不能比較升溫幅度。沒有找到遺漏數值，也不知道全程哪一桶較暖。"
    },
    {
      "opts": [
        "we should read both thermometers before putting the tanks outside",
        "one team should only record the temperature at the end",
        "the tanks should be left outside until all water is gone",
        "both tanks should be given the same final number again"
      ],
      "ans": 0,
      "tag": "把修訂理由用於未來",
      "why": "缺的是陽光曝曬前的基準，兩桶都該先量。只記終點無法改善，曬到水乾也偏題，不能預設終值。"
    }
  ]
});

module.exports.cloze.push({
  "title": "借來的掌聲",
  "passage": "The school chose two dance groups to perform at an open house. Neither group had performed in the hall before. Yuki had practiced on the stage once as a member of another group, and __1__ her classmate Ben. They offered to show both groups where to enter and where to leave the stage.\n\nOn the first practice day the hall was empty. One group could not tell when its final step was finished because in class the teacher always clapped. Yuki played a short recording of applause. The dancers remembered to bow. “That worked,” said one of them. “But the real audience may clap at a different time.” __2__.\n\nThen Ben put a white mark on the stage. It was __3__ small that people in the seats could hardly see it, but the dancers could see it when they finished their steps. They used it to remember when to bow. On the day of the show, __4__.",
  "gloss": "applause 掌聲；recorded 錄下的",
  "items": [
    {
      "opts": [
        "so had",
        "neither had",
        "so did",
        "so has"
      ],
      "ans": 0,
      "tag": "肯定附和",
      "why": "Yuki 和 Ben 都練過，前句是過去完成式 had practiced，附和用 so had。neither 是否定附和；did 對應簡單過去；has 是現在完成。"
    },
    {
      "opts": [
        "They needed a sign they could use even if nobody clapped",
        "They needed a new audience to clap before the music began",
        "They had to leave the stage as soon as the hall was empty",
        "They decided to bow before they did any of their steps"
      ],
      "ans": 0,
      "tag": "全文收束",
      "why": "掌聲未必恰好在正確時點，舞者需要不依賴觀眾的線索。沒有提到先行鼓掌、空場即離開或舞前鞠躬。"
    },
    {
      "opts": [
        "so",
        "such",
        "too",
        "as"
      ],
      "ans": 0,
      "tag": "so...that",
      "why": "small 是形容詞，後面接結果子句，用 so small that。such 配名詞；too 通常接不定詞；as 在此不能接成結果。"
    },
    {
      "opts": [
        "the dancers could bow without listening for the audience",
        "Ben made the mark bigger so everyone could watch it",
        "the dancers had to wait until someone played the recording",
        "the teacher asked the audience to stay out of the hall"
      ],
      "ans": 0,
      "tag": "全文收束",
      "why": "新標記讓舞者依自己位置決定鞠躬，不再靠掌聲。沒有放大給觀眾看、繼續依賴錄音或禁止入場。"
    }
  ]
});

module.exports.reading.push({
  "title": "一張紙兩種摺法",
  "passage": "At the school science day, two teams had to make a paper bridge across the same twelve-centimeter space. The rule gave each team one sheet of paper and told them to add one block at a time. The bridge built by Team Red held four blocks. Team Blue's bridge held six. A visitor noticed that Blue had folded the paper into a shape like the letter W. Red had left the paper flat.\n\nA student wrote, “This shape always makes paper stronger.” His partner placed the two bridges in a box labelled “Across 12 cm.” On a card next to it she wrote, “What happens when the space is 20 cm?”",
  "gloss": "fold 摺疊；weight 重量",
  "items": [
    {
      "q": "Which detail did the two teams change between their bridges?",
      "opts": [
        "The way they used the sheet of paper.",
        "The distance that each bridge had to cross.",
        "The size of the blocks placed on the bridges.",
        "The number of sheets they were each allowed to use."
      ],
      "ans": 0,
      "tag": "設計公平比較",
      "why": "兩隊用紙差在藍隊折出形狀、紅隊保持平面。比較的跨度、紙張數相同，沒有方塊尺寸不同的資訊。"
    },
    {
      "q": "What can the teams claim from this test?",
      "opts": [
        "One bridge carried two more blocks under the stated setup.",
        "Paper shaped like a W can hold exactly six blocks anywhere.",
        "A flat sheet will carry nothing over any open space.",
        "Each extra centimeter changes the result by one block."
      ],
      "ans": 0,
      "tag": "證據界線",
      "why": "這次配置藍 6、紅 4，差兩塊。不能由一次跨度推所有跨度，紅橋也不是完全撐不住，文中沒有每公分的數據。"
    },
    {
      "q": "Why did the partner add a question to the card?",
      "opts": [
        "She wanted to test the claim when a condition changed.",
        "She wanted readers to forget how far the bridges went.",
        "She thought the first test had used a twenty-centimeter space.",
        "She needed to find out which bridge was made of paper."
      ],
      "ans": 0,
      "tag": "把建議應用到新情境",
      "why": "第一次跨 12 公分，她問跨 20 是檢驗結論能否延伸。第一次的數字仍標著，兩座也都是紙橋。She wanted readers to forget… 與她標示 Across 12 cm 相反；第一次跨的是 12 公分，不是 20；兩座都是紙橋，不必查哪座是紙做的。"
    }
  ]
});

module.exports.reading.push({
  "title": "從兩封回信看同一個提議",
  "passage": "The town asked for ideas about a path to the library. A student wrote, “If the path goes around the playground, young children can stay away from the busy road.” A librarian replied, “I see why. But for people coming from the bus stop, that adds ten minutes and makes the last corner hard to see.”\n\nA shop owner suggested two signs on the map. “Keep the shorter route from the bus stop, and show a second route for families starting near the playground.” The town agreed to try the two routes. It said it would ask visitors where they had started before asking which path worked better.",
  "gloss": "route 路線；corner 轉角",
  "items": [
    {
      "q": "What part of the student’s idea did the librarian recognize?",
      "opts": [
        "It aimed to keep children away from traffic.",
        "It would shorten the walk from the bus stop.",
        "It would let the shop put up more signs.",
        "It would give the library a second entrance."
      ],
      "ans": 0,
      "tag": "找觀點",
      "why": "「I see why」回應的是不走繁忙道路對小孩的好處。她接著說從公車站變遠，商店標牌與入口不是她同意的點。"
    },
    {
      "q": "How does the shop owner’s idea address the two concerns?",
      "opts": [
        "It offers a route suited to each of two starting places.",
        "It makes bus riders use the longer path around the playground.",
        "It lets people avoid the road by closing the bus stop.",
        "It sends families near the playground along the bus stop route."
      ],
      "ans": 0,
      "tag": "比較觀點",
      "why": "店主為公車站和遊樂場附近兩起點保留不同指引。沒讓公車族繞遠路，也未關公車站，遊樂場附近的家庭另有路線。"
    },
    {
      "q": "Why would the town ask where a visitor started?",
      "opts": [
        "The usefulness of a path depends on where the trip begins.",
        "The town needs each visitor’s home address for its records.",
        "Only visitors who used the bus can judge either route.",
        "The two paths are used in different months of the year."
      ],
      "ans": 0,
      "tag": "理解目的",
      "why": "不同起點使哪條更合用的答案不同。起點並非地址，也沒限定搭車者或分月份。"
    }
  ]
});

module.exports.reading.push({
  "title": "那段錄音可以公開放嗎？",
  "passage": "Three students were preparing a short show about the history of their town. A neighbor, Ms. Lai, had agreed to let them record her story so they could practice writing notes. Later the principal asked for a recording to play at the school fair. Jun handed over the file. Lin stopped him. “She said we could record the interview. She did not say we could play it for others.”\n\nMs. Lai listened to the file and gave them permission to use the first two minutes. She asked them to leave out a name she had mentioned later. The students kept the original file in class and made a shorter one for the fair.",
  "gloss": "permission 許可",
  "items": [
    {
      "q": "What did Ms. Lai first agree to?",
      "opts": [
        "Having her story recorded for class practice.",
        "Having her whole interview played at the fair.",
        "Giving the principal a copy of the class notes.",
        "Changing the names in her story before recording it."
      ],
      "ans": 0,
      "tag": "過去的許可",
      "why": "最初只供練筆記而錄音。校慶播放後來才提出；她沒同意交出筆記，也沒要求錄音前先改名，刪名字是後來為校慶提的。"
    },
    {
      "q": "Why did Lin stop Jun?",
      "opts": [
        "The new use had not been agreed to.",
        "Jun needed to label the time of the recording.",
        "Ms. Lai had already asked to remove every name.",
        "The principal wanted a different town story."
      ],
      "ans": 0,
      "tag": "理解原因",
      "why": "Lin 區分可錄和可對外播放，當下缺後者許可。不是標註時間，去名的要求後來才來，校長並未換故事。"
    },
    {
      "q": "Which version was ready for the fair at the end?",
      "opts": [
        "The part Ms. Lai agreed could be shared.",
        "Every minute the class had heard before.",
        "A new interview from a different neighbor.",
        "A recording made after the school fair was over."
      ],
      "ans": 0,
      "tag": "條件推論",
      "why": "只獲許可使用開頭兩分鐘，故另做短版。完整版留班級，也沒有換人或在校慶後才錄。"
    }
  ]
});

module.exports.reading.push({
  "title": "跑步比賽的兩張成績表",
  "passage": "Four runners from each class ran the same distance one at a time. The sports club gave a prize to the class with the lowest total time. Its first list showed only the fastest runner in each class. Class 901's best time was fourteen seconds. Class 902's best was fifteen. “901 has won,” said one student.\n\nThe teacher showed the full list. The other times for 901 were 19, 20, and 21 seconds. The other times for 902 were 16, 17, and 18. The club put the names of both the fastest runner and the winning class on the board.",
  "gloss": "total 總和",
  "items": [
    {
      "q": "What information was missing from the first list?",
      "opts": [
        "The times of the other runners in each class.",
        "The class of the quickest runner in the race.",
        "The time of the quickest runner from 902.",
        "The names of the classes that were in the race."
      ],
      "ans": 0,
      "tag": "辨別資訊的有無",
      "why": "顯示各班最快者及其秒數，沒有其他跑者的時間。兩班與 902 最快 15 秒原本就可辨。"
    },
    {
      "q": "Which result follows the rule for the class prize?",
      "opts": [
        "902 wins with a total of 66 seconds.",
        "901 wins with a total of 74 seconds.",
        "901 wins because fourteen is the fastest time.",
        "902 wins because its best time was more than fourteen seconds."
      ],
      "ans": 0,
      "tag": "區分子集合與總數",
      "why": "901 總和 74 秒，902 總和 66 秒，規則比總和短。單一最快是另一個成績；best time 大於 14 不是得獎理由。"
    },
    {
      "q": "Why did the club show two kinds of results?",
      "opts": [
        "The quickest person and the winning class could be different.",
        "Each class needed two more chances to run on the track.",
        "The shortest time of the day could not be checked on paper.",
        "The teacher wanted the two classes to have the same prize."
      ],
      "ans": 0,
      "tag": "統一比較指標",
      "why": "個人成績是 901 的 14 秒，班級冠軍是 902。兩者規則不同，不是加賽、不能驗證或同獎。"
    }
  ]
});

module.exports.reading.push({
  "title": "同一幅牆畫的兩段回憶",
  "passage": "A wall painting showed a river, a row of small houses, and a tall tree. During repairs, the tall tree had to be painted again. Mr. Lo said it should be green. He had passed it on his way to school for years. Mrs. Im remembered it as blue. She had taken a photo of it on her first day in town.\n\nA worker found an earlier photo with a date. It showed the tree in green. A note on the back said, “After the first repainting.” Mrs. Im's later photo showed blue. The team decided to put both pictures by the wall before choosing a color.",
  "gloss": "mural 牆畫；restore 修復",
  "items": [
    {
      "q": "What makes it possible that both people remembered the color correctly?",
      "opts": [
        "The artist's work had looked different at different times.",
        "The tall tree grew next to two walls with similar paintings.",
        "The new worker had already painted half the tree blue.",
        "The two people had seen the painting on the same day."
      ],
      "ans": 0,
      "tag": "比較觀點",
      "why": "有日期的早期照呈綠色，較晚照片呈藍，可知不同點看到的顏色不同。沒有兩幅畫、工人先動手或同一天看的線索。"
    },
    {
      "q": "Why did the team want to put both pictures by the wall?",
      "opts": [
        "Readers could see which version each memory fit.",
        "Readers could decide which person owned the tall tree.",
        "The team could check who took the first school photo.",
        "The workers could show that the wall had never changed."
      ],
      "ans": 0,
      "tag": "理解新增資料的目的",
      "why": "兩張一起展示可說明兩種記憶的根據。樹是畫的，不涉及所有權，也無查拍攝者或證明未變的目的。"
    },
    {
      "q": "What question can the photos still not answer?",
      "opts": [
        "What color the tree had before the first repainting.",
        "Whether the later picture showed the tree in blue.",
        "Whether the wall already showed a tall tree in the earlier picture.",
        "Which of the photos shows the tree painted green."
      ],
      "ans": 0,
      "tag": "證據界線",
      "why": "較早的照片已註明 “After the first repainting”，因此兩張都無法證明第一次重漆前的顏色。照片直接顯示較早是綠色、有一棵樹，較晚是藍色。"
    }
  ]
});

module.exports.reading.push({
  "title": "打開的紙箱與三件物品",
  "passage": "A class moved its art supplies on Friday. Lee checked the brushes, cups, and tape against a list and closed the box with a blue seal. On Monday the seal was open. There were still twelve brushes and six cups, but only two rolls of tape. The Friday list showed three.\n\n“Someone took all our things,” said Pak. Lee wrote three separate notes: “The seal was open,” “One roll of tape was missing,” and “We don't know who opened it.” He asked anyone who had used the box to speak with the teacher.",
  "gloss": "inventory 物品清單；seal 封條",
  "items": [
    {
      "q": "What did Lee learn by checking the box on Monday?",
      "opts": [
        "The number of tape rolls differed from the list.",
        "The box had lost half of the brushes and cups.",
        "Somebody had replaced six of the twelve brushes.",
        "The Friday list had already recorded two rolls of tape."
      ],
      "ans": 0,
      "tag": "直接細節與相近數字",
      "why": "膠帶從清單的三捲變兩捲，刷子和杯子仍在。沒證據顯示更換刷子，週五清單是三捲。"
    },
    {
      "q": "Why did Lee write three separate notes?",
      "opts": [
        "To distinguish what he knew from what was still unclear.",
        "To show that three students had been seen near the box.",
        "To suggest that the broken seal also proved who took the tape.",
        "To list different kinds of tape that the students should buy."
      ],
      "ans": 0,
      "tag": "分離觀察與解釋",
      "why": "封條開、少一捲是查得到的，人是誰仍未知。沒有目擊三人，封條不能識別人，也沒開購物清單。"
    },
    {
      "q": "Which message would fit the evidence if the teacher asked for a summary?",
      "opts": [
        "A part of the supply was missing when the box was checked.",
        "The brushes and cups were gone when the box was checked.",
        "The person who opened it was known to the whole class.",
        "The box held two rolls of tape on Friday, as on Monday."
      ],
      "ans": 0,
      "tag": "找出符合證據的摘要",
      "why": "只能確定檢查時少一捲。其他物品仍在，開啟者不明，週五曾記三捲。"
    }
  ]
});

module.exports.phrase.push({
  "q": "No one knew how to display the heavy photo. After trying three ideas, Lan ___ a new way to hold it up using two blocks of wood.",
  "opts": [
    "came up with",
    "ran out of",
    "turned down",
    "caught up with"
  ],
  "ans": 0,
  "tag": "come up with",
  "why": "Lan 試過後想到用木塊支撐的做法，come up with a way 表想出方法。其餘為用完、拒絕、追上，都不能接續這裡的創新做法。"
});

module.exports.phrase.push({
  "q": "When the teacher wrote both words on the board, I could see one had an extra letter. Now I can ___ the two words ___.",
  "opts": [
    "tell / apart",
    "put / off",
    "take / off",
    "run / out"
  ],
  "ans": 0,
  "tag": "tell apart",
  "why": "多一個字母是辨識線索，tell A and B apart 表分辨。put off 是延後，take off 表脫下或起飛，run out 通常指用完，均不符合辨字。"
});

module.exports.grammar.push({
  "q": "The children asked if they could go out yet. The rain was ___ heavy that the teacher decided to keep them inside.",
  "opts": [
    "so",
    "too",
    "such",
    "very"
  ],
  "ans": 0,
  "tag": "so...that",
  "why": "heavy 是形容詞，搭配後面的 that 結果子句用 so。too 多配不定詞，such 配名詞片語，very 無法構成該結果結構。"
});

module.exports.grammar.push({
  "q": "“I didn't need any help on the first page,” said Lee. “___,” said Yen. “The first page was easy for both of us, but I needed help on the next page.”",
  "opts": [
    "Neither did I",
    "So did I",
    "Neither have I",
    "I did, too"
  ],
  "ans": 0,
  "tag": "否定附和",
  "why": "兩人都不需要第一頁的幫忙，附和 didn't 用 neither did I。So did I 和 I did, too 是肯定附和；Neither have I 時態不同。"
});

module.exports.grammar.push({
  "q": "Your sister works at the hospital, ___ she?",
  "opts": [
    "doesn't",
    "isn't",
    "won't",
    "hasn't"
  ],
  "ans": 0,
  "tag": "附加問句",
  "why": "前句是一般動詞 works 的肯定句，附加問句要用否定，助動詞用 doesn't。句子裡沒有 be 動詞、will 或 have，所以其他三個都接不上。"
});

module.exports.grammar.push({
  "q": "They haven't seen the new teacher yet, ___ they?",
  "opts": [
    "have",
    "haven't",
    "did",
    "do"
  ],
  "ans": 0,
  "tag": "附加問句",
  "why": "前句是現在完成式的否定 haven't seen，附加問句要前否後肯，而且助動詞跟著前句用 have。"
});

module.exports.grammar.push({
  "q": "There is nothing in the box, ___ there?",
  "opts": [
    "is",
    "isn't",
    "does",
    "has"
  ],
  "ans": 0,
  "tag": "附加問句",
  "why": "nothing 本身就帶否定意味，整句視為否定句，所以附加問句要用肯定的 is。There is 句型的附加問句主詞仍然用 there。isn't 會變成否定句配否定問句；does、has 對不上主句的 be 動詞 is。"
});
