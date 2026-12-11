import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";

const GroupJoin = () => {
  const [inviteCode, setInviteCode] = useState("");

  const { joinGroup } = useAppData();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = joinGroup(inviteCode);

    if (result === "not_found") {
      alert("招待コードが見つかりません");
      return;
    }

    if (result === "already_joined") {
      alert("すでに参加しているグループです");
      return;
    }

    alert("グループに参加しました");
    navigate("/group/list");
  };

  return (
    <div>
      <h1>グループに参加</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="inviteCode">招待コード</label>
          <input
            id="inviteCode"
            type="text"
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value)}
            placeholder="招待コードを入力"
            required
          />
        </div>

        <button type="submit">参加する</button>
      </form>

      <button onClick={() => navigate("/group/list")}>戻る</button>
    </div>
  );
};

export default GroupJoin;
