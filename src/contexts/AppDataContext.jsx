import { createContext, useContext, useState } from "react";

const AppDataContext = createContext(null);

export const AppDataProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  // 6桁の入室コードを生成（重複防止）
  const generateInviteCode = () => {
    let code;

    do {
      code = String(Math.floor(100000 + Math.random() * 900000));
    } while (projects.some((project) => project.inviteCode === code));

    return code;
  };

  // プロジェクト追加
  const addProject = (project) => {
    const newProject = {
      ...project,
      projectId: Date.now(),
      inviteCode: generateInviteCode(),
    };

    setProjects((prev) => [...prev, newProject]);

    return newProject;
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
          ? { ...task, assigneeId: memberId, status: "in_progress" }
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

  const value = {
    projects,
    tasks,
    addProject,
    addTask,
    acceptTask,
    updateTaskStatus,
  };

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
};

export const useAppData = () => useContext(AppDataContext);
