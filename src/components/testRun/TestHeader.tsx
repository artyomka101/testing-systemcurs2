import styled from '@emotion/styled';
import { Link } from 'react-router';
import type { TestHeaderProps } from '../../types/testRun';

const Description = styled.p`
  line-height: 1.6;
  margin-top: 20px;
  margin-bottom: 0;
  max-width: 1040px;
`;

const Title = styled.h1`
  color: #1672f7;
  line-height: 1.2;
  margin: 0;
`;

const Back = styled(Link)`
  background: #f3f8ff;
  border-radius: 8px;
  text-decoration: none;
  font-size: 28px;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const TitleRow = styled.div`
  gap: 14px;
  display: flex;
  padding-right: 96px;
  align-items: flex-start;
`;

const Header = styled.header`
  border-bottom: 1px solid #e6e8eb;
  margin-bottom: 26px;
  padding-bottom: 24px;
`;

export function TestHeader({ title, description }: TestHeaderProps) {
  return (
    <Header>
      <TitleRow>
        <Back to="/student/tests" aria-label="Вернуться к тестам">
        ←
        </Back>
        <Title>{title}</Title>
      </TitleRow>
      <Description>{description}</Description>
    </Header>
  );
}