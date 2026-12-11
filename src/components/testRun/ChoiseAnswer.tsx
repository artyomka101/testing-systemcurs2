import type { ChoiseAnswerProps } from "../../types/testRun";
import { AnswerOption } from "./AnswerOption";
import styled from "@emotion/styled";

const Option = styled.label`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

export function ChoiseAnswer({ questionId, type, options }: ChoiseAnswerProps) {
  return (
    <Option>
      {options.map((option) => (
        <AnswerOption
          key={option.id}
          type={type === "single" ? "radio" : "checkbox"}
          name={questionId}
          value={option.id}
          text={option.text}
        />
      ))}
    </Option>
  );
}
