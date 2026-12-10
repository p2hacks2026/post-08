import { supabase } from "./supabase.js";
import { useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";

const ProjectAdd = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const { addProject } = useOutletContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();

    if (trimmedTitle === "") {
      alert("プロジェクト名を入力してください");
      return;
    }

    const newProject = {
      id: Date.now(),
      title: trimmedTitle,
      description: description,
    };

    addProject(newProject);
    navigate("/project/list");
  };

  return (
    <div>
      <h1>プロジェクト追加</h1>

      <form onSubmit={handleSubmit}>
        {" "}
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
        <button type="submit">追加</button>
      </form>
    </div>
  );
};

export default ProjectAdd;
