'use strict';

const phrase = [
  ["I ___ at sunrise because our dog needs a walk before breakfast.", ["get up", "get off", "go out", "sit down"], "get up"],
  ["The toy belongs in the green box. Please ___ it after you play.", ["put back", "look at", "wake up", "get on"], "put back"],
  ["There are stairs all the way to the top. We have to go ___; bikes cannot go up there.", ["on foot", "by bus", "at work", "from home"], "on foot"],
  ["This bus is going to the beach. If you want the library, ___ at the next stop.", ["get off", "stay up", "go back", "take turns"], "get off"],
  ["I need just ___ paper for the note, not a whole notebook.", ["a piece of", "a glass of", "a bottle of", "a cup of"], "a piece of"],
  ["Our art class meets every Tuesday and Friday. We have it ___.", ["twice a week", "once a week", "every morning", "once a month"], "twice a week"],
  ["We were at the beach until midnight. I never ___ that late on a school night.", ["stay up", "get up", "take off", "go out"], "stay up"],
  ["There are cups all over this table. Let's ___ before our guests get here.", ["clean up", "get off", "put back", "fall down"], "clean up"],
  ["Please ___ the last piece of cake for your sister. She is still on her way home.", ["put back", "get off", "stay up", "give up"], "put back"],
  ["Last winter the lake was closed, so nobody came here ___.", ["by boat", "on boats", "by a boats", "from boat"], "by + 交通工具"],
  ["Mom asked me to ___ her fish while she was away for work.", ["take care of", "take place", "catch up", "look around"], "take care of"],
  ["The box was too heavy to lift, but Ray did not ___. He called his brother to help.", ["give up", "get off", "stay up", "go away"], "give up"]
];

const grammar = [
  ["Where ___ your aunt get the flour for these cakes? At the market?", ["does", "do", "is", "has"], "三單問句"],
  ["I ___ any snow on the hill yesterday. The ground was all green.", ["did not see", "do not see", "am not seeing", "does not see"], "過去式否定"],
  ["There are two chairs by the door. Is there ___ space for a third one?", ["any", "many", "a few", "a little of"], "some / any"],
  ["Nobody ___ at the meeting when I opened the door five minutes early.", ["was", "are", "were", "am"], "be 動詞過去式"],
  ["The little boy ___ cookies when his teeth hurt. He wants fruit today.", ["does not eat", "do not eat", "is not eat", "does not eats"], "三單否定"],
  ["I ___ a small gift for her last night, and now I want to give it to her.", ["bought", "buys", "buy", "am buying"], "過去式"],
  ["Tess put three ___ on the shelf and went home for lunch.", ["boxes", "box", "a box", "the box"], "可數名詞複數"]
];

const alternateSingles = {
  phrase: [
    'Please fill in ___ because you are writing a note.',
    'Reread any ___ marks on the garden sign.',
    'Does this ___ feel easy enough for everybody?',
    'Pick a ___ place near the big tree.',
    'The lake has a ___ name on the new paper map.',
    'When the bus comes be sure to ___ with care.',
    'Two men read a ___ story at the city park.',
    'Who left a ___ bag near the school library?',
    'The night train came in ___ from the west.',
    'You may ___ the first thing on the list.',
    'A dog named Stu wanted to ___ by the big rock.',
    'On Sunday we ___ our old piano to the school.'
  ],
  grammar: [
    'How ___ your class feel about this small change?',
    'They ___ hear any noise all night long.',
    'Do we have ___ hot water left in the old cup?',
    'What flowers ___ those next to the green bench?',
    'The clock ___ at noon, so I got home too late.',
    'My parents ___ me to the lake on Friday.',
    'There are five ___ outside the hot food shop.'
  ]
};

