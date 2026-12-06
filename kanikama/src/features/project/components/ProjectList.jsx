import { useNavigate } from "react-router-dom";

const ProjectListScreen = () => {
  const navigate = useNavigate();
  const changePage = () => {
    navigate("/");
  };
  return (
    <div>
      <h1>プロジェクト一覧</h1>
      <button onClick={changePage}>戻る</button>
    </div>
  );
};

export default ProjectListScreen;
