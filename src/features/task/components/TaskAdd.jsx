import { useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";

const ProjectAdd = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [point, setPoint] = useState("");

  const navigate = useNavigate();

  /*
  const { addProject } = useOutletContext();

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
      id: Date.now(),
      title: trimmedTitle,
      description: description,
      members: members,
      startDate: startDate,
      finishDate: finishDate,
    };

    addProject(newProject);
    navigate("/project/list");
  };
  */

  return (
    <div>
      <h1>タスク追加</h1>

      <form>
        <div>
          <label>タスク名</label>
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
          <label>想定作業時間</label>
          <div>
            <input
              type="number"
              min="0"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
            <span>時間</span>
            <input
              type="number"
              min="0"
              max="59"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
            />
            <span>分</span>
          </div>
        </div>
        <div>
          <label>ポイント数</label>
          <div>
            <input
              type="number"
              min="0"
              value={point}
              onChange={(e) => setPoint(e.target.value)}
            />
            <span>ポイント</span>
          </div>
        </div>
        <button type="submit">追加</button>
        <button onClick={() => navigate("/task/list")}>戻る</button>
      </form>
    </div>
  );
};

export default ProjectAdd;
