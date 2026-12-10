import { Route, Routes } from "react-router-dom";
import Home from "./features/home/components/Home.jsx";
import TaskList from "./features/task/components/TaskList.jsx";
import TaskAdd from "./features/task/components/TaskAdd.jsx";
import ProjectList from "./features/project/components/ProjectList.jsx";
import ProjectAdd from "./features/project/components/ProjectAdd";
import ProjectPage from "./features/project/components/ProjectPage.jsx";
import ProjectDetail from "./features/project/components/ProjectDetail.jsx";
import RankingPage from "./features/ranking/pages/RankingPage.jsx";

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/taskList" element={<TaskList />} />
      <Route path="/taskAdd" element={<TaskAdd />} />
      <Route path="/project" element={<ProjectPage />}>
        <Route path="list" element={<ProjectList />} />
        <Route path="add" element={<ProjectAdd />} />
        <Route path=":projectId" element={<ProjectDetail />} />
      </Route>
      <Route path="/RankingPage" element={<RankingPage />} />
    </Routes>
  );
};
