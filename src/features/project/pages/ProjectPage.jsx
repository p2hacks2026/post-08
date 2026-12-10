import { useState } from "react";
import { Outlet } from "react-router-dom";

const ProjectPage = () => {
  const [projects, setProjects] = useState([
    { id: 1, title: "Project A", description: "説明A" },
    { id: 2, title: "Project B", description: "説明B" },
    { id: 3, title: "Project C", description: "説明C" },
  ]);

  const addProject = (newProject) => {
    setProjects((prevProjects) => [...prevProjects, newProject]);
  };

  return (
    <div>
      <Outlet context={{ projects, addProject }} />
    </div>
  );
};

export default ProjectPage;
