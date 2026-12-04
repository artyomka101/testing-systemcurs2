import styled from '@emotion/styled';
import type { ExhibitDetailsProps } from './types';

const Details = styled.section`
  display: grid;
  gap: 12px;

  p {
    margin: 0;
    line-height: 1.7;
  }
`;

const Meta = styled.p`
  color: #555b63;
`;

export function ExhibitDetails({ description, material, location }: ExhibitDetailsProps) {
  return (
    <Details>
      <p>{description}</p>
      
      {material && <Meta>Материал: {material}</Meta>}

      {location && <Meta>Местоположение: {location}</Meta>}
    </Details>
  );
}