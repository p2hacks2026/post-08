import { useNavigate } from "react-router-dom";
import "./TaskCard.css";
import MemberAvatar from "../../../components/MemberAvatar";

const TaskCard = ({ task }) => {
  console.log("担当者:", task.assigneeId, task.assigneeName);
  const navigate = useNavigate();

  const changePage = () => {
    navigate(`/task/${task.taskId}`);
  };

  return (
    <div className="task-card" onClick={changePage}>
      {/* タイトル・依頼者名 */}
      <div className="task-card-header">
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

      {/* 時間・ポイント・担当者 */}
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

        {/* 担当者の名前 */}
        {task.assigneeId && (
          <div>
            <span>担当者</span>
            <strong>{task.assigneeName || "担当者不明"}</strong>
          </div>
        )}
      </div>

      {/* 依頼者のアイコン */}
      <div className="task-card-person">
        <MemberAvatar
          memberId={task.createdById}
          name={task.createdByName || "依頼者"}
        />
        <span>{task.createdByName || "依頼者不明"}</span>
      </div>
    </div>
  );
};

export default TaskCard;