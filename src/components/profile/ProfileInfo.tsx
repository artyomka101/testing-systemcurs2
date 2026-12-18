import styled from "@emotion/styled";
import type { UserProfile } from "../../types/profile";

interface ProfileInfoProps {
  profile: UserProfile;
}

const InfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Name = styled.h2`
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  color: #222;
`;

const Badge = styled.span`
  background: #f0f3f7;
  color: #444;
  padding: 5px 10px;
  border-radius: 5px;
  font-size: 12px;
`;

const OrganizationBadge = styled(Badge)`
  background: #e3f2ff;
  color: #2878d0;
  font-weight: 600;
`;

const NameRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
`;

const Social = styled.a`
  color: #777;
  font-size: 13px;
  text-decoration: none;

  &:hover {
    color: #2878d0;
  }
`;

const Directions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const DirectionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

function ProfileInfo({ profile }: ProfileInfoProps) {
  return (
    <InfoContainer>
      <NameRow>
        <Name>{profile.fullName}</Name>
        <OrganizationBadge>{profile.organization}</OrganizationBadge>
      </NameRow>

      <Social
        href={profile.social}
        target="_blank"
        rel="noopener noreferrer"
      >
        {profile.social.replace("https://", "")}
      </Social>

      <Directions>
        {profile.studyDirections.map((item, index) => (
          <DirectionRow key={`${item.group}-${item.direction}-${index}`}>
            <Badge>{item.group}</Badge>
            <Badge>{item.course}</Badge>
            <Badge>{item.direction}</Badge>
          </DirectionRow>
        ))}
      </Directions>
    </InfoContainer>
  );
}

export default ProfileInfo;