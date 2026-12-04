import type { ExhibitHeaderProps } from './types';
import styled from '@emotion/styled';

const Header = styled.header`
  padding: 0 0 20px;
  margin-bottom: 24px;
  border-bottom: 1px solid #e6e8eb;

  h1 {
    margin: 0;
    font-size: clamp(24px, 3vw, 36px);
    line-height: 1.2;
  }

  p {
    margin: 14px 0 0;
    color: #555b63;
    line-height: 1.6;
  }
`;

export function ExhibitHeader({ title, author, year }: ExhibitHeaderProps) {
  return (
    <Header>
      <h1>{title}</h1>
      <p>
        Автор: {author} Год создания: {year}
      </p>
    </Header>
  );
}