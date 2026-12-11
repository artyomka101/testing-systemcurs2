import type { QuestionCardProps } from "../../types/testRun";
import styled from "@emotion/styled";
import { ChoiseAnswer } from "./ChoiseAnswer";
import { TextAnswer } from "./TextAnswer";

const taggg = {
  single: "Один вариант",
  multiple: "Несколько вариантов",
  text: "Свой ответ",
};

const Description = styled.p`
  line-height: 1.55;
  margin-top: 0;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  font-size: 20px;
  line-height: 1.35;
  margin-top: 24px;
  margin-bottom: 12px;
`;

const Badge = styled.span`
  background: #ffffff;
  border-radius: 6px;
  font-size: 14px;
  padding: 9px 14px;
`;

const Meta = styled.div`
  align-items: center;
  flex-wrap: wrap;
  display: flex;
  gap: 10px;
  span:first-of-type {
    margin-right: auto;
  }
`;

const Card = styled.fieldset`
  background: #f8f9fb;
  border: 1px solid #e6e8eb;
  border-radius: 12px;
  box-shadow: 0 1px 2px #11131806;
  padding: 20px;
  min-width: 0;


  legend {
    position: absolute;
    width: 1px;
    height: 1px;
    top: -1px;
    left: -1px;
    overflow: hidden;
  }
`;

export function QuestionCard({ question, number }: QuestionCardProps) {
  return (
    <Card>
      <legend>
        Вопрос {number} : {question.title}
      </legend>
      <Meta>
        <Badge>№{number}</Badge>
        <Badge>{taggg[question.type]}</Badge>
        <Badge>Баллы: {question.points}</Badge>
      </Meta>

      <Title id={"title-" + question.id}>{question.title}</Title>

      {question.description && (
        <Description>{question.description}</Description>
      )}

      {question.type === "text" ? (
        <TextAnswer questionId={question.id} />
      ) : (
        <ChoiseAnswer
          questionId={question.id}
          type={question.type}
          options={question.options ?? []}
        />
      )}
    </Card>
  );
}
