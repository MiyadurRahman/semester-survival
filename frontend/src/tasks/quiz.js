import { QUESTIONS } from "./questions.js";

export const QUESTIONS_PER_QUIZ = 3;
export const SECONDS_PER_QUESTION = 12;

/**
 * Picks a few random questions of one topic (a course like "OOP", or "CHAT", "HEALTH", "CLUB")
 * and shuffles their answers. Each question comes back as { q, answers, right }.
 */
export function makeQuiz(topic, random = Math.random) {
  return shuffle(QUESTIONS[topic], random)
    .slice(0, QUESTIONS_PER_QUIZ)
    .map(({ q, answers }) => ({ q, answers: shuffle(answers, random), right: answers[0] }));
}

function shuffle(list, random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
