import { useParams, useNavigate } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";

const TaskDetail = ({ taskId: taskIdProp, onClose }) => {
  const { taskId: routeTaskId } = useParams();
  const navigate = useNavigate();

  const { tasks, acceptTask, updateTaskStatus } = useAppData();

  const currentUserId = "user-001";
  const id = Number(taskIdProp ?? routeTaskId);

  const task = tasks.find((task) => task.taskId === id);

  const closeDetail = () => {
    if (onClose) {
      onClose();
    } else if (task) {
      navigate(`/project/${task.projectId}`);
    } else {
      navigate("/mypage");
    }
  };

  if (!task) {
    return (
      <div className="task-detail-modal">
        <h2>タスクが見つかりません</h2>
        <button onClick={closeDetail}>閉じる</button>
      </div>
    );
  }

  const isMyTask = task.assigneeId === currentUserId;
  const isCompleted = task.status === "done";

  // タスクを引き受ける
  const handleAccept = () => {
    acceptTask(task.taskId, currentUserId);
    closeDetail();
  };

  // タスクを完了する
  const handleComplete = () => {
    updateTaskStatus(task.taskId, "done");
    closeDetail();
  };

  return (
    <div className="task-detail-modal">
      <h2>{task.title}</h2>

      <div className="task-detail-item">
        <h3>内容</h3>
        <p>{task.description || "説明はありません"}</p>
      </div>

      <div className="task-detail-item">
        <h3>想定作業時間</h3>
        <p>
          {task.hours}時間{task.minutes}分
        </p>
      </div>

      <div className="task-detail-item">
        <h3>期限</h3>
        <p>
          {task.dueDate
            ? (() => {
                const [, month, day] = task.dueDate.split("-").map(Number);

                return `${month}月${day}日`;
              })()
            : "未設定"}
        </p>
      </div>

      <div className="task-detail-item">
        <h3>重要度</h3>
        <p>
          {"★".repeat(task.importance || 0)}
          {"☆".repeat(5 - (task.importance || 0))}
        </p>
      </div>

      <div className="task-detail-item">
        <h3>ポイント数</h3>
        <p>{task.points} pt</p>
      </div>

      <div className="task-detail-item">
        <h3>状態</h3>
        <p>
          {task.status === "not_started" && "未着手"}
          {task.status === "in_progress" && "遂行中"}
          {task.status === "done" && "完了"}
        </p>
      </div>

      <div className="task-detail-buttons">
        {isCompleted ? (
          <p>完了済み</p>
        ) : isMyTask ? (
          <button className="task-complete-button" onClick={handleComplete}>
            完了
          </button>
        ) : task.assigneeId === null ? (
          <button className="task-accept-button" onClick={handleAccept}>
            引き受ける
          </button>
        ) : (
          <p>他のメンバーが担当しています</p>
        )}

        <button className="task-detail-close-button" onClick={closeDetail}>
          閉じる
        </button>
      </div>
    </div>
  );
};

export default TaskDetail;
