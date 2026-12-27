import assert from "node:assert/strict";
import test from "node:test";
import { findScore, makeBoard, TUITION_ON_BOARD } from "./find.js";
import { focusScore, hitFocus, isFocusOver, newFocusGame, stepFocus } from "./focus.js";
import { makeProblem } from "./math.js";
import { markerAt, zoneScore } from "./timing.js";
import { pickLines, rightCharacters, typingScore } from "./typing.js";

test("focus: notes pop up, a caught note counts, a touched phone takes one away, and the game ends", () => {
  let game = newFocusGame();
  while (game.items.length === 0) game = stepFocus(game, () => 0.1); // 0.1 < 70%: a note
  game = hitFocus(game, game.items[0].id);
  assert.equal(game.caught, 1);
  assert.equal(focusScore(game), 1);

  while (!game.items.some((i) => i.kind === "phone")) game = stepFocus(game, () => 0.9); // a phone
  game = hitFocus(game, game.items.find((i) => i.kind === "phone").id);
  assert.equal(game.distracted, 1);
  assert.equal(focusScore(game), 0);

  while (!isFocusOver(game)) game = stepFocus(game);
  assert.equal(stepFocus(game), game, "nothing moves after the time is up");
});

test("typing: right characters in the right place count", () => {
  assert.equal(rightCharacters("int x;", "int x;"), 6);
  assert.equal(rightCharacters("int x;", "int y;"), 5);
  assert.equal(typingScore(["ab", "cd"], ["ab"]), 0.5); // the second line was never reached
  assert.equal(new Set(pickLines()).size, 3);
});

test("math: every problem has the right answer", () => {
  for (let i = 0; i < 200; i++) {
    const { text, answer } = makeProblem();
    const [a, op, b] = text.split(" ");
    const expected = { "+": +a + +b, "−": a - b, "×": a * b }[op];
    assert.equal(answer, expected, text);
    assert.ok(answer >= 0, text);
  }
});

test("find: the board has the tuition notices, and picking wrong ones costs", () => {
  const board = makeBoard();
  const tuition = board.flatMap((notice, i) => (notice.tuition ? [i] : []));
  const other = board.findIndex((notice) => !notice.tuition);
  assert.equal(tuition.length, TUITION_ON_BOARD);
  assert.equal(findScore(board, new Set(tuition)), 1);
  assert.equal(findScore(board, new Set([...tuition, other])), 0.75);
  assert.equal(findScore(board, new Set([other])), 0);
});

test("timing: the marker goes across and back, and the middle scores best", () => {
  assert.equal(markerAt(0, 1), 0);
  assert.equal(markerAt(0.5, 1), 1);
  assert.equal(markerAt(0.25, 1), 0.5);
  assert.equal(zoneScore(0.5), 1);
  assert.equal(zoneScore(0.65), 0.5);
  assert.equal(zoneScore(0.95), 0);
});
