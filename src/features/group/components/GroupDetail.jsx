import { useParams, useNavigate } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";

const GroupDetail = () => {
  const { groupId } = useParams();
  const { groups } = useAppData();
  const navigate = useNavigate();

  const group = groups.find((group) => group.groupId === Number(groupId));

  if (!group) {
    return (
      <div>
        <h1>グループが見つかりません</h1>
        <button onClick={() => navigate("/group/list")}>
          グループ一覧に戻る
        </button>
      </div>
    );
  }

  // 招待コードをコピー
  const copyInviteCode = async () => {
    try {
      await navigator.clipboard.writeText(group.inviteCode);
      alert("招待コードをコピーしました");
    } catch (error) {
      alert("コピーに失敗しました");
    }
  };

  return (
    <div>
      <h1>{group.name}</h1>

      <section>
        <h2>招待コード</h2>
        <p>{group.inviteCode}</p>
        <button onClick={copyInviteCode}>招待コードをコピー</button>
      </section>

      <section>
        <h2>メンバー</h2>
        {group.members.map((member, index) => (
          <p key={index}>{member}</p>
        ))}
      </section>

      <button onClick={() => navigate("/group/list")}>戻る</button>
    </div>
  );
};

export default GroupDetail;
