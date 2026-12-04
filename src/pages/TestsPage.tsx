import styled from '@emotion/styled';
import { tests } from '../data/tests';
import { TestCard } from '../components/tests/TestCard';

 
const Heading = styled.h1`
  margin: 0;
  padding: 0 0 28px;
  border-bottom: 1px solid #e6e8eb;
  color: #1672f7;
  font-size: 35px;
`;


const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
 
  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`;

export function TestsPage() {
  return (
    <>
      <Heading>Тестирования</Heading>
      <Grid>
        {tests.map((test) => (
          <TestCard key={test.id} test={test} />
        ))}
      </Grid>
    </>
  );
}
