export type ToastType = "success" | "error";

export interface ToastProps {
  type: ToastType;
  message: string;
  onClose: () => void;
}

export interface ToastData {
  type: ToastType;
  message: string;
}
