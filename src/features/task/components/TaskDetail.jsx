import { useParams, useOutletContext, useNavigate } from "react-router-dom";

const TaskDetail = () => {
  const { taskId } = useParams();
  const { tasks } = useOutletContext();

  const navigate = useNavigate();

  // IDから該当するタスクを検索
  const task = tasks.find((task) => task.id === Number(taskId));

  // タスクが存在しない場合
  if (!task) {
    return (
      <div>
        <h1>タスクが見つかりません</h1>
        <button onClick={() => navigate("/task/list")}>タスク一覧に戻る</button>
      </div>
    );
  }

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

      <button onClick={() => navigate("/task/list")}>引き受ける</button>
      <button onClick={() => navigate("/task/list")}>戻る</button>
    </div>
  );
};

export default TaskDetail;
