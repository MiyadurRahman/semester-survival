// The typing task for the assignment and the lab: type real lines of Java code.

export const TYPING_SECONDS = 30;
export const LINES_PER_TASK = 3;

export const CODE_LINES = [
  "int total = a + b;",
  'String name = "Rafi";',
  "for (int i = 0; i < 5; i++) {",
  "return grades.size();",
  "public class Student {",
  "list.add(new Course());",
  "if (energy > 50) study();",
  "System.out.println(cgpa);",
  "private double knowledge;",
  "boolean done = false;",
];

export function pickLines(random = Math.random) {
  const copy = [...CODE_LINES];
  const picked = [];
  while (picked.length < LINES_PER_TASK) {
    picked.push(copy.splice(Math.floor(random() * copy.length), 1)[0]);
  }
  return picked;
}

/** How many characters are right, in the right place. */
export function rightCharacters(target, typed) {
  let right = 0;
  for (let i = 0; i < target.length; i++) {
    if (typed[i] === target[i]) right += 1;
  }
  return right;
}

/** From 0 to 1: right characters out of all the characters of all the lines. A line not reached counts as empty. */
export function typingScore(targets, typedLines) {
  const total = targets.reduce((sum, line) => sum + line.length, 0);
  const right = targets.reduce((sum, line, i) => sum + rightCharacters(line, typedLines[i] ?? ""), 0);
  return right / total;
}
