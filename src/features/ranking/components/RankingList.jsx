import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";
import RankingItem from "./RankingItem";

//今週の月曜日を"YYYY-MM-DD" 形式で返す
const getThisMondayString = () => {
  const today = new Date();
  const diffToMonday = (today.getDay() + 6) % 7; // 月曜なら0、日曜なら6
  const monday = new Date(today);
  monday.setDate(today.getDate() - diffToMonday);

  const y = monday.getFullYear();
  const m = String(monday.getMonth() + 1).padStart(2, "0");
  const d = String(monday.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

//グループの今週のランキングを表示する
const RankingList = ({ groupId }) => {
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  //今週のランキングをDBから読み込む
  const loadRanking = async () => {
    setLoading(true);
    setError("");

    const { data, error: rpcError } = await supabase.rpc("weekly_points", {
      p_group_id: groupId,
      p_week_start: getThisMondayString(),
    });

    if (rpcError) {
      setError(rpcError.message);
      setLoading(false);
      return;
    }

    //RankingItemが使う形に変換してstateにセット
    setRanking(
      (data ?? []).map((row) => ({
        id: row.member_id,
        name: row.member_name,
        score: Number(row.points),
      })),
    );
    setLoading(false);
  };

  useEffect(() => {
    if (groupId) loadRanking();
  }, [groupId]);

  //読み込み中・エラーの表示・ランキングが空の場合の表示
  if (loading) {
    return <div>読み込み中...</div>;
  }
  if (error) {
    return <p>{error}</p>;
  }
  if (ranking.length === 0) {
    return <p>ランキングデータがありません。</p>;
  }

  return (
    <div>
      {ranking.map((item, index) => (
        <RankingItem
          key={item.id}
          rank={index + 1}
          name={item.name}
          score={item.score}
          memberId={item.id}
        />
      ))}
    </div>
  );
};

export default RankingList;