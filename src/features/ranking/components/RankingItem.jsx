const RankingItem = ({ rank, name, score }) => {
  return (
    <div>
      <p>{rank}</p>
      <p>{name}</p>
      <p>{score}</p>
    </div>
  );
};

export default RankingItem;
