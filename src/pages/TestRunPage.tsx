import { Link, useParams } from 'react-router';
import { TestHeader } from '../components/testRun/TestHeader';
import { TestForm } from '../components/testRun/TestForm';
import { TestTimer } from '../components/testRun/TextTimer';
import { testRuns } from '../data/testRun';



export function TestRunPage() {
  const { testId } = useParams();
  const test = testRuns.find((item) => item.id === Number(testId));
  if (!test) {
    return (
      <>
        <h1>Тест не найден</h1>
        <Link to="/student/tests">К списку тестирований</Link>
      </>
    );
  }
  return (
   <>
      <TestHeader title={test.title} description={test.description} />
      <TestTimer time="10:00" />
      <TestForm questions={test.questions} />
    </>
  );
}