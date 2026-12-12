import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";
import Grid from "@mui/material/Grid";
import TaskCard from "./TaskCard";
import "./TaskList.css";

const TaskList = () => {
  const navigate = useNavigate();

  const [currentUserId, setCurrentUserId] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // タスクの読み込み
  const loadTasks = async () => {
    setLoading(true);
    setError("");

    // ログイン中のユーザーを取得
    const { data: userData } = await supabase.auth.getUser();
    const uid = userData?.user?.id ?? null;
    setCurrentUserId(uid);

    //タスク取得
    const { data, error: taskError } = await supabase
      .from("task")
      .select(
        `
    *,
    assignee:member!task_assignee_id_fkey(member_name),
    creator:member!task_created_by_fkey(member_name)
  `,
      )
      .order("due_date", { ascending: true });

    if (taskError) {
      setError(taskError.message);
      setLoading(false);
      return;
    }

    const converted = (data ?? []).map((t) => ({
      ...t,
      taskId: t.task_id,
      groupId: t.group_id,
      assigneeId: t.assignee_id,
      assigneeName: t.assignee?.member_name ?? "",
      createdById: t.created_by,
      createdByName: t.creator?.member_name ?? "依頼者不明",
      importance: t.priority ?? 0,
      hours: Math.floor((t.estimated_minutes ?? 0) / 60),
      minutes: (t.estimated_minutes ?? 0) % 60,
      dueDate: t.due_date,
    }));

    setTasks(converted);
    setLoading(false);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // 読み込み中・エラーの表示
  if (loading) {
    return <div>読み込み中...</div>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  // 自分が担当しているタスク
  const myTasks = tasks.filter((task) => task.assigneeId === currentUserId);
  // 募集中のタスク（担当者がいない）
  const availableTasks = tasks.filter((task) => task.assigneeId === null);
  // 完了済みタスク（自分が完了したもの）
  const completedTasks = tasks.filter(
    (task) => task.status === "done" && task.assigneeId === currentUserId,
  );
  // 進行中のタスク（自分の担当で、完了していないもの）
  const myActiveTasks = myTasks.filter((task) => task.status !== "done");

  return (
    <div>
      <h1>タスク一覧</h1>

      {/* 自分のタスク */}
      <section>
        <h2>自分のタスク</h2>

        <div className="task-grid">
          <Grid container rowSpacing={1} columnSpacing={2}>
            {myActiveTasks.map((task) => (
              <Grid size={6} key={task.taskId}>
                <TaskCard task={task} />
              </Grid>
            ))}
          </Grid>
        </div>

        {myActiveTasks.length === 0 && <p>引き受けたタスクはありません。</p>}
      </section>

      {/* 完了済みタスク */}
      <section>
        <h2>完了済みタスク</h2>

        <div className="task-grid">
          <Grid container rowSpacing={1} columnSpacing={2}>
            {completedTasks.map((task) => (
              <Grid size={6} key={task.taskId}>
                <TaskCard task={task} />
              </Grid>
            ))}
          </Grid>
        </div>

        {completedTasks.length === 0 && <p>完了したタスクはありません。</p>}
      </section>

      {/* 募集中のタスク */}
      <section>
        <h2>募集中のタスク</h2>

        <div className="task-grid">
          <Grid container rowSpacing={1} columnSpacing={2}>
            {availableTasks.map((task) => (
              <Grid size={6} key={task.taskId}>
                <TaskCard task={task} />
              </Grid>
            ))}
          </Grid>
        </div>

        {availableTasks.length === 0 && <p>募集中のタスクはありません。</p>}
      </section>

      <button onClick={() => navigate("/group/list")}>戻る</button>
    </div>
  );
};

export default TaskList;
