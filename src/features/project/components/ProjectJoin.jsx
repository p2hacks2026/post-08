import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";
import "./ProjectJoin.css";

const ProjectJoin = () => {
  const [inviteCode, setInviteCode] = useState("");
  const [error, setError] = useState("");

  const { joinProjectByCode } = useAppData();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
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

    navigate(`/project/${result.project.projectId}`);
  };

  return (
    <main className="project-join-page">
      <section className="project-join-card">
        <p className="project-join-eyebrow">JOIN PROJECT</p>

        <h1 className="project-join-title">プロジェクト入室</h1>

        <p className="project-join-description">
          共有された6桁の入室コードを入力してください。
        </p>

        <form className="project-join-form" onSubmit={handleSubmit}>
          <input
            className="project-join-input"
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={inviteCode}
            onChange={(event) => {
              setInviteCode(event.target.value.replace(/\D/g, "").slice(0, 6));
              setError("");
            }}
            placeholder="123456"
            aria-label="6桁の入室コード"
            required
          />

          {error && (
            <p className="project-join-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="project-join-button project-join-button-primary"
            type="submit"
            disabled={inviteCode.length !== 6}
          >
            入室する
          </button>
        </form>

        <button
          className="project-join-button project-join-button-text"
          type="button"
          onClick={() => navigate("/mypage")}
        >
          マイページに戻る
        </button>
      </section>
    </main>
  );
};

export default ProjectJoin;
