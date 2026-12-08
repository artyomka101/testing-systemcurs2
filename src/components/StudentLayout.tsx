import { Outlet, NavLink, useNavigate } from "react-router";
import styled from "@emotion/styled";
import { Icon } from "../icons/icons";
import { useAuth } from "../context/AuthContext";
import { useTheme, type Theme } from "../context/ThemeContext";

// type StudentLayoutProps = {
//   logout: () => void;
// };

const Shell = styled.div<{ theme: Theme }>`
  min-height: 100vh;
  display: flex;
  background-color: ${({ theme }) =>
    theme === "dark" ? "#121417" : "#fafafa"};
  color: ${({ theme }) => (theme === "dark" ? "#eceef2" : "#111318")};
  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Sidebar = styled.aside<{ theme: Theme }>`
  width: 240px;
  flex-shrink: 0;
  min-height: 100vh;
  padding: 27px 16px;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => (theme === "dark" ? "#1b1f26" : "#fff")};
  color: ${({ theme }) => (theme === "dark" ? "#eceef2" : "#111318")};
  border-radius: 0 12px 12px 0;

  @media (max-width: 600px) {
    width: 100%;
    min-height: auto;
    border-radius: 0;
  }
`;

const Logo = styled.h2`
  margin-bottom: 22px;
  color: #1672f7;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -1px;
`;

const StyledLink = styled(NavLink)<{ theme: Theme }>`
  height: 44px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 12px;
  border-radius: 10px;
  text-decoration: none;
  color: ${({ theme }) => (theme === "dark" ? "#d8dde6" : "#111318")};
  font-size: 14px;

  &:hover {
    background-color: ${({ theme }) =>
      theme === "dark" ? "#262c36" : "#f3f4f6"};
  }

  &.active {
    background-color: #e7f4ff;
    color: #006fff;
  }

  &.focus-visible {
    outline: 2px solid #1672f7;
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Main = styled.main<{ theme: Theme }>`
  flex: 1;
  min-width: 0;
  padding: 26px 36px;
  background-color: ${({ theme }) =>
    theme === "dark" ? "#121417" : "#fafafa"};
  color: ${({ theme }) => (theme === "dark" ? "#eceef2" : "#111318")};
`;

const ThemeButton = styled.button<{ theme: Theme }>`
  margin-top: auto;
  height: 42px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => (theme === "dark" ? "#323946" : "#e2e6ec")};
  background-color: ${({ theme }) =>
    theme === "dark" ? "#242933" : "#f8fafc"};
  color: ${({ theme }) => (theme === "dark" ? "#eceef2" : "#1e293b")};
  font-size: 13px;
  font-weight: 500;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;

  &:hover {
    background-color: ${({ theme }) =>
      theme === "dark" ? "#2e3542" : "#eef2f6"};
  }

  @media (max-width: 600px) {
    margin-top: 16px;
  }
`;

const TopBar = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;
`;

const LogoutButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background-color: #ffffff;
  color: #3f3f46;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;

  &:hover {
    background-color: #f4f4f5;
    border-color: #d4d4d8;
    color: #18181b;
  }
`;

export function StudentLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <Shell theme={theme}>
      <Sidebar theme={theme}>
        <Logo>ПАЗЛ &amp; [КОД]</Logo>
        <Nav>
          <StyledLink to="/student/tests" theme={theme}>
            <Icon name="tests"></Icon>
            Тестирование
          </StyledLink>
          <StyledLink to="/student/stats" theme={theme}>
            <Icon name="statistics"></Icon>
            Статистика
          </StyledLink>
          <StyledLink to="/student/profile" theme={theme}>
            <Icon name="profile"></Icon>
            Профиль
          </StyledLink>
        </Nav>
        <ThemeButton type="button" theme={theme} onClick={toggleTheme}>
          {theme === "dark" ? "Светлый режим" : "Тёмный режим"}
        </ThemeButton>
      </Sidebar>

      <Main theme={theme}>
        <TopBar>
          <LogoutButton type="button" onClick={handleLogout}>
            <Icon name="logout" size={18} />
            Выйти
          </LogoutButton>
        </TopBar>
        <Outlet />
      </Main>
    </Shell>
  );
}
