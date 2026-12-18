import styled from "@emotion/styled";

interface ProfileAvatarProps {
  src: string;
  alt: string;
}

const AvatarImage = styled.img`
  width: 155px;
  height: 155px;
  border-radius: 10px;
`;



function ProfileAvatar({ src, alt }: ProfileAvatarProps) {
  return <AvatarImage src={src} alt={alt} />;
}

export default ProfileAvatar;
