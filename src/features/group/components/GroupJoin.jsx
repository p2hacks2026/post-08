import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";
import "./GroupJoin.css";

const GroupJoin = () => {
  const [inviteCode, setInviteCode] = useState("");
  const [error, setError] = useState("");

  const { joingroupByCode } = useAppData();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!/^\d{6}$/.test(inviteCode)) {
      setError("6桁の数字を入力してください。");
      return;
    }

    const result = joingroupByCode(inviteCode);

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate(`/group/${result.group.groupId}`);
  };

  return (
    <main className="group-join-page">
      <section className="group-join-card">
        <p className="group-join-eyebrow">JOIN group</p>

        <h1 className="group-join-title">プロジェクト入室</h1>

        <p className="group-join-description">
          共有された6桁の入室コードを入力してください。
        </p>

        <form className="group-join-form" onSubmit={handleSubmit}>
          <input
            className="group-join-input"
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
            <p className="group-join-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="group-join-button group-join-button-primary"
            type="submit"
            disabled={inviteCode.length !== 6}
          >
            入室する
          </button>
        </form>

        <button
          className="group-join-button group-join-button-text"
          type="button"
          onClick={() => navigate("/mypage")}
        >
          マイページに戻る
        </button>
      </section>
    </main>
  );
};

export default GroupJoin;
