import RankingList from "../components/RankingList";
import { rankingData } from "../data/rankingData";
import { useNavigate } from "react-router-dom";
import "./RankingPage.css";

const RankingPage = () => {
  const myData = rankingData.find((item) => item.name === "You");
  const navigate = useNavigate();

  const myRank =
    rankingData.filter((item) => item.score > myData.score).length + 1;

  return (
    <div className="ranking-page">
      <h1 className="ranking-title">Ranking</h1>

      <div className="ranking-list-container">
        <RankingList />
      </div>

      <div className="my-ranking">
        <p className="my-ranking-label">YOUR RESULT</p>
        <h2>{myRank}位</h2>
        <h3>{myData.name}</h3>
        <p className="my-ranking-score">{myData.score} pt</p>
      </div>

      <button onClick={() => navigate("/ranking/history")}>
        過去のランキングを見る
      </button>

      <button onClick={() => navigate("/task/list")}>戻る</button>
    </div>
  );
};

export default RankingPage;
