import { AppDataProvider } from "./contexts/AppDataContext";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./features/home/components/Home.jsx";
import TaskPage from "./features/task/pages/TaskPage";
import TaskList from "./features/task/components/TaskList";
import TaskDetail from "./features/task/components/TaskDetail";
import TaskAdd from "./features/task/components/TaskAdd";
import ProjectList from "./features/project/components/ProjectList.jsx";
import ProjectAdd from "./features/project/components/ProjectAdd";
import ProjectPage from "./features/project/pages/ProjectPage.jsx";
import ProjectDetail from "./features/project/components/ProjectDetail.jsx";
import RankingPage from "./features/ranking/pages/RankingPage.jsx";
import PastRankingPage from "./features/ranking/pages/PastRankingPage.jsx";
import PastRankingDetailPage from "./features/ranking/pages/PastRankingDetailPage.jsx";
import GroupList from "./features/group/components/GroupList";
import GroupAdd from "./features/group/components/GroupAdd";
import GroupDetail from "./features/group/components/GroupDetail";
import GroupJoin from "./features/group/components/GroupJoin";

//認証系(登録とログイン)
import AuthPage from "./features/auth/pages/AuthPage.jsx";
import Login from "./features/auth/components/Login.jsx";
import SignUp from "./features/auth/components/SignUp.jsx";

export const Router = () => {
  return (
    <AppDataProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />

          <Route path="/task" element={<TaskPage />}>
            <Route path="list" element={<TaskList />} />
            <Route path="add" element={<TaskAdd />} />
            <Route path=":taskId" element={<TaskDetail />} />
          </Route>

          <Route path="/project" element={<ProjectPage />}>
            <Route path="list" element={<ProjectList />} />
            <Route path="add" element={<ProjectAdd />} />
            <Route path=":projectId" element={<ProjectDetail />} />
          </Route>

          <Route path="/ranking" element={<RankingPage />} />
          <Route path="/ranking/history" element={<PastRankingPage />} />
          <Route
            path="/ranking/history/:projectId"
            element={<PastRankingDetailPage />}
          />
        </Route>

        <Route path="/group/list" element={<GroupList />} />
        <Route path="/group/add" element={<GroupAdd />} />
        <Route path="/group/:groupId" element={<GroupDetail />} />
        <Route path="/group/join" element={<GroupJoin />} />

        <Route path="/auth" element={<AuthPage />}>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<SignUp />} />
        </Route>
      </Routes>
    </AppDataProvider>
  );
};
