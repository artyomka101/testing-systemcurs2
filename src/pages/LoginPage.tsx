import styled from "@emotion/styled";
import type { Role } from "../types";
import { useState, type SubmitEvent } from "react";
import { Navigate, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { Icon } from "../icons/icons";

const Page = styled.main`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-color: #ffffff;
  box-sizing: border-box;
`;

const Card = styled.div`
  width: 100%;
  max-width: 390px;
  padding: 32px 28px;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.05);
  box-sizing: border-box;
`;

const Title = styled.h1`
  margin: 0 0 22px;
  font-size: 22px;
  font-weight: 700;
  text-align: center;
  color: #18181b;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const Label = styled.label`
  font-size: 13px;
  font-weight: 500;
  color: #3f3f46;
`;

const PasswordField = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
`;

const Input = styled.input<{ error?: boolean; withIcon?: boolean }>`
  width: 100%;
  height: 38px;
  padding: ${({ withIcon }) => (withIcon ? "0 38px 0 12px" : "0 12px")};
  font-size: 14px;
  color: ${({ error }) => (error ? "#dc2626" : "#18181b")};
  background-color: #ffffff;
  border: 1px solid ${({ error }) => (error ? "#f87171" : "#d4d4d8")};
  border-radius: 6px;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${({ error }) => (error ? "#dc2626" : "#2563eb")};
  }
`;

const EyeButton = styled.button`
  position: absolute;
  right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  background: none;
  border: none;
  color: #a1a1aa;
  cursor: pointer;

  &:hover {
    color: #52525b;
  }
`;

const CheckboxRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
`;

const Checkbox = styled.input`
  width: 15px;
  height: 15px;
  margin: 0;
  cursor: pointer;
`;

const ErrorMessage = styled.p`
  margin: 0;
  font-size: 12px;
  color: #71717a;
`;

const SubmitButton = styled.button`
  width: 100%;
  height: 40px;
  margin-top: 4px;
  background-color: #2563eb;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #1d4ed8;
  }
`;

export function LoginPage() {
  const { role, login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  if (role) {
    return (
      <Navigate to={role === "admin" ? "/admin" : "/student/tests"} replace />
    );
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    let nextRole: Role;
    if (username === "student" && password === "12345") {
      nextRole = "student";
    } else if (username === "admin" && password === "12345") {
      nextRole = "admin";
    } else {
      setError("Неверный логин или пароль");
      return;
    }

    setError("");
    login(nextRole);
    navigate(nextRole === "admin" ? "/admin" : "/student/tests", {
      replace: true,
    });
  }
  return (
    <Page>
      <Card>
        <Title>Добро пожаловать!</Title>
        <Form onSubmit={handleSubmit}>
          <Field>
            <Label htmlFor="username">Логин</Label>
            <Input
              type="text"
              value={username}
              id="username"
              error={Boolean(error)}
              required
              onChange={(event) => setUsername(event.target.value)}
            />
          </Field>

          <Field>
            <Label htmlFor="password">Пароль</Label>
            <PasswordField>
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                id="password"
                error={Boolean(error)}
                withIcon
                required
                onChange={(event) => setPassword(event.target.value)}
              />
              <EyeButton
                type="button"
                aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                <Icon name={showPassword ? "eyeOff" : "eye"} size={18} />
              </EyeButton>
            </PasswordField>
          </Field>
          <CheckboxRow>
            <Checkbox
              type="checkbox"
              id="rememberMe"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <Label htmlFor="rememberMe">Запомнить меня</Label>
          </CheckboxRow>

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <SubmitButton type="submit">Войти</SubmitButton>
        </Form>
      </Card>
    </Page>
  );
}
