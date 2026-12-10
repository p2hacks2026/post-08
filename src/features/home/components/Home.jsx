import { useNavigate } from "react-router-dom";
import tikara from "../../../assets/tikara.png";
const Home = () => {
  const navigate = useNavigate();
  const changePageTask = () => navigate("/taskList");
  const changePageProject = () => navigate("/projectList");

  return (
    <>
      <h1>漢気！</h1>
      <div
        style={{
          backgroundImage: `url(${tikara})`, //背景の画像を指定
          backgroundSize: "cover",
          backgroundPosition: "center",
          width: "1000px", //幅をパソコンの幅まで広げる
          height: "700px",
        }}
      ></div>
      <button onClick={() => navigate("/project/list")}>スタート</button>

      {/* <button onClick={changePageTask}>タスク一覧</button>
      <button onClick={changePageProject}>プロジェクト一覧</button> */}
    </>
  );
};

export default Home;
