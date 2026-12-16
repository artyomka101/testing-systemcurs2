export type QuestionType = "single" | "multiple" | "text";

export type QuestionOption = {
  id: string;
  text: string;
};

export type Question = {
  id: string;
  type: QuestionType;
  title: string;
  description?: string;
  points: number;
  options?: QuestionOption[];
  correctAnswers: string[];
};

export type TestRun = {
  id: number;
  title: string;
  description: string;
  questions: Question[];
};

export type TestHeaderProps = {
  title: string;
  description: string;
};

export type TestFormProps = { test: TestRun };
export type QuestionListProps = { questions: Question[] };
export type QuestionCardProps = {
  question: Question;
  number: number;
};


export type ChoiseAnswerProps = {
  questionId: string;
  type: "single" | "multiple";
  options: QuestionOption[];
};

export type AnswerOptionProps = {
  type: "radio" | "checkbox";
  name: string;
  value: string;
  text: string;
};

export type TextAnswerProps = {
  questionId: string;
};


export type TestAnwer = {
  questionId: string;
  values: string[];
  
}
export type TestTimerProps = {
  time: string;
};

export type TestResult = {
  testId: number;
  score: number;
  maxScore: number;
};