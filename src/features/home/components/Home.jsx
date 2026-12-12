import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";
import sumi from "../../../assets/sumi.jpg";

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
    <div
      style={{
        position: "relative",
        backgroundImage: `url(${sumi})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        width: "100%",
        height: "100vh",
        maxWidth: "1000px",
        aspectRatio: "10 / 7",
        margin: "0 auto",
      }}
    >
      {/* 画像の上に重ねる内容 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          //gap: "16px",
        }}
      >
        <h1 style={{ color: "white", textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>
          漢気！
        </h1>
        <button onClick={() => navigate("/mypage")}>スタート</button>
        <button onClick={() => navigate("/auth/login")}>ログイン</button>
        <button onClick={() => navigate("/auth/signup")}>新規登録</button>
        
        {/* データベースとの接続確認
        <p style={{ color: "white" }}>{connectionMessage}</p> */}
      </div>
    </div>
  );
};

export default Home;
