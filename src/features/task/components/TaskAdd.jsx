import { useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";

const ProjectAdd = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [point, setPoint] = useState("");

  const navigate = useNavigate();
  const { addTask } = useOutletContext();

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();

    if (trimmedTitle === "") {
      alert("タスク名を入力してください");
      return;
    }

    // 新しいタスクを作成
    const newTask = {
      id: Date.now(),
      title: trimmedTitle,
      description,
      hours: Number(hours) || 0,
      minutes: Number(minutes) || 0,
      point: Number(point) || 0,
    };

    addTask(newTask);
    navigate("/task/list");
  };

  return (
    <div>
      <h1>タスク追加</h1>

      <form onSubmit={handleSubmit}>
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
        <button type="button" onClick={() => navigate("/task/list")}>
          戻る
        </button>
      </form>
    </div>
  );
};

export default ProjectAdd;
