import { CURRENT_USER_ID, useAppData } from "../contexts/AppDataContext";
import "./MemberAvatar.css";

const MemberAvatar = ({
  memberId,
  name = "",
  imageUrl: suppliedImageUrl,
  className = "",
  title,
}) => {
  const { profile } = useAppData();

  const isCurrentUser = memberId === CURRENT_USER_ID;

  const imageUrl = suppliedImageUrl || (isCurrentUser ? profile.imageUrl : "");

  const displayName = isCurrentUser ? profile.userName : name;
  const initial = displayName?.trim()?.charAt(0) || "?";

  return (
    <span
      className={`member-avatar-image ${className}`.trim()}
      title={title || displayName || "メンバー"}
      aria-label={displayName || "メンバー"}
    >
      {imageUrl ? (
        <img src={imageUrl} alt={`${displayName}のプロフィール画像`} />
      ) : (
        <span>{initial}</span>
      )}
    </span>
  );
};

export default MemberAvatar;
