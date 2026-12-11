import type { TextAnswerProps } from "../../types/testRun";
import styled from "@emotion/styled";

const Field = styled.textarea`
  display: block;
  width: 100%;
  min-height: 115px;
  resize: vertical;
  padding: 16px;
  border: 1px solid #dce1e5;
  background-color: white;
  line-height: 1.6;

  &placeholder {
    color: #7b818a;
  }
`;

export function TextAnswer({ questionId }: TextAnswerProps) {
  return <Field name={questionId} placeholder="Введите свой ответ" />;
}
