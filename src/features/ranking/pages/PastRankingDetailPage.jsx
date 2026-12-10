import { useParams, useNavigate } from "react-router-dom";
import RankingItem from "../components/RankingItem";
import { rankingHistory } from "../data/rankingHistory";

const PastRankingDetailPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const history = rankingHistory.find(
    (item) => item.projectId === Number(projectId),
  );

  if (!history) {
    return <p>ランキングが見つかりません。</p>;
  }

  const sortedRanking = [...history.rankings].sort((a, b) => b.score - a.score);

  return (
    <div>
      <h1>Past Ranking</h1>

      {sortedRanking.map((item, index) => (
        <RankingItem
          key={item.id}
          rank={index + 1}
          name={item.name}
          score={item.score}
        />
      ))}

      <button onClick={() => navigate("/ranking/history")}>戻る</button>
    </div>
  );
};

export default PastRankingDetailPage;
