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

  // 自分が引き受けたタスク
  const [myTasks, setMyTasks] = useState([]);

  // タスクを追加する関数
  const addTask = (newTask) => {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  // タスクを引き受ける関数
  const acceptTask = (taskId) => {
    const task = tasks.find((task) => task.id === taskId);

    if (!task) return;

    setMyTasks((prevTasks) => [task, ...prevTasks]);

    // 募集中のタスクから削除
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  // 完了したタスク
  const [completedTasks, setCompletedTasks] = useState([]);

  // タスクを完了する関数
  const completeTask = (taskId) => {
    const task = myTasks.find((task) => task.id === taskId);

    if (!task) return;

    setCompletedTasks((prevTasks) => [task, ...prevTasks]);

    setMyTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  return (
    <Outlet
      context={{
        tasks,
        addTask,
        myTasks,
        acceptTask,
        completedTasks,
        completeTask,
      }}
    />
  );
};

export default TaskPage;
