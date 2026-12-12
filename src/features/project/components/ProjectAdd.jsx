import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";
import "./ProjectAdd.css";

const ProjectAdd = () => {
  const [title, setTitle] = useState("");
  const [createdProject, setCreatedProject] = useState(null);
  const { addProject } = useAppData();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const newProject = {
      title: trimmedTitle,
      // 現在は1週間固定。将来的な周期選択に備えてオブジェクトで保持。
      rankingPeriod: {
        unit: "week",
        value: 1,
      },
    };

    const created = addProject(newProject);
    setCreatedProject(created);
  };

  const handleCopyInviteCode = async () => {
    try {
      await navigator.clipboard.writeText(createdProject.inviteCode);
      window.alert("入室コードをコピーしました。");
    } catch {
      window.alert(
        "コピーできませんでした。入室コードを手動でコピーしてください。",
      );
    }
  };

  if (createdProject) {
    return (
      <main className="project-add-page">
        <section className="project-add-card project-add-complete">
          <div className="project-add-complete-mark" aria-hidden="true">
            ✓
          </div>
          <p className="project-add-eyebrow">PROJECT CREATED</p>
          <h1 className="project-add-title">プロジェクトを作成しました</h1>
          <p className="project-add-description">
            以下の入室コードを共有すると、他のメンバーが参加できます。
          </p>

          <div className="project-invite-code-card">
            <p className="project-invite-project-name">
              {createdProject.title}
            </p>
            <p className="project-invite-label">入室コード</p>
            <p className="project-invite-code">{createdProject.inviteCode}</p>
            <button
              className="project-add-button project-add-button-primary project-copy-button"
              type="button"
              onClick={handleCopyInviteCode}
            >
              コードをコピー
            </button>
          </div>

          <p className="project-add-period-note">ランキング集計周期：1週間</p>
          <button
            className="project-add-button project-add-button-secondary"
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
    <main className="project-add-page">
      <section className="project-add-card">
        <p className="project-add-eyebrow">NEW PROJECT</p>
        <h1 className="project-add-title">プロジェクトを作成</h1>
        <p className="project-add-description">
          一緒に取り組むプロジェクトを作成しましょう。
        </p>

        <form className="project-add-form" onSubmit={handleSubmit}>
          <div className="project-add-field">
            <label htmlFor="project-title">プロジェクト名</label>
            <input
              id="project-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="例：卒業研究、アプリ開発"
              maxLength={50}
              required
            />
          </div>

          <div className="project-add-field">
            <span className="project-add-label">ランキング集計周期</span>
            <div className="project-period-display">
              <span>1週間</span>
              <span className="project-period-fixed">現在固定</span>
            </div>
            <p className="project-add-help">
              ランキングは1週間ごとに集計されます。
            </p>
          </div>

          <button
            className="project-add-button project-add-button-primary"
            type="submit"
            disabled={!title.trim()}
          >
            プロジェクトを作成
          </button>
        </form>

        <button
          className="project-add-button project-add-button-text"
          type="button"
          onClick={() => navigate("/mypage")}
        >
          戻る
        </button>
      </section>
    </main>
  );
};

export default ProjectAdd;
