// dialogue.js — every spoken line. Barnaby the cat answers differently
// depending on what Mira has already done: he remembers.
// Progress: 0 start, 1 oil taken, 2 drawer oiled, 3 key found, 4 clock wound.
const CAT_LINES = [
  // 0 — nothing done yet
  [
    'Barnaby: "The clock stopped the day the moon went quiet, girl. It will not wake for wishing."',
    'Barnaby: "Start with the drawer, if you must. It sticks. Everything in this house sticks, sooner or later."',
    'Barnaby: "I have watched nine clockmakers fail at that drawer. The tenth one brought oil. Remember that."',
  ],
  // 1 — oil taken
  [
    'Barnaby: "Oil. Good. You listen better than the last one. The drawer will open now — it only wanted asking."',
    'Barnaby: "That drawer has held the brass key since your grandfather\'s hands were young. Go on."',
  ],
  // 2 — drawer oiled
  [
    'Barnaby: "There it is. The brass key, right where he left it. He always said: the key remembers the clock."',
  ],
  // 3 — key found
  [
    'Barnaby: "Wind it slow, Mira. A clock woken in a hurry keeps angry time."',
    'Barnaby: "Midnight is coming. The moon is listening. Wind it, and let it sing."',
  ],
  // 4 — clock wound
  [
    'Barnaby: "Listen. It remembers how to sing."',
  ],
];

const MIRA_LINES = {
  drawerStuck: 'Mira: "Stuck fast. The wood has swollen shut — this needs oil before it will move."',
  drawerOiled: 'Mira: "There — the oil did it. The drawer slides open..."',
  keyFound: 'Mira: "The brass key! Grandfather\'s key, right where he left it."',
  clockLocked: 'Mira: "Locked. The winding hole is shaped for one key only — a brass one."',
  clockWound: 'Mira: "It\'s alive. Listen to it tick — the whole house is breathing again."',
  window: 'Mira: "The moon is so low tonight. Midnight, and the clock still asleep..."',
  oilTaken: 'Mira: "Oil can, full. Grandfather kept everything oiled but the one drawer that mattered."',
  needOilFirst: 'Mira: "I should look around first. Something here must loosen this drawer."',
  needKeyFirst: 'Mira: "The keyhole is empty. I need the brass key before this clock will turn."',
};

export function catLine(progress, talked) {
  const lines = CAT_LINES[Math.min(progress, CAT_LINES.length - 1)];
  return lines[Math.min(talked, lines.length - 1)];
}

export function makeDialogue() {
  return { speaker: '', text: '', until: 0, catTalked: 0 };
}

export function say(dialogue, text, seconds = 6) {
  dialogue.text = text;
  dialogue.until = performance.now() + seconds * 1000;
}

export function dialogueVisible(dialogue) {
  return dialogue.text !== '' && performance.now() < dialogue.until;
}

export { MIRA_LINES };
