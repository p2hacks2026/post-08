import { useState } from "react";
import { Outlet } from "react-router-dom";

const TaskPage = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Task A",
      description: "プロジェクトの説明A",
      hours: 1,
      minutes: 30,
      point: 100,
    },
    {
      id: 2,
      title: "Task B",
      description: "プロジェクトの説明B",
      hours: 2,
      minutes: 0,
      point: 200,
    },
    {
      id: 3,
      title: "Task C",
      description: "プロジェクトの説明C",
      hours: 0,
      minutes: 45,
      point: 50,
    },
  ]);

  // タスクを追加する関数
  const addTask = (newTask) => {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  return <Outlet context={{ tasks, addTask }} />;
};

export default TaskPage;
