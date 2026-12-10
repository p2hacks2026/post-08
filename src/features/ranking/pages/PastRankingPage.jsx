import { useNavigate } from "react-router-dom";
import { rankingHistory } from "../data/rankingHistory";

const PastRankingPage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Past Rankings</h1>

      {rankingHistory.map((item) => (
        <div key={item.id}>
          <h2>Project {item.projectId}</h2>

          <button
            onClick={() => navigate(`/ranking/history/${item.projectId}`)}
          >
            ランキングを見る
          </button>
        </div>
      ))}
    </div>
  );
};

export default PastRankingPage;
