import assert from "node:assert/strict";
import test from "node:test";
import { QUESTIONS } from "./questions.js";
import { makeQuiz, QUESTIONS_PER_QUIZ } from "./quiz.js";

const COURSES = ["OOP", "OOP_LAB", "DATA_STRUCTURES", "DISCRETE_MATH", "ENGLISH"]; // the Course enum in Java
const TOPICS = [...COURSES, "CHAT", "HEALTH", "CLUB"];

test("every topic has enough questions, each with 4 different answers", () => {
  for (const course of TOPICS) {
    assert.ok(QUESTIONS[course].length >= QUESTIONS_PER_QUIZ, `${course} needs more questions`);
    for (const { q, answers } of QUESTIONS[course]) {
      assert.equal(new Set(answers).size, 4, `${course}: "${q}"`);
    }
  }
});

test("a quiz has different questions, and the right answer is always one of the choices", () => {
  for (const course of TOPICS) {
    const quiz = makeQuiz(course);
    assert.equal(quiz.length, QUESTIONS_PER_QUIZ);
    assert.equal(new Set(quiz.map((question) => question.q)).size, QUESTIONS_PER_QUIZ);
    for (const question of quiz) {
      assert.ok(question.answers.includes(question.right));
    }
  }
});
