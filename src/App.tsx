import { Route, Routes, Navigate } from "react-router";
import { LoginPage } from "./pages/LoginPage";
import {
  StatsPage,
} from "./pages/StudentPage";
import { StudentLayout } from "./components/StudentLayout";
import { AdminLayout } from "./components/AdminLayout";
import { AdminPage, UserPage, TestManagementPage } from "./pages/AdminPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import { TestsPage } from './pages/TestsPage';
import { TestRunPage } from './pages/TestRunPage';
import { ExhibitPage } from './Exhibit/ExhibitPage';
import { TestResultPage } from "./pages/TestResultPage";
import ProfilePage from "./pages/ProfilePage";



function App() {
  const {role} = useAuth();

  const homePath =
    role === "admin"
      ? "/admin"
      : role === "student"
        ? "/student/tests"
        : "/login";

  return (
    <Routes>
      <Route path="/" element={<Navigate to={homePath} replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/exhibit" element={<ExhibitPage exhibitId={4} />} />
      <Route element={<ProtectedRoute  allowedRole="student" />}>
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<Navigate to="tests" replace />} />
          <Route path="tests" element={<TestsPage />} />
          <Route path="tests/:testId" element={<TestRunPage />} />
          <Route path="tests/:testId/result" element={<TestResultPage />} />
          <Route path="stats" element={<StatsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute  allowedRole="admin" />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminPage/>} />
          <Route path="users" element={<UserPage />} />
          <Route path="tests" element={<TestManagementPage />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
