import type { Question, TestAnwer } from "../types/testRun";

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


