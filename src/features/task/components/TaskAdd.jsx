import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";

const TaskAdd = () => {
  const [searchParams] = useSearchParams();

  const [projectId, setProjectId] = useState(
    searchParams.get("projectId") || "",
  );
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [points, setPoints] = useState("");

  const { projects, addTask } = useAppData();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();

    if (trimmedTitle === "") {
      alert("タスク名を入力してください");
      return;
    }

    if (projectId === "") {
      alert("プロジェクトを選択してください");
      return;
    }

    const newTask = {
      projectId: Number(projectId),
      createdBy: "user-001",
      title: trimmedTitle,
      description,
      hours: Number(hours) || 0,
      minutes: Number(minutes) || 0,
      points: Number(points) || 0,
      dueDate: null,
    };

    addTask(newTask);
    navigate(`/project/${projectId}`);
  };

  return (
    <div>
      <h1>タスク追加</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>プロジェクト</label>
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            required
          >
            <option value="">選択してください</option>
            {projects.map((project) => (
              <option key={project.projectId} value={project.projectId}>
                {project.title}
              </option>
            ))}
          </select>
        </div>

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
              value={points}
              onChange={(e) => setPoints(e.target.value)}
            />
            <span>ポイント</span>
          </div>
        </div>

        <button type="submit">追加</button>
        <button type="button" onClick={() => navigate(`/project/${projectId}`)}>
          戻る
        </button>
      </form>
    </div>
  );
};

export default TaskAdd;
