import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";

const GroupAdd = () => {
  const [name, setName] = useState("");

  const { addGroup } = useAppData();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    addGroup(name.trim());
    navigate("/group/list");
  };

  return (
    <div>
      <h1>グループ作成</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="groupName">グループ名</label>
          <input
            id="groupName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="グループ名を入力"
            required
          />
        </div>

        <button type="submit">グループを作成</button>
      </form>

      <button onClick={() => navigate("/group/list")}>戻る</button>
    </div>
  );
};

export default GroupAdd;
