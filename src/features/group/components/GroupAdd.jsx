import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";
import "./GroupAdd.css";

const GroupAdd = () => {
  const [title, setTitle] = useState("");
  const [createdgroup, setCreatedgroup] = useState(null);
  const { addgroup } = useAppData();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const newgroup = {
      title: trimmedTitle,
      // 現在は1週間固定。将来的な周期選択に備えてオブジェクトで保持。
      rankingPeriod: {
        unit: "week",
        value: 1,
      },
    };

    const created = addgroup(newgroup);
    setCreatedgroup(created);
  };

  const handleCopyInviteCode = async () => {
    try {
      await navigator.clipboard.writeText(createdgroup.inviteCode);
      window.alert("入室コードをコピーしました。");
    } catch {
      window.alert(
        "コピーできませんでした。入室コードを手動でコピーしてください。",
      );
    }
  };

  if (createdgroup) {
    return (
      <main className="group-add-page">
        <section className="group-add-card group-add-complete">
          <div className="group-add-complete-mark" aria-hidden="true">
            ✓
          </div>
          <p className="group-add-eyebrow">group CREATED</p>
          <h1 className="group-add-title">プロジェクトを作成しました</h1>
          <p className="group-add-description">
            以下の入室コードを共有すると、他のメンバーが参加できます。
          </p>

          <div className="group-invite-code-card">
            <p className="group-invite-group-name">{createdgroup.title}</p>
            <p className="group-invite-label">入室コード</p>
            <p className="group-invite-code">{createdgroup.inviteCode}</p>
            <button
              className="group-add-button group-add-button-primary group-copy-button"
              type="button"
              onClick={handleCopyInviteCode}
            >
              コードをコピー
            </button>
          </div>

          <p className="group-add-period-note">ランキング集計周期：1週間</p>
          <button
            className="group-add-button group-add-button-secondary"
            type="button"
            onClick={() => navigate("/mypage")}
          >
            マイページへ戻る
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="group-add-page">
      <section className="group-add-card">
        <p className="group-add-eyebrow">NEW group</p>
        <h1 className="group-add-title">プロジェクトを作成</h1>
        <p className="group-add-description">
          一緒に取り組むプロジェクトを作成しましょう。
        </p>

        <form className="group-add-form" onSubmit={handleSubmit}>
          <div className="group-add-field">
            <label htmlFor="group-title">プロジェクト名</label>
            <input
              id="group-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="例：卒業研究、アプリ開発"
              maxLength={50}
              required
            />
          </div>

          <div className="group-add-field">
            <span className="group-add-label">ランキング集計周期</span>
            <div className="group-period-display">
              <span>1週間</span>
              <span className="group-period-fixed">現在固定</span>
            </div>
            <p className="group-add-help">
              ランキングは1週間ごとに集計されます。
            </p>
          </div>

          <button
            className="group-add-button group-add-button-primary"
            type="submit"
            disabled={!title.trim()}
          >
            プロジェクトを作成
          </button>
        </form>

        <button
          className="group-add-button group-add-button-text"
          type="button"
          onClick={() => navigate("/mypage")}
        >
          戻る
        </button>
      </section>
    </main>
  );
};

export default GroupAdd;
