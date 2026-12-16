import { Link, useLocation, useParams } from "react-router";

import type { TestResult } from "../types/testRun";

export function TestResultPage() {
  const { state } = useLocation();
  const { testId } = useParams();

  const result: TestResult | undefined = state?.result;

  if (!result || result.testId !== Number(testId)) {
    return (
      <section>
        <h1>Результат недоступен</h1>
        <p>Сначало пройдите тестирование</p>
        <Link to="/student/tests">К списку тестирований</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Результат завершено</h1>
      <p>
        Результат: {result.score}/{result.maxScore}
      </p>
      <Link to="/student/tests">К списку тестирований</Link>
    </section>
  );
}
