import { useAppData } from "../../../contexts/AppDataContext";
import { useState } from "react";
import { Outlet } from "react-router-dom";

const ProjectPage = () => {
  const { projects, addProject } = useAppData();

  return (
    <div>
      <Outlet />
    </div>
  );
};

export default ProjectPage;
