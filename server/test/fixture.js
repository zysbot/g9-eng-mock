'use strict';

const singles = [
  ["I ___ at sunrise because our dog needs a walk before breakfast.", ["get up", "get off", "go out", "sit down"], "get up"],
  ["The toy belongs in the green box. Please ___ it after you play.", ["put back", "look at", "wake up", "get on"], "put back"],
  ["There are stairs all the way to the top. We have to go ___; bikes cannot go up there.", ["on foot", "by bus", "at work", "from home"], "on foot"],
  ["This bus is going to the beach. If you want the library, ___ at the next stop.", ["get off", "stay up", "go back", "take turns"], "get off"],
  ["I need just ___ paper for the note, not a whole notebook.", ["a piece of", "a glass of", "a bottle of", "a cup of"], "a piece of"],
  ["Our art class meets every Tuesday and Friday. We have it ___.", ["twice a week", "once a week", "every morning", "once a month"], "twice a week"],
  ["Where ___ your aunt get the flour for these cakes? At the market?", ["does", "do", "is", "has"], "三單問句"],
  ["I ___ any snow on the hill yesterday. The ground was all green.", ["did not see", "do not see", "am not seeing", "does not see"], "過去式否定"],
  ["There are two chairs by the door. Is there ___ space for a third one?", ["any", "many", "a few", "a little of"], "some / any"]
];

const reading = {
  reading1: ['Stories', 'Mina found a hat by the lake. She left a note on the gate so its owner could find it.'],
  reading2: ['Timetable', 'Art class: Room 2. Bring a pencil. Music class: Room 4. Bring your song book. Both classes start at noon.'],
  reading3: ['Questions', 'A bus can move many people at a time. Ten cars need much more space than one bus. That matters on busy streets.']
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
      const items = singles.map(([q, options, tag], i) => ({
        vol: invalidScope ? 6 : 2,
        q: variant ? ['Please fill in ___ because you are writing a note.', 'Reread any ___ marks on the garden sign.',
          'Does this ___ feel easy enough for everybody?', 'Pick a ___ place near the big tree.',
          'The lake has a ___ name on the new paper map.', 'When the bus comes be sure to ___ with care.',
          'How ___ your class feel about this small change?', 'They ___ hear any noise all night long.',
          'Do we have ___ hot water left in the old cup?'][i] : q,
        options, tag, ans: 0
      }));
      return { title: '', passage: '', gloss: '', items };
    }
    const items = Array.from({ length: plan.count }, (_, i) => ({
      vol: 2, q: plan.kind === 'reading' ? ['What is this part about?', 'Which thing does the reader need?', 'What can we learn from the text?'][i] : '',
      options: ['Choice one', 'Choice two', 'Choice three', 'Choice four'], ans: 0, tag: '篇章理解'
    }));
    if (plan.kind === 'cloze') {
      const passage = variant
        ? 'The class is making a small garden. We __1__ the old boxes today. Before we go home, please __2__ the new plants.'
        : 'The dog was by our door last night. We __1__ it some water. This morning, it __2__ near the door again.';
      return { title: 'A short note', passage, gloss: '', items };
    }
    const [title, base] = reading[plan.key];
    const alternate = {
      reading1: 'A bird came into the room through a window. Tim opened the door and waited for it to go outside.',
      reading2: 'Blue bags go under the desk. Red bags go by the door. Bring a new card for the school bus.',
      reading3: 'A flower needs water and sun. Leave it near the window, and check it on warm days. The soil can get dry fast.'
    };
    return { title, passage: variant ? alternate[plan.key] : base, gloss: '', items };
  };
}

module.exports = { fixtureModel };
