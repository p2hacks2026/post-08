import { createContext, useContext, useState } from "react";

const AppDataContext = createContext(null);

// 仮のログインユーザーID
export const CURRENT_USER_ID = "user-001";

export const AppDataProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  // 6桁の入室コードを生成
  const generateInviteCode = () => {
    let code;

    do {
      code = String(Math.floor(Math.random() * 1000000)).padStart(6, "0");
    } while (projects.some((project) => project.inviteCode === code));

    return code;
  };

  // プロジェクト追加
  const addProject = (project) => {
    const newProject = {
      ...project,
      projectId: Date.now(),
      inviteCode: generateInviteCode(),
      memberIds: [CURRENT_USER_ID],
    };

    setProjects((prev) => [...prev, newProject]);

    return newProject;
  };

  // 入室コードによるプロジェクト参加
  const joinProjectByCode = (inputCode) => {
    const code = inputCode.trim();

    const project = projects.find((project) => project.inviteCode === code);

    if (!project) {
      return {
        success: false,
        message: "入室コードが見つかりません。",
      };
    }

    if (project.memberIds?.includes(CURRENT_USER_ID)) {
      return {
        success: false,
        message: "すでに参加しているプロジェクトです。",
      };
    }

    setProjects((prev) =>
      prev.map((item) =>
        item.projectId === project.projectId
          ? {
              ...item,
              memberIds: [...(item.memberIds || []), CURRENT_USER_ID],
            }
          : item,
      ),
    );

    return {
      success: true,
      project,
    };
  };

  // タスク追加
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

  // タスク状態変更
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

  const DEFAULT_PROFILE = {
    userName: "ユーザー名",
    introduction: "",
    imageUrl: "",
  };

  const [profile, setProfile] = useState(DEFAULT_PROFILE);

  const updateProfile = (newProfile) => {
    setProfile((prev) => ({ ...prev, ...newProfile }));
  };

  const value = {
    projects,
    tasks,
    profile,
    updateProfile,
    addProject,
    joinProjectByCode,
    addTask,
    acceptTask,
    updateTaskStatus,
  };

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
};

export const useAppData = () => useContext(AppDataContext);
