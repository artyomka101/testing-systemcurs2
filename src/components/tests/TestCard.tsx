import styled from "@emotion/styled";
import { Link } from "react-router";
import type { TestItem } from "../../types";
import { useTheme, type Theme } from "../../context/ThemeContext";

const Card = styled.article<{ theme: Theme }>`
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => (theme === "dark" ? "#1b1f26" : "#fff")};
  border-radius: 16px;
  border: 1px solid
    ${({ theme }) => (theme === "dark" ? "#323946" : "#dde2e4")};
  padding: 30px 24px 20px;
  min-height: 290px;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
`;

const Title = styled.h2<{ theme: Theme }>`
  margin: 0 0 12px;
  font-size: 23px;
  padding-right: 80px;
  color: ${({ theme }) => (theme === "dark" ? "#eceef2" : "#111318")};
`;

const Description = styled.p<{ theme: Theme }>`
  font-size: 13px;
  line-height: 1.6;
  margin: 0 0 16px;
  max-width: 530px;
  color: ${({ theme }) => (theme === "dark" ? "#b8c0cc" : "#111318")};
`;

const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
`;

const Tag = styled.span`
  padding: 4px 12px;
  border: 1px solid #b8d5ff;
  border-radius: 10px;
  color: #1677ff;
  font-size: 12px;
  display: inline-flex;
  align-items: center;
`;

const Info = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 12px;
`;

const Deadline = styled.span`
  display: inline-flex;
  gap: 6px;
  align-items: center;
  padding: 6px 14px;
  border-radius: 10px;
  background: #ffa51f;
  color: white;
  font-size: 13px;
`;

const DeadTime = styled.span`
  display: inline-flex;
  gap: 6px;
  align-items: center;
  padding: 6px 14px;
  border-radius: 10px;
  background: #f4f9ff;
  color: #1677ff;
  font-size: 13px;
`;

const Ribbon = styled.div`
  position: absolute;
  right: 32px;
  top: 0;
  width: 80px;
  height: 104px;
  padding-top: 26px;
  text-align: center;
  background: #e7f4ff;
  color: #1677ff;
  font-size: 28px;
  font-weight: bold;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%);
  span {
    color: #a3cfff;
  }
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: auto;
  padding-top: 16px;
`;

const Action = styled(Link)`
  margin-left: auto;
  padding: 12px 24px;
  min-width: 130px;
  text-align: center;
  text-decoration: none;
  background: #1074f6;
  color: white;
  border-radius: 11px;
  font-size: 14px;
  font-weight: bold;
  
  &.retry {
    border: 1px solid #dce1e5;
    background: white;
    color: #222;
    font-weight: normal;
  }
`;

const Completed = styled.span`
  margin-left: auto;
  padding: 10px 16px;
  background: #00c647;
  color: white;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
`;

function Icon({ name }: { name: "calendar" | "timer" }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      {name === "calendar" ? (
        <>
          <rect x="4" y="5" width="16" height="16" rx="2" />
          <path d="M8 2v6m8-6v6M4 10h16m-12 5 3 3 5-5" />
        </>
      ) : (
        <>
          <circle cx="12" cy="14" r="8" />
          <path d="M9 2h6m-3 4v-4m0 9v5m7-11 2 2" />
        </>
      )}
    </svg>
  );
}

export function TestCard({ test }: { test: TestItem }) {
  const { theme } = useTheme();
  const date = new Date(test.deadline + "T00:00:00").toLocaleDateString("ru-RU");

  return (
    <Card theme={theme}>
      {test.score !== null && (
        <Ribbon aria-label={`Результат ${test.score} из ${test.maxScore}`}>
          {test.score}
          <span>/{test.maxScore}</span>
        </Ribbon>
      )}

      <Title theme={theme}>{test.title}</Title>
      <Description theme={theme}>{test.description}</Description>
      
      <TagRow>
        {[test.organization, test.direction, test.course, ...test.tags].map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </TagRow>

      <Info>
        <Deadline>
          <Icon name="calendar" />
          {date}
        </Deadline>
        <DeadTime>
          <Icon name="timer" />
          {test.durationMinutes} минут
        </DeadTime>
      </Info>

      <Footer>
        {test.status === "retry" && <Tag>↻ Можно пройти заново</Tag>}
        
        {test.status === "completed" ? (
          <Completed>Выполнено ✓</Completed>
        ) : (
          <Action
            to={`/student/tests/${test.id}`}
            className={test.status === "retry" ? "retry" : ""}
          >
            {test.status === "retry" ? "Пройти заново ↻" : "Пройти"}
          </Action>
        )}
      </Footer>
    </Card>
  );
}