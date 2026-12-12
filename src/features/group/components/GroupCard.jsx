import { useNavigate } from "react-router-dom";
import MemberAvatar from "../../../components/MemberAvatar";

const GroupCard = ({ id, title, description, memberIds = [] }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/group/${id}`);
  };

  return (
    <div className="group-card" onClick={handleClick}>
      <h3>{title}</h3>

      <div className="group-card-members">
        {memberIds.map((memberId) => (
          <MemberAvatar
            key={memberId}
            memberId={memberId}
            className="room-card-avatar"
          />
        ))}
      </div>

      <p>{description}</p>
    </div>
  );
};

export default GroupCard;
