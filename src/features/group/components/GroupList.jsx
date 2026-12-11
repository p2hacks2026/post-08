import { useAppData } from "../../../contexts/AppDataContext";
import { useNavigate } from "react-router-dom";

const GroupList = () => {
  const { groups } = useAppData();
  const navigate = useNavigate();

  return (
    <div>
      <h1>グループ一覧</h1>

      {groups.map((group) => (
        <div key={group.groupId}>
          <h2>{group.name}</h2>
          <p>メンバー：{group.members.join("、")}</p>
        </div>
      ))}

      <button onClick={() => navigate("/group/add")}>グループを作成</button>
    </div>
  );
};

export default GroupList;
