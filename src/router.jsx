import { Route, Routes } from "react-router-dom";
import Home from "./features/home/components/Home.jsx";
import TaskListScreen from "./features/task/components/TaskList.jsx";
import ProjectListScreen from "./features/project/components/ProjectList.jsx";

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/taskList" element={<TaskListScreen />} />
      <Route path="/projectList" element={<ProjectListScreen />} />
    </Routes>
  );
};
