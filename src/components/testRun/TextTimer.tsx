import styled from '@emotion/styled';
import type { TestTimerProps } from '../../types/testRun';

const Container = styled.aside`
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 145px;
  padding: 14px 20px;
  border: 1px solid #e6e8eb;
  border-radius: 8px;
  background-color: white;
  color: #1672f7;
  text-align: center;
`;

const Label = styled.span`
  font-size: 14px;
  line-height: 1.4;
  color: #5a6577;
`;

const Time = styled.span`
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
`;

export function TestTimer({ time }: TestTimerProps) {
  return (
    <Container aria-label="Оставшееся время">
      <Label>Осталось времени:</Label>
      <Time>{time}</Time>
    </Container>
  );
}
