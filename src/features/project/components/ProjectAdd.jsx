import { useAppData } from "../../../contexts/AppDataContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ProjectAdd = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [member, setMember] = useState("");
  const [startDate, setStartDate] = useState("");
  const [finishDate, setFinishDate] = useState("");
  const [createdProject, setCreatedProject] = useState(null);

  const { addProject } = useAppData();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();

    if (trimmedTitle === "") {
      alert("プロジェクト名を入力してください");
      return;
    }

    const members = member
      .split("、")
      .map((name) => name.trim())
      .filter((name) => name !== "");

    if (finishDate && startDate && finishDate < startDate) {
      alert("終了日は開始日以降に設定してください");
      return;
    }

    const newProject = {
      title: trimmedTitle,
      description,
      members,
      startDate,
      finishDate,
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
        <div>
          <label>プロジェクト名</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>説明</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div>
          <label>メンバー</label>
          <textarea
            value={member}
            onChange={(e) => setMember(e.target.value)}
            placeholder="例：田中、佐藤、鈴木"
          />
        </div>

        <div>
          <label>開始日</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div>
          <label>終了日</label>
          <input
            type="date"
            value={finishDate}
            onChange={(e) => setFinishDate(e.target.value)}
          />
        </div>

        <button type="submit">追加</button>
      </form>
      <button onClick={() => navigate("/mypage")}>戻る</button>{" "}
    </div>
  );
};

export default ProjectAdd;