const reading = {
  reading1: ['Stories', 'Mina found a hat by the lake. She left a note on the gate so its owner could find it.',
    'A bird came into the room through a window. Tim opened the door and waited for it to go outside.'],
  reading2: ['Timetable', 'Art class: Room 2. Bring a pencil. Music class: Room 4. Bring your song book. Both classes start at noon.',
    'Blue bags go under the desk. Red bags go by the door. Bring a new card for the school bus.'],
  reading3: ['Questions', 'A bus can move many people at a time. Ten cars need much more space than one bus. That matters on busy streets.',
    'A flower needs water and sun. Leave it near the window, and check it on warm days. The soil can get dry fast.'],
  reading4: ['At the shop', 'When Tom went to buy a watch, he did not find a cheap one. He took his old watch to a small shop, and they fixed it.',
    'The show was over early. The band played one more song outside while people waited for their rides.'],
  reading5: ['A note', 'Dear Ann, I am making soup for our lunch party. Could you bring bowls? I have enough spoons. See you at eleven!',
    'Dan, the club moved its meeting to Friday. I asked Joe to bring the keys. Please let Kim know today.'],
  reading6: ['Rain', 'The ground is wet after heavy rain. In a busy town, some water goes into small spaces by the road. That water can help the trees grow.',
    'Why do shoes smell after sports? Your feet get hot and wet. Leave the shoes in a cool place before you put them away.'],
  reading7: ['Two views', 'Lee likes the town park because it is quiet. He reads there after school.\n\nEva wants a place for ball games. She thinks the old school yard is a good choice.',
    'Dad wants a small dog. He thinks a little dog will be happy in our home.\n\nJo wants a cat. She thinks it is easier to take care of a cat when Dad is busy.']
};

// These are contract fixtures. The simulated reviewer returns preset outputs,
// and its verdict is used only to exercise the integration.
function fixtureModel({ vary = false, mismatch = false, invalidScope = false, delay = 0 } = {}) {
  return async function ask({ input, schemaName, signal }) {
    if (delay) await require('node:timers/promises').setTimeout(delay, null, { signal });
    const { plan } = input;
    if (schemaName === 'blind_review') {
      if (input.items.some(item => Object.hasOwn(item, 'ans'))) throw new Error('Answer key leaked to reviewer');
      return {
        items: input.items.map(item => ({
          valid: true, answer: mismatch ? 1 : 0,
          evidence: (plan.kind === 'singles' ? item.q : input.passage).slice(0, 25).trim(),
          why: '依照前後句給出的訊息，第一個選項最符合文意，其餘三項均不符合。'
        }))
      };
    }
    const variant = vary && input.recent.length > 0;
    if (plan.kind === 'singles') {
      const items = (plan.key === 'phrase' ? phrase : grammar).map(([q, options, tag], i) => ({
        vol: invalidScope ? 6 : 2,
        q: variant ? alternateSingles[plan.key][i] : q,
        options, tag, ans: 0
      }));
      return { title: '', passage: '', gloss: '', items };
    }
    const items = Array.from({ length: plan.count }, (_, i) => ({
      vol: 2, q: plan.kind === 'reading' ? ['What is this part about?', 'Which thing does the reader need?', 'What can we learn from the text?', 'Why did the writer do this?', 'How are the two ideas different?'][i] : '',
      options: ['Choice one', 'Choice two', 'Choice three', 'Choice four'], ans: 0, tag: '篇章理解'
    }));
    if (plan.kind === 'cloze') {
      const passage = variant
        ? 'The class is making a small garden. We __1__ the old boxes today. Before we go home, please __2__ the new plants. They __3__ water in a hot place. It is also good to __4__ the garden each day.'
        : 'The dog was by our door last night. We __1__ it some water. This morning, it __2__ near the door again. We __3__ a note with its name on it. We can __4__ its family later today.';
      return { title: 'A short note', passage, gloss: '', items };
    }
    const [title, base, alternate] = reading[plan.key];
    return { title, passage: variant ? alternate : base, gloss: '', items };
  };
}

module.exports = { fixtureModel };
