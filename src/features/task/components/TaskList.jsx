import { useNavigate } from "react-router-dom";

const TaskListScreen = () => {
  const navigate = useNavigate();
  const changePage = () => {
    navigate("/");
  };
  return (
    <div>
      <h1>タスク一覧</h1>
      <button onClick={changePage}>戻る</button>
    </div>
  );
};

export default TaskListScreen;
