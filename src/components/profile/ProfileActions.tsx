import styled from "@emotion/styled";

const ActionsContainer = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 20px;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  padding: 10px 18px;
  border: 1px solid #e1e1e1;
  border-radius: 6px;
  background: #fff;
  color: #777;
  font-size: 12px;
  cursor: not-allowed;

  &:disabled {
    opacity: 0.8;
  }
`;

function ProfileActions() {
  return (
    <ActionsContainer>
      <ActionButton type="button" disabled>
        Поменять фото
      </ActionButton>

      <ActionButton type="button" disabled>
        Изменить пароль
      </ActionButton>
    </ActionsContainer>
  );
}

export default ProfileActions;