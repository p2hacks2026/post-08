import { useAppData } from "../../../contexts/AppDataContext";
import { useNavigate } from "react-router-dom";

const GroupList = () => {
  const { groups } = useAppData();
  const navigate = useNavigate();

  return (
    <div>
      <h1>グループ一覧</h1>

      {groups.map((group) => (
        <div
          key={group.groupId}
          onClick={() => navigate(`/group/${group.groupId}`)}
          style={{ cursor: "pointer" }}
        >
          <h2>{group.name}</h2>
          <p>メンバー：{group.members.join("、")}</p>
        </div>
      ))}

      <button onClick={() => navigate("/group/add")}>グループを作成</button>

      <button onClick={() => navigate("/group/join")}>招待コードで参加</button>
    </div>
  );
};

export default GroupList;
