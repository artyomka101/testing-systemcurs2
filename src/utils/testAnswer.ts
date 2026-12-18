import type {
  Question,
  TestAnwer,
  TestResult,
  TestRun,
} from "../types/testRun";

export function collectAnswers(
  form: HTMLFormElement,
  questions: Question[],
): TestAnwer[] {
  const formData = new FormData(form);

  return questions.map((questions) => ({
    questionId: questions.id,
    values: formData.getAll(questions.id).map((value) => String(value).trim()),
  }));
}

export function countUnansweredQuestion(answers: TestAnwer[]): number {
  return answers.filter(
    (anser) =>
      anser.values.length === 0 || anser.values.every((value) => value === ""),
  ).length;
}

export function isAnswerCorrect(question: Question, values: string[]): boolean {
  if (question.type === "text") {
    const text = (values[0] ?? "").trim().toLowerCase();

    if (text === "") {
      return false;
    }

    return question.correctAnswers.some((answer) => values.includes(answer));
  }

  return (
    values.length === question.correctAnswers.length &&
    question.correctAnswers.every((answer) => values.includes(answer))
  );
}

export function calculateResult(
  test: TestRun,
  answers: TestAnwer[],
): TestResult {
  let score = 0;
  let maxScore = 0;

  for (const question of test.questions) {
    maxScore += question.points;
    const answer = answers.find((item) => item.questionId === question.id);
    if(answer && isAnswerCorrect(question, answer.values)) {
      score += question.points
    }
  }

  return{
    testId: test.id,
    score,
    maxScore,
  }
}
