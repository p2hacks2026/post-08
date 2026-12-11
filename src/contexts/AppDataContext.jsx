import { createContext, useContext, useState } from "react";

// Contextを作成
const AppDataContext = createContext(null);

// アプリ全体で共有するデータ
export const AppDataProvider = ({ children }) => {
  // プロジェクト一覧
  const [projects, setProjects] = useState([]);

  // タスク一覧
  const [tasks, setTasks] = useState([]);

  // プロジェクトを追加
  const addProject = (project) => {
    setProjects((prev) => [
      ...prev,
      {
        ...project,
        projectId: Date.now(),
      },
    ]);
  };

  // タスクを追加
  const addTask = (task) => {
    setTasks((prev) => [
      ...prev,
      {
        ...task,
        taskId: Date.now(),
        assigneeId: null,
        status: "not_started",
        completedAt: null,
      },
    ]);
  };

  // タスクを引き受ける
  const acceptTask = (taskId, memberId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.taskId === taskId
          ? {
              ...task,
              assigneeId: memberId,
              status: "in_progress",
            }
          : task,
      ),
    );
  };

  // タスクの状態を変更する
  const updateTaskStatus = (taskId, status) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.taskId === taskId
          ? {
              ...task,
              status,
              completedAt: status === "done" ? new Date().toISOString() : null,
            }
          : task,
      ),
    );
  };

  // グループ一覧
  const [groups, setGroups] = useState([
    {
      groupId: 1,
      name: "開発チーム",
      inviteCode: "AB12CD",
      members: ["田中", "佐藤"],
    },
    {
      groupId: 2,
      name: "イベント企画",
      inviteCode: "EF34GH",
      members: ["鈴木", "高橋", "田中"],
    },
  ]);

  // グループを追加
  const addGroup = (name) => {
    const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();

    setGroups((prev) => [
      ...prev,
      {
        groupId: Date.now(),
        name,
        inviteCode,
        members: ["自分"],
      },
    ]);
  };

  // 招待コードでグループに参加
  const joinGroup = (inviteCode) => {
    const targetGroup = groups.find(
      (group) =>
        group.inviteCode.toUpperCase() === inviteCode.trim().toUpperCase(),
    );

    // 招待コードが見つからない
    if (!targetGroup) {
      return "not_found";
    }

    // すでに参加している
    if (targetGroup.members.includes("自分")) {
      return "already_joined";
    }

    // メンバーに追加
    setGroups((prev) =>
      prev.map((group) =>
        group.groupId === targetGroup.groupId
          ? { ...group, members: [...group.members, "自分"] }
          : group,
      ),
    );

    return "success";
  };

  // 共有するデータと関数
  const value = {
    // 既存の値
    projects,
    tasks,
    groups,
    addProject,
    addTask,
    acceptTask,
    updateTaskStatus,
    addGroup,

    // 追加
    joinGroup,
  };

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
};

// Contextを利用するためのカスタムHook
export const useAppData = () => {
  return useContext(AppDataContext);
};
