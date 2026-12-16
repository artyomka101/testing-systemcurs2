import styled from "@emotion/styled";
import { QuestionList } from "./QuestionList";
import type { TestFormProps } from "../../types/testRun";
import { TestSubmit } from "./TestSubmit";
import type { SubmitEvent } from "react";
import {
  collectAnswers,
  countUnansweredQuestion,
  calculateResult,
} from "../../utils/testAnswer";
import { useState } from "react";
import { useNavigate } from "react-router";

const Form = styled.form`
  max-width: 900px;
`;

const Warning = styled.p`
  margin: 12px 0 0;
  color: #a01c04;
  line-height: 1.5;
`;

export function TestForm({ test }: TestFormProps) {
  const navigate = useNavigate();
  const [warn, setWarn] = useState(false);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const answers = collectAnswers(event.currentTarget, test.questions);
    const unansweredCoun = countUnansweredQuestion(answers);
    if (unansweredCoun > 0 && !warn) {
      setWarn(true);
      return;
    }
    console.log(answers);
    const result = calculateResult(test, answers);

    navigate("/student/tests/" + test.id + "/result", {
      replace: true,
      state: { result },
    });
  }
  return (
    <Form onSubmit={handleSubmit} noValidate onChange={() => setWarn(false)}>
      <QuestionList questions={test.questions} />
      <TestSubmit text={warn ? "Отправить с пропусками" : "Отправить"} />
      {warn && (
        <Warning>
          Ответы даны не на все вопросы. Чтобы завершить тест нажмите кнопку
          отправки повторно
        </Warning>
      )}
    </Form>
  );
}
