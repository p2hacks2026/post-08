import "./RankingItem.css";

const RankingItem = ({ rank, name, score }) => {
  const rankClass =
    rank === 1
      ? "ranking-first"
      : rank === 2
        ? "ranking-second"
        : rank === 3
          ? "ranking-third"
          : "";

  const rankIcon =
    rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : "";

  const userClass = name === "You" ? "ranking-me" : "";

  return (
    <div className={`ranking-item ${rankClass} ${userClass}`}>
      <p className="ranking-rank">{rankIcon || rank}</p>
      <p className="ranking-name">{name}</p>
      <p className="ranking-score">{score}</p>
    </div>
  );
};

export default RankingItem;
