// The notice board task: among many notices, click every tuition offer.

export const FIND_SECONDS = 15;

const TUITION = [
  "Tutor needed: Class 8 Math",
  "Home tutor for SSC Physics",
  "English tutor, 3 days a week",
  "Need a tutor for Class 5",
  "HSC Chemistry tutor wanted",
  "Private tutor: ICT, Dhanmondi",
  "Tutor for a Class 3 girl",
  "O Level Math tutor needed",
];

const OTHER = [
  "Lost: blue umbrella",
  "Room for rent near campus",
  "Cricket match on Friday",
  "Blood donation camp",
  "Selling a used calculator",
  "Debate club meeting",
  "Cycle for sale, cheap",
  "Photography workshop",
  "Found: a student ID card",
  "Cultural night rehearsal",
];

export const TUITION_ON_BOARD = 4;
export const OTHERS_ON_BOARD = 8;

/** A shuffled board of notices, each { text, tuition }. */
export function makeBoard(random = Math.random) {
  const pick = (list, count) => shuffle(list, random).slice(0, count);
  const notices = [
    ...pick(TUITION, TUITION_ON_BOARD).map((text) => ({ text, tuition: true })),
    ...pick(OTHER, OTHERS_ON_BOARD).map((text) => ({ text, tuition: false })),
  ];
  return shuffle(notices, random);
}

/** From 0 to 1: tuition notices found, minus one for every wrong notice picked. */
export function findScore(board, picked) {
  const right = board.filter((notice, i) => notice.tuition && picked.has(i)).length;
  const wrong = board.filter((notice, i) => !notice.tuition && picked.has(i)).length;
  return Math.max(0, (right - wrong) / TUITION_ON_BOARD);
}

function shuffle(list, random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
