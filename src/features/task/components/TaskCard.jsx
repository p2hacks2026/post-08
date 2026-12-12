import { useNavigate } from "react-router-dom";
import "./TaskCard.css";
import MemberAvatar from "../../../components/MemberAvatar";

const TaskCard = ({ task }) => {
  const navigate = useNavigate();

  const changePage = () => {
    navigate(`/task/${task.taskId}`);
  };

  return (
    <div className="task-card" onClick={changePage}>
      {/* 依頼者・タイトル */}
      <div className="task-card-header">
        <MemberAvatar
          memberId={task.createdById}
          name={task.createdByName}
          className="room-card-avatar"
        />

        <div className="task-card-title">
          <span className="task-card-creator">
            {task.createdByName || "依頼者不明"}
          </span>

          <h3>{task.title}</h3>
        </div>
      </div>

      {/* タスクの説明 */}
      <p className="task-card-description">
        {task.description || "説明はありません"}
      </p>

      {/* 時間・ポイント */}
      <div className="task-card-info">
        <div>
          <span>予想所要時間</span>
          <strong>
            {task.hours}時間{task.minutes}分
          </strong>
        </div>

        <div>
          <span>獲得ポイント</span>
          <strong>{task.points} pt</strong>
        </div>
      </div>
    {task.assigneeId && (
        <div className="task-card-assignee">
          <MemberAvatar
            memberId={task.assigneeId}
            name={task.assigneeName || "担当者"}
            className="task-card-assignee-avatar"
          />
          <span>{task.assigneeName}</span>
        </div>
    )}
    </div>
  );
};

export default TaskCard;
