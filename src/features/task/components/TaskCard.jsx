import { useNavigate } from "react-router-dom";
import "./TaskCard.css";

const TaskCard = ({ task }) => {
  const navigate = useNavigate();

  const changePage = () => {
    navigate(`/task/${task.taskId}`);
  };

  return (
    <div className="task-card" onClick={changePage}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <div className="task-card-info">
        <span>
          想定時間：{task.hours}時間{task.minutes}分
        </span>
        <span>{task.points}ポイント</span>
      </div>
    </div>
  );
};

export default TaskCard;
