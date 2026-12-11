import { useAppData } from "../../../contexts/AppDataContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ProjectAdd = () => {
  const [title, setTitle] = useState("");
  const [createdProject, setCreatedProject] = useState(null);

  const { addProject } = useAppData();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      alert("プロジェクト名を入力してください。");
      return;
    }

    const newProject = {
      title: trimmedTitle,

      // ランキング集計周期（現在は1週間固定）
      rankingPeriod: {
        unit: "week",
        value: 1,
      },
    };

    // プロジェクト追加と入室コード取得
    const created = addProject(newProject);

    setCreatedProject(created);
  };

  // プロジェクト追加完了画面
  if (createdProject) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>プロジェクトを作成しました！</h1>

        <p>プロジェクトへの入室コードはこちらです。</p>

        <div
          style={{
            background: "#f3f3f3",
            borderRadius: "12px",
            padding: "25px",
            margin: "30px 0",
          }}
        >
          <p>{createdProject.title}</p>

          <h1 style={{ letterSpacing: "8px" }}>{createdProject.inviteCode}</h1>

          <p>ランキング集計周期：1週間</p>

          <button
            onClick={() =>
              navigator.clipboard.writeText(createdProject.inviteCode)
            }
          >
            コードをコピー
          </button>
        </div>

        <p>このコードを共有すると、他のユーザーが参加できます。</p>

        <button onClick={() => navigate("/mypage")}>マイページへ戻る</button>
      </div>
    );
  }

  return (
    <div>
      <h1>プロジェクト追加</h1>

      <form onSubmit={handleSubmit}>
        {/* プロジェクト名 */}
        <div>
          <label>プロジェクト名</label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="プロジェクト名を入力"
            required
          />
        </div>

        {/* ランキング集計周期 */}
        <div>
          <label>ランキング集計周期</label>

          <div
            style={{
              padding: "12px",
              marginTop: "8px",
              background: "#f3f3f3",
              borderRadius: "8px",
              color: "#555",
            }}
          >
            1週間（現在固定）
          </div>
        </div>

        <button type="submit">追加</button>
      </form>

      <button onClick={() => navigate("/mypage")}>戻る</button>
    </div>
  );
};

export default ProjectAdd;
