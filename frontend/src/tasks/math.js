// The tuition task: the child's math homework. Quick sums the tutor has to answer right.

export const MATH_SECONDS = 25;
export const PROBLEMS_PER_TASK = 5;

const between = (random, low, high) => low + Math.floor(random() * (high - low + 1));

/** One problem, like { text: "7 × 8", answer: 56 }: adding, taking away or times tables. */
export function makeProblem(random = Math.random) {
  const kind = Math.floor(random() * 3);
  if (kind === 0) {
    const a = between(random, 10, 60);
    const b = between(random, 5, 39);
    return { text: `${a} + ${b}`, answer: a + b };
  }
  if (kind === 1) {
    const a = between(random, 20, 90);
    const b = between(random, 5, a);
    return { text: `${a} − ${b}`, answer: a - b };
  }
  const a = between(random, 2, 12);
  const b = between(random, 2, 12);
  return { text: `${a} × ${b}`, answer: a * b };
}

export function makeProblems(random = Math.random) {
  return Array.from({ length: PROBLEMS_PER_TASK }, () => makeProblem(random));
}
