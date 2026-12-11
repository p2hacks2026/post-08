import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";
import tikara from "../../../assets/tikara.png";
const Home = () => {
  const navigate = useNavigate();
  const changePageTask = () => navigate("/taskList");
  const changePageProject = () => navigate("/projectList");
  
  //確認用
  const [connectionMessage, setConnectionMessage] = useState("確認中...");

  useEffect(() => {
    const check = async () => {
      const { data, error } = await supabase.from("groups").select("*");
      if (error) {
        setConnectionMessage(`接続エラー：${error.message}`);
      } else {
        setConnectionMessage(`接続成功（groups の件数：${data.length}）`);
      }
    };
    check();
  }, []);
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
      <p>{connectionMessage}</p>
<<<<<<< HEAD
      <button onClick={() => navigate("/project/list")}>スタート</button>
=======
      <button onClick={() => navigate("/mypage")}>スタート</button>
>>>>>>> 33e47e22cf2d56eb0ea5bda441e197835eb2bef8
      <button onClick={() => navigate("/auth/login")}>ログイン</button>
    </>
  );
};

export default Home;
