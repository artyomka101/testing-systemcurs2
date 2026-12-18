import { useState } from "react";
import styled from "@emotion/styled";
import ProfileCard from "../components/profile/ProfileCard";
import { profileData } from "../data/profile";
import Toast from "../components/ui/Toast";
import type { ToastData } from "../types/toast";

const Page = styled.div`
  width: 100%;
`;

const Title = styled.h1`
  color: #2878d0;
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 20px;
`;

const Buttons = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
`;

const Button = styled.button`
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: white;
  cursor: pointer;
`;
const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #e5e5e5;
`;

function ProfilePage() {
  const [toast, setToast] = useState<ToastData | null>(null);
  return (
    <>
      <Page>
        <Title>Профиль</Title>
        <Divider />
        <ProfileCard profile={profileData} />
        <Buttons>
          <Button
            type="button"
            onClick={() =>
              setToast({
                type: "success",
                message: "Действие выполнено",
              })
            }
          >
            Показать успех
          </Button>

          <Button
            type="button"
            onClick={() =>
              setToast({
                type: "error",
                message: "Не удалось выполнить действие",
              })
            }
          >
            Показать ошибку
          </Button>
        </Buttons>

        {toast && (
          <Toast
            type={toast.type}
            message={toast.message}
            onClose={() => setToast(null)}
          />
        )}
      </Page>
    </>
  );
}

export default ProfilePage;
