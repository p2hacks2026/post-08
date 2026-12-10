import RankingItem from "./RankingItem";
import { rankingData } from "../data/rankingData";

const RankingList = () => {
  return (
    <div>
      {rankingData.map((item, index) => (
        <RankingItem
          key={item.id}
          rank={index + 1}
          name={item.name}
          score={item.score}
        />
      ))}
    </div>
  );
};

export default RankingList;
