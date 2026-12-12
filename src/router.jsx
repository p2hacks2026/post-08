import { AppDataProvider } from "./contexts/AppDataContext";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./features/home/components/Home.jsx";
import TaskPage from "./features/task/pages/TaskPage";
import TaskList from "./features/task/components/TaskList";
import TaskDetail from "./features/task/components/TaskDetail";
import TaskAdd from "./features/task/components/TaskAdd";
import GroupList from "./features/group/components/GroupList.jsx";
import GroupAdd from "./features/group/components/GroupAdd";
import GroupPage from "./features/group/pages/GroupPage.jsx";
import GroupDetail from "./features/group/components/GroupDetail.jsx";
import RankingPage from "./features/ranking/pages/RankingPage.jsx";
import PastRankingPage from "./features/ranking/pages/PastRankingPage.jsx";
import PastRankingDetailPage from "./features/ranking/pages/PastRankingDetailPage.jsx";
import MyPage from "./features/mypage/pages/MyPage.jsx";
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

          <Route path="/group" element={<GroupPage />}>
            <Route path="list" element={<GroupList />} />
            <Route path="add" element={<GroupAdd />} />
            <Route path="join" element={<GroupJoin />} />
            <Route path=":groupId" element={<GroupDetail />} />
          </Route>

          <Route path="/ranking" element={<RankingPage />} />
          <Route path="/ranking/history" element={<PastRankingPage />} />
          <Route
            path="/ranking/history/:groupId"
            element={<PastRankingDetailPage />}
          />

          <Route path="/mypage" element={<MyPage />} />
        </Route>

        <Route path="/auth" element={<AuthPage />}>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<SignUp />} />
        </Route>
      </Routes>
    </AppDataProvider>
  );
};
