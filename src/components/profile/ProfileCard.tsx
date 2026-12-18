import styled from "@emotion/styled";
import type { UserProfile } from "../../types/profile";
import ProfileAvatar from "./ProfileAvatar";
import ProfileInfo from "./ProfileInfo";
import ProfileActions from "./ProfileActions";

interface ProfileCardProps {
  profile: UserProfile;
}

const Card = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px 0;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const RightContent = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 3px;
  min-width: 0;
`;

function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <Card>
      <ProfileAvatar
        src={profile.avatar}
        alt={`Фотография пользователя ${profile.fullName}`}
      />

      <RightContent>
        <ProfileInfo profile={profile} />
        <ProfileActions />
      </RightContent>
    </Card>
  );
}

export default ProfileCard;