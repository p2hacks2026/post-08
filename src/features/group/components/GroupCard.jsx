import { useNavigate } from "react-router-dom";

const GroupCard = ({ id, title, description }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/group/${id}`);
  };

  return (
    <div className="group-card" onClick={handleClick}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default GroupCard;
