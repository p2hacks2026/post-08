import { useParams, useNavigate } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";

const TaskDetail = () => {
  const { taskId } = useParams();
  const navigate = useNavigate();

  const { tasks, acceptTask, updateTaskStatus } = useAppData();

  const currentUserId = "user-001";
  const id = Number(taskId);

  // タスクを検索
  const task = tasks.find((task) => task.taskId === id);

  if (!task) {
    return (
      <div>
        <h1>タスクが見つかりません</h1>
        <button onClick={() => navigate("/task/list")}>タスク一覧に戻る</button>
      </div>
    );
  }

  const isMyTask = task.assigneeId === currentUserId;
  const isCompleted = task.status === "done";

  // タスクを引き受ける
  const handleAccept = () => {
    acceptTask(task.taskId, currentUserId);
    navigate(`/project/${task.projectId}`);
  };

  // タスクを完了する
  const handleComplete = () => {
    updateTaskStatus(task.taskId, "done");
    navigate(`/project/${task.projectId}`);
  };

  return (
    <div>
      <h1>{task.title}</h1>
      <div>
        <h3>説明</h3>
        <p>{task.description}</p>
      </div>
      <div>
        <h3>想定作業時間</h3>
        <p>
          {task.hours}時間{task.minutes}分
        </p>
      </div>
      <div>
        <h3>期限</h3>
        <p>
          {task.dueDate
            ? (() => {
                const [year, month, day] = task.dueDate.split("-").map(Number);
                return `${month}月${day}日`;
              })()
            : "未設定"}
        </p>
      </div>
      <div>
        <h3>重要度</h3>
        <p>
          {"★".repeat(task.importance || 0)}
          {"☆".repeat(5 - (task.importance || 0))}
        </p>
      </div>
      <div>
        <h3>ポイント数</h3>
        <p>{task.points}ポイント</p>
      </div>
      <div>
        <h3>状態</h3>
        <p>
          {task.status === "not_started" && "Not started"}
          {task.status === "in_progress" && "In progress"}
          {task.status === "done" && "Done"}
        </p>
      </div>
      {/* 状態によってボタンを変更 */}
      {isCompleted ? (
        <p>完了済み</p>
      ) : isMyTask ? (
        <button onClick={handleComplete}>完了</button>
      ) : task.assigneeId === null ? (
        <button onClick={handleAccept}>引き受ける</button>
      ) : (
        <p>他のメンバーが担当しています</p>
      )}
      <button onClick={() => navigate(`/project/${task.projectId}`)}>
        プロジェクトに戻る
      </button>
    </div>
  );
};

export default TaskDetail;
