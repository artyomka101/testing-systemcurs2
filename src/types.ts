export type Role = "student" | "admin";

export type TestStatus = "available" | "retry" | "completed";

export type TestItem = {
  id: number;
  title: string;
  description: string;
  organization: string;
  direction: string;
  course: string;
  tags: string[];
  deadline: string;
  durationMinutes: number;
  status: TestStatus;
  score: number | null;
  maxScore: number;
};
