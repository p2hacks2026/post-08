import { useNavigate } from "react-router-dom";
import samurai from "../../../assets/samuraisan.PNG";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <main className="home-page">
      <section className="home-content" aria-label="漢気 アプリホーム">
        {/* アプリタイトル */}
        <h1 className="home-title">漢気</h1>

        {/* 侍のイラスト */}
        <div className="home-samurai-wrap">
          <img className="home-samurai" src={samurai} alt="刀を携えた侍" />
        </div>

        {/* ログイン・新規登録 */}
        <div className="home-actions">
          <button
            type="button"
            className="home-button home-button-primary"
            onClick={() => navigate("/auth/login")}
          >
            ログイン
          </button>

          <button
            type="button"
            className="home-button home-button-secondary"
            onClick={() => navigate("/auth/signup")}
          >
            新規登録
          </button>
        </div>
      </section>
    </main>
  );
};

export default Home;
