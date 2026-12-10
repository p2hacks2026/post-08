import { useParams, useOutletContext, useNavigate } from "react-router-dom";

const TaskDetail = () => {
  const { taskId } = useParams();

  const { tasks, myTasks, completedTasks, acceptTask, completeTask } =
    useOutletContext();

  const navigate = useNavigate();

  const id = Number(taskId);

  // すべてのタスクから検索
  const task =
    tasks.find((task) => task.id === id) ||
    myTasks.find((task) => task.id === id) ||
    completedTasks.find((task) => task.id === id);

  if (!task) {
    return (
      <div>
        <h1>タスクが見つかりません</h1>
        <button onClick={() => navigate("/task/list")}>タスク一覧に戻る</button>
      </div>
    );
  }

  const isMyTask = myTasks.some((task) => task.id === id);

  const isCompleted = completedTasks.some((task) => task.id === id);

  const handleAccept = () => {
    acceptTask(task.id);
    navigate("/task/list");
  };

  const handleComplete = () => {
    completeTask(task.id);
    navigate("/task/list");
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
        <h3>ポイント数</h3>
        <p>{task.point}ポイント</p>
      </div>

      {/* 状態によってボタンを変更 */}
      {isCompleted ? (
        <p>完了済み</p>
      ) : isMyTask ? (
        <button onClick={handleComplete}>完了</button>
      ) : (
        <button onClick={handleAccept}>引き受ける</button>
      )}

      <button onClick={() => navigate("/task/list")}>戻る</button>
    </div>
  );
};

export default TaskDetail;
