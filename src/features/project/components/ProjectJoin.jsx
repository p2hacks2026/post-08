import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";

const ProjectJoin = () => {
  const [inviteCode, setInviteCode] = useState("");
  const [error, setError] = useState("");

  const { joinProjectByCode } = useAppData();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!/^\d{6}$/.test(inviteCode)) {
      setError("6桁の数字を入力してください。");
      return;
    }

    const result = joinProjectByCode(inviteCode);

    if (!result.success) {
      setError(result.message);
      return;
    }

    // 参加したプロジェクトの詳細画面へ
    navigate(`/project/${result.project.projectId}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>プロジェクト入室</h1>

      <p>共有された6桁の入室コードを入力してください。</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={inviteCode}
          onChange={(e) => {
            setInviteCode(e.target.value.replace(/\D/g, "").slice(0, 6));
            setError("");
          }}
          placeholder="例：123456"
          style={{
            fontSize: "24px",
            letterSpacing: "8px",
            width: "200px",
            padding: "10px",
          }}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <div style={{ marginTop: "20px" }}>
          <button type="submit">入室する</button>
        </div>
      </form>

      <button onClick={() => navigate("/mypage")} style={{ marginTop: "15px" }}>
        マイページに戻る
      </button>
    </div>
  );
};

export default ProjectJoin;
