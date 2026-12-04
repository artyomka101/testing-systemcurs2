import styled from '@emotion/styled';
import { QuestionList } from './QuestionList';
import type { TestFormProps } from '../../types/testRun';

const Form = styled.div`
  max-width: 900px;
`;

export function TestForm({ questions }: TestFormProps) {
  return (
    <Form>
      <QuestionList 
      questions={questions} />
    </Form>
  );
}