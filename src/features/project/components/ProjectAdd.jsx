import { useAppData } from "../../../contexts/AppDataContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ProjectAdd = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [member, setMember] = useState("");
  const [startDate, setStartDate] = useState("");
  const [finishDate, setFinishDate] = useState("");

  const { addProject } = useAppData();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // タイトルの最初の空白を無視する
    const trimmedTitle = title.trim();
    if (trimmedTitle === "") {
      alert("プロジェクト名を入力してください");
      return;
    }

    // メンバーをカンマで区切って配列にする
    const members = member
      .split("、")
      .map((name) => name.trim())
      .filter((name) => name !== "");

    if (finishDate < startDate) {
      alert("終了日は開始日以降に設定してください");
      return;
    }

    // 新しいプロジェクトを追加する
    const newProject = {
      title: trimmedTitle,
      description: description,
      members: members,
      startDate: startDate,
      finishDate: finishDate,
    };

    addProject(newProject);
    navigate("/project/list");
  };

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
        <button onClick={() => navigate("/project/list")}>戻る</button>
      </form>
    </div>
  );
};

export default ProjectAdd;
