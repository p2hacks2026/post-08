import { useAppData } from "../../../contexts/AppDataContext";

const GroupList = () => {
  const { groups } = useAppData();

  return (
    <div>
      <h1>グループ一覧</h1>

      {groups.map((group) => (
        <div key={group.groupId}>
          <h2>{group.name}</h2>
          <p>メンバー：{group.members.join("、")}</p>
        </div>
      ))}
    </div>
  );
};

export default GroupList;
