import { Route, Routes } from "react-router-dom";
import Home from "./features/home/components/Home.jsx";
import TaskList from "./features/task/components/TaskList.jsx";
import ProjectList from "./features/project/components/ProjectList.jsx";

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/taskList" element={<TaskList />} />
      <Route path="/projectList" element={<ProjectList />} />
    </Routes>
  );
};
