import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const changePageTask = () => navigate("/taskList");
  const changePageProject = () => navigate("/projectList");

  return (
    <>
      <h1>ホーム画面</h1>
      <button onClick={changePageTask}>タスク一覧</button>
      <button onClick={changePageProject}>プロジェクト一覧</button>
    </>
  );
};

export default Home;
