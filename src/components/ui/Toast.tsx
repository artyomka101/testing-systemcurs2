import styled from "@emotion/styled";
import type { ToastProps } from "../../types/toast";

const Notification = styled.div<{ type: ToastProps["type"] }>`
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  max-width: calc(100vw - 40px);
  background: white;
  border: 1px solid ${({ type }) => (type === "success" ? "green" : "red")};
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
`;

const Button = styled.button`
  border: none;
  background: none;
  cursor: pointer;
  font-size: 18px;
`;

function Toast({ type, message, onClose }: ToastProps) {
  return (
    <Notification type={type} role={type === "success" ? "status" : "alert"}>
      <span>{message}</span>

      <Button type="button" onClick={onClose}>
        ×
      </Button>
    </Notification>
  );
}

export default Toast;
